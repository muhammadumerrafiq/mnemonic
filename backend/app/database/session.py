from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# Create engine with pool pre-ping to check connections for health before using them
engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,
    # Standard settings for postgres in production
    pool_size=10,
    max_overflow=20,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    """
    Dependency function to get an active database session.
    Ensures the session is closed cleanly after request completion.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
