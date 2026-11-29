import os
from pathlib import Path
from typing import List
from dotenv import load_dotenv

# Explicitly load .env from the backend root directory
BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")


class Settings:
    # Supabase Configuration
    SUPABASE_URL: str = os.getenv("SUPABASE_URL", "").strip()
    SUPABASE_ANON_KEY: str = os.getenv("SUPABASE_ANON_KEY", "").strip()
    SUPABASE_SERVICE_ROLE_KEY: str = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip()

    # NVIDIA NIM Configuration (Nemotron 3.5 Bolt E4B)
    NVIDIA_API_KEY: str = os.getenv("NVIDIA_API_KEY", "").strip()
    NVIDIA_BASE_URL: str = os.getenv("NVIDIA_BASE_URL", "https://integrate.api.nvidia.com/v1").strip()
    NVIDIA_MODEL_ID: str = os.getenv("NVIDIA_MODEL_ID", "nvidia/nemotron-3.5-bolt-e4b").strip()

    # CORS Configuration
    CORS_ORIGINS: List[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]

    def validate(self) -> None:
        """Validates critical environment configuration without exposing secret values."""
        missing = []
        if not self.SUPABASE_URL:
            missing.append("SUPABASE_URL")
        if not self.SUPABASE_ANON_KEY:
            missing.append("SUPABASE_ANON_KEY")
        if not self.NVIDIA_API_KEY:
            missing.append("NVIDIA_API_KEY")

        if missing:
            raise ValueError(f"Missing required environment settings: {', '.join(missing)}")

    def __repr__(self) -> str:
        # Never expose secrets in string representation
        key_masked = f"{self.NVIDIA_API_KEY[:4]}...{self.NVIDIA_API_KEY[-4:]}" if len(self.NVIDIA_API_KEY) > 8 else "***"
        return (
            f"<Settings model='{self.NVIDIA_MODEL_ID}' "
            f"base_url='{self.NVIDIA_BASE_URL}' "
            f"supabase_url='{self.SUPABASE_URL}' "
            f"key_status='configured ({key_masked})'>"
        )


settings = Settings()
