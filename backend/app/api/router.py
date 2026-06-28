from fastapi import APIRouter
from app.api.api_v1.router import api_router as api_v1_router

# Main application router
router = APIRouter()
router.include_router(api_v1_router)
