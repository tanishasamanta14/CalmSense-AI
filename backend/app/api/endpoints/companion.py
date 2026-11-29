import logging
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status

from app.core.auth import AuthenticatedUser, get_current_user, get_user_scoped_client
from app.core.config import settings
from app.schemas.companion import CompanionChatRequest, CompanionChatResponse
from app.services.nvidia_client import nvidia_client

logger = logging.getLogger("calmsense.companion")
router = APIRouter(prefix="/companion", tags=["AI Wellness Companion"])


def format_display_time(iso_str: str) -> str:
    """Formats an ISO timestamp to local display time (e.g. '09:41 PM')."""
    try:
        dt = datetime.fromisoformat(iso_str.replace("Z", "+00:00"))
        return dt.strftime("%I:%M %p")
    except Exception:
        return "Just now"


@router.post(
    "/chat",
    response_model=CompanionChatResponse,
    status_code=status.HTTP_200_OK,
    summary="Chat with the CalmSense AI Companion (NVIDIA Nemotron 3.5 Bolt E4B)",
)
async def chat_with_companion(
    request: CompanionChatRequest,
    current_user: AuthenticatedUser = Depends(get_current_user),
):
    clean_message = request.message.strip()
    if not clean_message:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Message content cannot be empty.",
        )

    # Scoped Supabase client enforcing RLS (auth.uid() = current_user.id)
    user_client = get_user_scoped_client(current_user.token)

    # 1. Fetch recent conversation context for continuity (last 6 messages)
    history = []
    try:
        history_res = (
            user_client.table("companion_messages")
            .select("role, content")
            .eq("user_id", current_user.id)
            .order("created_at", desc=True)
            .limit(6)
            .execute()
        )
        if history_res.data:
            history = list(reversed(history_res.data))
    except Exception as exc:
        logger.warning("Could not fetch conversation context: %s: %s", type(exc).__name__, str(exc))

    # 2. Persist user message exactly once to Supabase
    try:
        user_insert = (
            user_client.table("companion_messages")
            .insert({
                "user_id": current_user.id,
                "role": "user",
                "content": clean_message,
            })
            .execute()
        )
        if not user_insert.data:
            raise RuntimeError("Database did not confirm message insertion.")
    except Exception as exc:
        logger.error("Failed to persist user message: %s: %s", type(exc).__name__, str(exc))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to record your message to conversation history.",
        )

    # 3. Invoke NVIDIA Nemotron 3.5 Bolt E4B
    try:
        assistant_text, suggested_action = await nvidia_client.generate_companion_reply(
            user_message=clean_message,
            conversation_history=history,
        )
    except TimeoutError as exc:
        logger.error("NVIDIA API timeout during companion turn for user_id=%s", current_user.id)
        raise HTTPException(
            status_code=status.HTTP_504_GATEWAY_TIMEOUT,
            detail="The AI Wellness Companion took too long to reply. Please try sending your reflection again.",
        ) from exc
    except Exception as exc:
        logger.error(
            "NVIDIA API error during companion turn for user_id=%s: %s",
            current_user.id,
            type(exc).__name__,
        )
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="The AI Wellness Companion is momentarily unavailable. Please try again shortly.",
        ) from exc

    # 4. Persist assistant response exactly once to Supabase
    try:
        assistant_insert = (
            user_client.table("companion_messages")
            .insert({
                "user_id": current_user.id,
                "role": "assistant",
                "content": assistant_text,
                "suggested_action": suggested_action,
                "metadata": {"model": settings.NVIDIA_MODEL_ID},
            })
            .execute()
        )
        if not assistant_insert.data:
            raise RuntimeError("Database did not confirm assistant message insertion.")
        saved_row = assistant_insert.data[0]
    except Exception as exc:
        logger.error("Failed to persist assistant response: %s: %s", type(exc).__name__, str(exc))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to record assistant guidance to conversation history.",
        )

    created_at = saved_row.get("created_at")
    timestamp = format_display_time(created_at) if created_at else "Just now"

    return CompanionChatResponse(
        id=str(saved_row.get("id")),
        sender="assistant",
        role="assistant",
        text=saved_row.get("content", assistant_text),
        suggestedAction=saved_row.get("suggested_action"),
        timestamp=timestamp,
        createdAt=created_at,
        model=settings.NVIDIA_MODEL_ID,
    )
