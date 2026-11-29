from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


class JournalAnalysisRequest(BaseModel):
    q1: str = Field(
        ...,
        description="Physical tension selection: relaxed, mild_shoulders, restless, heavy_fatigue",
    )
    q2: str = Field(
        ...,
        description="Mental state selection: grounded, brief_worry, overthinking, overwhelmed",
    )
    reflection_notes: Optional[str] = Field(
        default=None,
        max_length=5000,
        description="Free-form reflection journal entry (q3)",
    )


class SignalIndicator(BaseModel):
    name: str
    score: int
    status: str
    interpretation: str


class InterventionItem(BaseModel):
    title: str
    path: str
    category: str
    duration: str
    rationale: Optional[str] = None


class JournalAnalysisResponse(BaseModel):
    id: str
    userId: str
    modality: str
    overallCalmScore: int
    statusLevel: str
    summary: str
    reflectionNotes: Optional[str] = None
    signals: List[Dict[str, Any]]
    recommendedInterventions: List[Dict[str, Any]]
    isExploratory: bool = True
    createdAt: str
    date: str
