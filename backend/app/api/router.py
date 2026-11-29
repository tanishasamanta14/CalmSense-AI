from fastapi import APIRouter
from app.api.endpoints.assessment import router as assessment_router
from app.api.endpoints.companion import router as companion_router

api_router = APIRouter(prefix="/api")
api_router.include_router(companion_router)
api_router.include_router(assessment_router)
