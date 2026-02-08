from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
from uuid import UUID, uuid4


class Token(SQLModel):
    """Response model for JWT token"""
    access_token: str
    token_type: str


class TokenData(SQLModel):
    """Model for token data payload"""
    username: Optional[str] = None


class JWTTokenModel(SQLModel, table=True):
    """Database model for storing JWT tokens (if needed for blacklisting)"""
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    token: str = Field(index=True)  # The JWT token string
    expires_at: datetime  # Expiration timestamp for the token
    user_id: UUID = Field(foreign_key="user.id")  # Reference to the associated user
    issued_at: datetime  # When the token was issued
    token_type: str = Field(default="access")  # Type of token (e.g., "access", "refresh")
    is_blacklisted: bool = Field(default=False)  # Whether the token has been invalidated