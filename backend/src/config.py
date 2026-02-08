from pydantic_settings import BaseSettings
from typing import Optional
import os


class Settings(BaseSettings):
    app_name: str = "Todo App API"
    app_version: str = "1.0.0"
    # Use SQLite for local development, PostgreSQL for production
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./todo_app.db")
    secret_key: str = "your-secret-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    class Config:
        env_file = ".env"


settings = Settings()