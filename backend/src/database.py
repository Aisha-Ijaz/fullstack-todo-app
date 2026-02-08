from sqlalchemy import create_engine
from sqlalchemy.pool import StaticPool
from sqlmodel import Session
from .config import settings
import os


# Create the database engine
# Use different pool settings for SQLite vs PostgreSQL
if settings.database_url.startswith("sqlite"):
    engine = create_engine(
        settings.database_url,
        connect_args={"check_same_thread": False},  # Required for SQLite
        poolclass=StaticPool,  # Recommended for SQLite
        echo=False  # Set to True for debugging SQL queries
    )
else:
    from sqlalchemy.pool import QueuePool
    engine = create_engine(
        settings.database_url,
        poolclass=QueuePool,
        pool_size=5,
        pool_recycle=300,
        pool_pre_ping=True,
    )


def get_session():
    with Session(engine) as session:
        yield session