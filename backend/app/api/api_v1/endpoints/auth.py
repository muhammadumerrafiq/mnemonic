from typing import Any
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.api import deps
from app.core import security
from app.database.session import get_db
from app.schemas import user as user_schemas
from app.services.user import UserService

router = APIRouter()


@router.post("/register", response_model=user_schemas.User, status_code=status.HTTP_201_CREATED)
def register_user(
    *,
    db: Session = Depends(get_db),
    user_in: user_schemas.UserCreate,
) -> Any:
    """
    Registers a new user account.
    """
    user_service = UserService(db)
    user = user_service.get_by_email(user_in.email)
    if user:
        raise HTTPException(
            status_code=400,
            detail="The user with this email already exists in the system.",
        )
    return user_service.create(user_in)


@router.post("/login", response_model=user_schemas.Token)
def login_access_token(
    db: Session = Depends(get_db),
    form_data: OAuth2PasswordRequestForm = Depends(),
) -> Any:
    """
    OAuth2 compatible token login, retrieve a JWT access token.
    """
    user_service = UserService(db)
    user = user_service.authenticate(form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=400, detail="Incorrect email or password"
        )
    elif not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
        
    return {
        "access_token": security.create_access_token(subject=user.id),
        "token_type": "bearer",
    }


@router.get("/me", response_model=user_schemas.User)
def read_user_me(
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    Get current logged-in user profile.
    """
    return current_user
