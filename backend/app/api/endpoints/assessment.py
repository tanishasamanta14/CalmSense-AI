import logging
from datetime import datetime
from typing import Dict
from fastapi import APIRouter, Depends, HTTPException, status

from app.core.auth import AuthenticatedUser, get_current_user, get_user_scoped_client
from app.schemas.assessment import JournalAnalysisRequest, JournalAnalysisResponse
from app.services.nvidia_client import nvidia_client

logger = logging.getLogger("calmsense.assessment")
router = APIRouter(prefix="/assessment", tags=["Assessment & Journal Analysis"])

# Mappings preserving exact existing scoring methodology
Q1_CONFIG: Dict[str, Dict[str, object]] = {
    "relaxed": {"label": "Completely relaxed and easeful", "score": 90},
    "mild_shoulders": {"label": "Occasional tightness in neck or shoulders", "score": 70},
    "restless": {"label": "Noticeable restlessness or shallow breathing", "score": 45},
    "heavy_fatigue": {"label": "Heavy muscular tension and racing thoughts", "score": 25},
}

Q2_CONFIG: Dict[str, Dict[str, object]] = {
    "grounded": {"label": "Steady, grounded, and able to pace myself", "score": 90},
    "brief_worry": {"label": "Brief flutter of concern, resolved quickly", "score": 70},
    "overthinking": {"label": "Persistent overthinking and self-doubt", "score": 50},
    "overwhelmed": {"label": "Felt overwhelmed and needed to withdraw", "score": 30},
}


def calculate_status_level(score: int) -> str:
    """Calculates constraint-compliant status level matching Supabase CHECK constraint."""
    if score >= 80:
        return "Grounded"
    if score >= 65:
        return "Moderate Calm"
    if score >= 45:
        return "Mild Tension"
    return "Elevated Tension"


@router.post(
    "/journal-analysis",
    response_model=JournalAnalysisResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Analyze journal entry and structured check-in using NVIDIA Nemotron 3.5 Bolt E4B",
)
async def analyze_journal_assessment(
    request: JournalAnalysisRequest,
    current_user: AuthenticatedUser = Depends(get_current_user),
):
    # 1. Validate structured question inputs
    q1_info = Q1_CONFIG.get(request.q1)
    if not q1_info:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid physical tension selection: '{request.q1}'.",
        )

    q2_info = Q2_CONFIG.get(request.q2)
    if not q2_info:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid mental state selection: '{request.q2}'.",
        )

    # 2. Preserve existing scoring methodology exactly
    q1_score = int(q1_info["score"])
    q2_score = int(q2_info["score"])
    calculated_score = max(0, min(100, round((q1_score + q2_score) / 2)))
    status_level = calculate_status_level(calculated_score)

    clean_notes = (request.reflection_notes or "").strip()

    # 3. Invoke NVIDIA Nemotron 3.5 Bolt E4B for structured reflection analysis
    try:
        analysis = await nvidia_client.analyze_journal_entry(
            physical_tension=str(q1_info["label"]),
            mental_state=str(q2_info["label"]),
            reflection_notes=clean_notes if clean_notes else None,
        )
    except TimeoutError as exc:
        logger.error("NVIDIA API timeout during journal analysis for user_id=%s", current_user.id)
        raise HTTPException(
            status_code=status.HTTP_504_GATEWAY_TIMEOUT,
            detail="The AI Journal Analysis timed out. Please try saving your reflection again.",
        ) from exc
    except Exception as exc:
        logger.error(
            "NVIDIA API error during journal analysis for user_id=%s: %s",
            current_user.id,
            type(exc).__name__,
        )
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="The AI Journal Analysis service is momentarily unavailable. Please try again shortly.",
        ) from exc

    # 4. Construct exploratory signal indicators from real Nemotron output
    signals = [
        {
            "name": "Emotional Themes",
            "score": calculated_score,
            "status": "Healthy" if calculated_score >= 65 else "Awareness",
            "interpretation": analysis["emotional_themes"],
        },
        {
            "name": "Pacing & Concern Patterns",
            "score": max(30, min(100, calculated_score - 3)),
            "status": "Healthy" if calculated_score >= 70 else "Caution",
            "interpretation": analysis["stress_patterns"],
        },
        {
            "name": "Supportive Observations",
            "score": min(100, calculated_score + 4),
            "status": "Healthy",
            "interpretation": analysis["supportive_observations"],
        },
    ]

    interventions = analysis["grounding_suggestions"]

    # 5. Persist to Supabase public.assessments using user-scoped client (enforces RLS)
    user_client = get_user_scoped_client(current_user.token)
    db_payload = {
        "user_id": current_user.id,
        "modality": "text",
        "reflection_notes": clean_notes if clean_notes else None,
        "overall_calm_score": calculated_score,
        "status_level": status_level,
        "summary": analysis["summary"],
        "signals": signals,
        "recommended_interventions": interventions,
        "is_exploratory": True,
    }

    try:
        insert_res = user_client.table("assessments").insert(db_payload).execute()
        if not insert_res.data:
            raise RuntimeError("Database did not return saved assessment row.")
        saved_row = insert_res.data[0]
    except Exception as exc:
        logger.error("Failed to persist assessment to Supabase: %s: %s", type(exc).__name__, str(exc))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to record assessment session to your history.",
        )

    # 6. Non-blocking user streak increment
    try:
        user_client.rpc("increment_user_streak", {"user_id_param": current_user.id}).execute()
    except Exception:
        pass

    created_at = saved_row.get("created_at") or datetime.utcnow().isoformat()

    return JournalAnalysisResponse(
        id=str(saved_row["id"]),
        userId=str(saved_row["user_id"]),
        modality="Mindful Journal & Reflection",
        overallCalmScore=saved_row["overall_calm_score"],
        statusLevel=saved_row["status_level"],
        summary=saved_row["summary"],
        reflectionNotes=saved_row.get("reflection_notes"),
        signals=saved_row["signals"],
        recommendedInterventions=saved_row["recommended_interventions"],
        isExploratory=saved_row.get("is_exploratory", True),
        createdAt=created_at,
        date=created_at,
    )
