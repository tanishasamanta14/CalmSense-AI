import logging
from typing import NamedTuple
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from supabase import create_client, ClientOptions

from app.core.config import settings

logger = logging.getLogger("calmsense.auth")
security = HTTPBearer(auto_error=False)


class AuthenticatedUser(NamedTuple):
    id: str
    email: str
    token: str


def get_supabase_admin_client():
    """Returns a client for administrative checks if service role key is present, else anon client."""
    key = settings.SUPABASE_SERVICE_ROLE_KEY or settings.SUPABASE_ANON_KEY
    return create_client(settings.SUPABASE_URL, key)


def get_user_scoped_client(token: str):
    """
    Creates a Supabase client configured with the verified user's Bearer token.
    All database operations executed with this client strictly adhere to Supabase Row Level Security (RLS).
    """
    return create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_ANON_KEY,
        options=ClientOptions(headers={"Authorization": f"Bearer {token}"}),
    )


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> AuthenticatedUser:
    """
    Dependency that extracts the Bearer token from the request, verifies it with Supabase Auth,
    and returns the verified AuthenticatedUser. Raises 401 if missing, expired, or invalid.
    """
    if not credentials or not credentials.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication credentials are required.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = credentials.credentials.strip()

    try:
        # Use anon client to verify token against Supabase Auth /auth/v1/user
        supabase = create_client(settings.SUPABASE_URL, settings.SUPABASE_ANON_KEY)
        user_response = supabase.auth.get_user(token)

        if not user_response or not user_response.user:
            logger.warning("Supabase token verification returned empty user object.")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired session token.",
                headers={"WWW-Authenticate": "Bearer"},
            )

        user = user_response.user
        return AuthenticatedUser(id=str(user.id), email=str(user.email or ""), token=token)

    except HTTPException:
        raise
    except Exception as exc:
        logger.error("Token verification failed: %s: %s", type(exc).__name__, str(exc))
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session could not be verified. Please sign in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )
