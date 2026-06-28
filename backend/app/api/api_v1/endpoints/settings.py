from typing import Any
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.api import deps
from app.database.session import get_db
from app.schemas import user as user_schemas
from app.services.user import UserService

router = APIRouter()


@router.get("/profile", response_model=user_schemas.User)
def get_user_profile(
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    Retrieve active user settings and configurations.
    """
    return current_user


@router.put("/profile", response_model=user_schemas.User)
def update_user_profile(
    *,
    db: Session = Depends(get_db),
    user_in: user_schemas.UserUpdate,
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    Update active user configuration settings (names, credentials, emails).
    """
    user_service = UserService(db)
    return user_service.update(user_id=current_user.id, obj_in=user_in)
