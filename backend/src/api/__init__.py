from fastapi import APIRouter
from .tasks import router as tasks_router
from .auth import router as auth_router


api_router = APIRouter()
api_router.include_router(tasks_router, prefix="/tasks", tags=["tasks"])
api_router.include_router(auth_router, prefix="/auth", tags=["auth"])