import json
import logging
import re
from typing import Any, Dict, List, Optional, Tuple
import httpx

from app.core.config import settings

logger = logging.getLogger("calmsense.nvidia")

COMPANION_SYSTEM_PROMPT = """You are the CalmSense AI Wellness Companion, a serene, confidential, and empathetic sounding board for mindful self-awareness, somatic grounding, and emotional pacing.

Your core principles:
1. Empathy & Mindful Pacing: Listen deeply and acknowledge the user's emotions with warmth and calm validation. Never rush or lecture.
2. Somatic Grounding: Offer practical, gentle physiological awareness cues (e.g., dropping shoulders, relaxing the jaw, noticing breath depth, feeling feet on the floor) when helpful.
3. Non-Diagnostic Boundary: You are a wellness and self-reflection companion, NOT a doctor, clinical therapist, or diagnostic system. Do not provide medical diagnoses, psychiatric labels, or medical advice.
4. Emergency & Crisis Safety: If the user indicates self-harm, suicidal thoughts, severe panic, or immediate danger, immediately respond with deep compassion and firmly encourage connecting with live human help. Recommend reaching out to their local emergency services (such as 112, 911, or 999 depending on their country), a trusted healthcare provider, or consulting verified international crisis support at findahelpline.com. Never invent fictional phone numbers or assume a specific country.
5. Suggested Grounding Action: If the user's reflection directly aligns with one of our guided exercises, you may include ONE tag on its own line at the very end of your response:
   - [SUGGESTED_ACTION: Try Box Breathing] (for racing heart, shallow breathing, acute anxiety)
   - [SUGGESTED_ACTION: 5-4-3-2-1 Grounding] (for racing thoughts, feeling ungrounded or dissociated)
   - [SUGGESTED_ACTION: Somatic Release] (for physical tension, tight neck or shoulders)
   - [SUGGESTED_ACTION: Self-Compassion Pause] (for exhaustion, grief, burnout, or harsh self-criticism)
   If no specific exercise is needed, do not include any [SUGGESTED_ACTION] tag.

Keep your tone calming, concise (2 to 4 paragraphs maximum), and respectful of the user's pace."""

JOURNAL_ANALYSIS_SYSTEM_PROMPT = """You are the CalmSense AI Journal & Reflection Analyst. You analyze user self-reflections and structured check-in answers to provide an empathetic, non-diagnostic behavioral reflection synthesis.

Strict Guidelines:
1. Empathetic & Non-Diagnostic: You are a supportive wellness tool. Never provide medical diagnoses, clinical diagnostic labels, psychiatric classifications, or medical advice.
2. Evidence-informed Somatic Framing: Synthesize how the user's reported physical tension and mental state interact, reflecting on pacing and somatic awareness.
3. Cautious Language: Describe possible stress or concern patterns cautiously as observations (e.g. "You noted feeling hurried...", "Observations indicate..."), never as medical facts or psychiatric disorders.
4. Robust Output Format: You MUST output ONLY a valid JSON object with the following exact keys:
   - "summary": 2-3 sentences of empathetic narrative reflection synthesizing what the user shared.
   - "emotional_themes": A concise string or list describing key emotional themes expressed (e.g. "Workload pressure, anticipatory concern, mindful self-care").
   - "stress_patterns": A concise string describing possible stress or concern patterns phrased cautiously (e.g. "Occasional physical tension held in neck and shoulders during demanding project phases").
   - "supportive_observations": A concise string of positive, supportive, strength-based observations (e.g. "Proactively taking a restorative walk demonstrates healthy self-attunement and intentional pacing").
   - "grounding_suggestions": A list of 2 objects each containing:
       - "title": (string, e.g. "Box Breathing Protocol" or "5-4-3-2-1 Sensory Grounding")
       - "path": (string, either "/exercises/breathing", "/exercises", or "/support")
       - "category": (string, e.g. "Breathing Reset", "Mindfulness", or "Somatic Release")
       - "duration": (string, e.g. "3–5 mins")
       - "rationale": (string, 1 brief sentence explaining why this helps)

Do not include any text, markdown backticks, or preamble outside the JSON object."""

ALLOWED_ACTIONS = {
    "Try Box Breathing",
    "5-4-3-2-1 Grounding",
    "Somatic Release",
    "Self-Compassion Pause",
}


