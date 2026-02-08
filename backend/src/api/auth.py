from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlmodel import Session, select
from datetime import timedelta
from typing import Optional

from ..database import get_session
from ..models.user_model import User, UserCreate, UserRead, get_password_hash, verify_password
from ..middleware.auth_middleware import verify_jwt_token
from ..lib.jwt_utils import create_access_token
from ..config import settings


router = APIRouter()


@router.post("/register", response_model=UserRead)
def register_user(
    user: UserCreate,
    session: Session = Depends(get_session)
):
    """
    Register a new user.
    """
    # Check if user already exists
    existing_user = session.exec(select(User).where(User.email == user.email)).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    db_user = User(
        email=user.email,
        password=hashed_password
    )
    session.add(db_user)
    session.commit()
    session.refresh(db_user)
    
    return db_user


@router.post("/login")
def login_user(
    form_data: OAuth2PasswordRequestForm = Depends(),
    session: Session = Depends(get_session)
):
    """
    Authenticate user and return access token.
    """
    # Find user by email
    user = session.exec(select(User).where(User.email == form_data.username)).first()
    if not user or not verify_password(form_data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Create access token
    access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(
        data={"sub": str(user.id)}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": UserRead.from_orm(user) if hasattr(UserRead, 'from_orm') else UserRead(
            id=user.id,
            email=user.email,
            is_active=user.is_active,
            created_at=user.created_at,
            updated_at=user.updated_at
        )
    }


@router.get("/me", response_model=UserRead)
def get_current_user(current_user: User = Depends(verify_jwt_token)):
    """
    Get current user info.
    """
    return current_user


@router.post("/logout")
def logout_user(current_user: User = Depends(verify_jwt_token)):
    """
    Logout user (currently just a placeholder since JWTs are stateless).
    """
    # In a real application, you might want to add the token to a blacklist
    return {"message": "Logged out successfully"}