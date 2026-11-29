from typing import Optional, List
from pydantic import BaseModel, Field


class ChatMessage(BaseModel):
    role: str = Field(..., description="Message role: user, assistant, or system")
    content: str = Field(..., min_length=1, max_length=4000, description="Message text content")


class CompanionChatRequest(BaseModel):
    message: str = Field(
        ...,
        min_length=1,
        max_length=2000,
        description="The user's self-reflection message to the AI Companion",
    )


class CompanionChatResponse(BaseModel):
    id: str = Field(..., description="Unique message UUID")
    sender: str = Field(default="assistant", description="Sender type")
    role: str = Field(default="assistant", description="Message role")
    text: str = Field(..., description="Empathetic, reflective guidance response from the AI Companion")
    suggestedAction: Optional[str] = Field(
        default=None,
        description="Optional grounding exercise recommendation (e.g. Try Box Breathing, 5-4-3-2-1 Grounding)",
    )
    timestamp: str = Field(..., description="Formatted local display time")
    createdAt: Optional[str] = Field(default=None, description="ISO timestamp")
    model: str = Field(default="nvidia/nemotron-3.5-bolt-e4b", description="Model ID used for inference")
