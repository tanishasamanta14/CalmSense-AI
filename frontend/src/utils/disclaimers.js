/**
 * Mental health safety, non-diagnostic disclaimers, and privacy policies
 * for CalmSense AI.
 */

export const MEDICAL_DISCLAIMER = {
  short: "CalmSense AI is a wellness and self-reflection companion, NOT a diagnostic medical tool. All metrics and scores are mock/sample indicators for self-awareness.",
  full: "CalmSense AI does not provide clinical diagnoses, psychiatric assessments, or medical treatment plans. Behavioral signals, voice pitch variations, and text sentiments are exploratory markers intended solely for mindful reflection. If you are experiencing acute distress or panic, please consult a licensed healthcare provider or reach out to emergency wellness resources.",
  crisisHelplines: [
    { name: "National Suicide & Crisis Lifeline", contact: "Call or text 988 (USA)" },
    { name: "Crisis Text Line", contact: "Text HOME to 741741" },
    { name: "International Crisis Lines", contact: "befrienders.org" }
  ]
};

export const PRIVACY_DISCLAIMER = {
  localOnly: "Privacy First: Sensor inputs (audio/visual) are completely optional and processed locally in your browser. No voice audio, video feeds, or biometric data are recorded, stored, or sent to any server in Phase 1.",
  micOptional: "Microphone access is 100% optional. You may skip voice analysis at any time and use text journaling instead."
};
