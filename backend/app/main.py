import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import settings

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("calmsense.main")

app = FastAPI(
    title="CalmSense AI Backend API",
    description="Backend services for CalmSense AI supporting NVIDIA Nemotron 3.5 Bolt E4B Companion and Supabase integration.",
    version="1.0.0",
)

# Configure CORS securely for existing frontend local origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount all /api routes
app.include_router(api_router)


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "project": "CalmSense AI",
        "model": settings.NVIDIA_MODEL_ID,
        "nvidia_configured": bool(settings.NVIDIA_API_KEY),
        "supabase_configured": bool(settings.SUPABASE_URL and settings.SUPABASE_ANON_KEY),
    }