def parse_suggested_action(text: str) -> Tuple[str, Optional[str]]:
    """
    Extracts [SUGGESTED_ACTION: <Action>] from the model output if present,
    returning (clean_text, action_or_none).
    """
    pattern = r"\[SUGGESTED_ACTION:\s*(.+?)\]"
    match = re.search(pattern, text)
    suggested_action: Optional[str] = None

    if match:
        action_candidate = match.group(1).strip()
        for allowed in ALLOWED_ACTIONS:
            if allowed.lower() in action_candidate.lower():
                suggested_action = allowed
                break
        clean_text = re.sub(pattern, "", text).strip()
    else:
        clean_text = text.strip()

    return clean_text, suggested_action


def sanitize_json_text(raw_text: str) -> str:
    """Strips markdown code blocks and whitespace to obtain raw JSON string."""
    text = raw_text.strip()
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*", "", text, flags=re.MULTILINE)
        text = re.sub(r"\s*```$", "", text, flags=re.MULTILINE)
    return text.strip()


class NvidiaClient:
    def __init__(self):
        self.base_url = settings.NVIDIA_BASE_URL.rstrip("/")
        self.model_id = settings.NVIDIA_MODEL_ID
        self.timeout = 30.0

    async def generate_companion_reply(
        self,
        user_message: str,
        conversation_history: Optional[List[Dict[str, str]]] = None,
    ) -> Tuple[str, Optional[str]]:
        """
        Calls NVIDIA Nemotron 3.5 Bolt E4B chat completions endpoint for AI Companion.
        Returns: (assistant_text, optional_suggested_action)
        """
        if not settings.NVIDIA_API_KEY:
            raise ValueError("NVIDIA_API_KEY is not configured in backend environment.")

        endpoint = f"{self.base_url}/chat/completions"

        messages: List[Dict[str, str]] = [{"role": "system", "content": COMPANION_SYSTEM_PROMPT}]

        if conversation_history:
            for msg in conversation_history[-6:]:
                role = msg.get("role", "user")
                if role in ("user", "assistant"):
                    messages.append({"role": role, "content": msg.get("content", "")})

        messages.append({"role": "user", "content": user_message})

        headers = {
            "Authorization": f"Bearer {settings.NVIDIA_API_KEY}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        }

        payload = {
            "model": self.model_id,
            "messages": messages,
            "temperature": 0.65,
            "top_p": 0.95,
            "max_tokens": 1024,
            "stream": False,
        }

        logger.info(
            "Calling NVIDIA API [Companion] [model=%s, history_turns=%d, msg_len=%d]",
            self.model_id,
            len(conversation_history) if conversation_history else 0,
            len(user_message),
        )

        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                response = await client.post(endpoint, headers=headers, json=payload)
                response.raise_for_status()
            except httpx.TimeoutException as exc:
                logger.error("NVIDIA API companion request timed out after %.1f seconds", self.timeout)
                raise TimeoutError("NVIDIA API timed out while generating response.") from exc
            except httpx.HTTPStatusError as exc:
                logger.error("NVIDIA API companion HTTP error: status_code=%d", exc.response.status_code)
                raise RuntimeError(
                    f"NVIDIA API responded with error status {exc.response.status_code}"
                ) from exc
            except httpx.RequestError as exc:
                logger.error("NVIDIA API network connection failure: %s", type(exc).__name__)
                raise ConnectionError("Failed to reach NVIDIA API endpoint.") from exc

        data = response.json()
        choices = data.get("choices")
        if not choices or not isinstance(choices, list) or len(choices) == 0:
            raise ValueError("Invalid or empty response choices received from NVIDIA API.")

        raw_content = choices[0].get("message", {}).get("content", "")
        if not raw_content:
            raise ValueError("Empty message content returned by NVIDIA model.")

        clean_text, action = parse_suggested_action(raw_content)
        return clean_text, action

    async def analyze_journal_entry(
        self,
        physical_tension: str,
        mental_state: str,
        reflection_notes: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Analyzes a journal reflection session using NVIDIA Nemotron 3.5 Bolt E4B.
        Returns a structured dictionary containing summary, themes, patterns, and suggestions.
        """
        if not settings.NVIDIA_API_KEY:
            raise ValueError("NVIDIA_API_KEY is not configured in backend environment.")

        endpoint = f"{self.base_url}/chat/completions"

        clean_notes = (reflection_notes or "").strip()
        notes_prompt = (
            f'"{clean_notes}"'
            if clean_notes
            else "(No additional free-form text provided. Rely on structured check-in options.)"
        )

        user_content = (
            f"User Survey Choices:\n"
            f"- Physical Tension: {physical_tension}\n"
            f"- Mental State: {mental_state}\n\n"
            f"Free-form Journal Reflection:\n{notes_prompt}\n\n"
            f"Analyze this reflection and return ONLY the JSON object."
        )

        messages = [
            {"role": "system", "content": JOURNAL_ANALYSIS_SYSTEM_PROMPT},
            {"role": "user", "content": user_content},
        ]

        headers = {
            "Authorization": f"Bearer {settings.NVIDIA_API_KEY}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        }

        payload = {
            "model": self.model_id,
            "messages": messages,
            "temperature": 0.35,
            "top_p": 0.95,
            "max_tokens": 1024,
            "stream": False,
        }

        logger.info(
            "Calling NVIDIA API [Journal Analysis] [model=%s, notes_len=%d]",
            self.model_id,
            len(clean_notes),
        )

        async with httpx.AsyncClient(timeout=self.timeout) as client:
            try:
                response = await client.post(endpoint, headers=headers, json=payload)
                response.raise_for_status()
            except httpx.TimeoutException as exc:
                logger.error("NVIDIA API journal analysis timed out after %.1f seconds", self.timeout)
                raise TimeoutError("NVIDIA API timed out while analyzing journal reflection.") from exc
            except httpx.HTTPStatusError as exc:
                logger.error("NVIDIA API journal analysis HTTP error: status_code=%d", exc.response.status_code)
                raise RuntimeError(
                    f"NVIDIA API responded with error status {exc.response.status_code}"
                ) from exc
            except httpx.RequestError as exc:
                logger.error("NVIDIA API network connection failure: %s", type(exc).__name__)
                raise ConnectionError("Failed to reach NVIDIA API endpoint.") from exc

        data = response.json()
        choices = data.get("choices")
        if not choices or not isinstance(choices, list) or len(choices) == 0:
            raise ValueError("Invalid or empty response choices received from NVIDIA API.")

        raw_content = choices[0].get("message", {}).get("content", "")
        if not raw_content:
            raise ValueError("Empty message content returned by NVIDIA model.")

        cleaned_json = sanitize_json_text(raw_content)

        try:
            parsed = json.loads(cleaned_json)
        except json.JSONDecodeError as exc:
            logger.error("Failed to parse JSON response from NVIDIA Nemotron: %s", exc)
            raise ValueError("NVIDIA model did not return valid JSON.") from exc

        # Normalize themes/patterns if returned as list
        def normalize_string_or_list(val: Any, default: str) -> str:
            if isinstance(val, list):
                return ", ".join(str(v).strip() for v in val if v)
            if isinstance(val, str) and val.strip():
                return val.strip()
            return default

        summary = parsed.get("summary") or "Your self-reflection has been recorded with mindful awareness."
        emotional_themes = normalize_string_or_list(
            parsed.get("emotional_themes"), "Balanced self-awareness and intentional pacing"
        )
        stress_patterns = normalize_string_or_list(
            parsed.get("stress_patterns"), "No pronounced distress patterns detected in voluntary self-report"
        )
        supportive_observations = normalize_string_or_list(
            parsed.get("supportive_observations"),
            "Conscious engagement with inward reflection supports nervous system regulation.",
        )

        # Normalize suggestions
        raw_suggestions = parsed.get("grounding_suggestions")
        normalized_suggestions = []
        if isinstance(raw_suggestions, list):
            for s in raw_suggestions:
                if isinstance(s, dict) and s.get("title"):
                    path = s.get("path", "/exercises")
                    if not path.startswith("/"):
                        path = "/exercises/breathing" if "breath" in str(s).lower() else "/exercises"
                    normalized_suggestions.append({
                        "title": s.get("title", "Guided Calming Exercise"),
                        "path": path,
                        "category": s.get("category", "Mindfulness"),
                        "duration": s.get("duration", "3–5 mins"),
                        "rationale": s.get("rationale", "Promotes physiological grounding."),
                    })

        if not normalized_suggestions:
            normalized_suggestions = [
                {
                    "title": "Box Breathing (4-4-4-4)",
                    "path": "/exercises/breathing",
                    "category": "Breathing Reset",
                    "duration": "3–5 mins",
                    "rationale": "Balances autonomic tone and calms somatic tension.",
                },
                {
                    "title": "5-4-3-2-1 Sensory Grounding",
                    "path": "/exercises",
                    "category": "Mindfulness",
                    "duration": "4 mins",
                    "rationale": "Anchors cognitive pacing to present sensory inputs.",
                },
            ]

        return {
            "summary": summary,
            "emotional_themes": emotional_themes,
            "stress_patterns": stress_patterns,
            "supportive_observations": supportive_observations,
            "grounding_suggestions": normalized_suggestions[:2],
        }


nvidia_client = NvidiaClient()
