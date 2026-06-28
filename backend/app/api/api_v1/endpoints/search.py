from typing import Any, List
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api import deps
from app.database.session import get_db
from app.schemas import memory as memory_schemas
from app.schemas import user as user_schemas
from app.services.memory import MemoryService

router = APIRouter()


@router.get("/", response_model=List[memory_schemas.MemorySearchResult])
def search_memories(
    *,
    db: Session = Depends(get_db),
    q: str = Query(..., description="The query string to semantically search for"),
    limit: int = Query(5, ge=1, le=50, description="Max search results"),
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    Search memories semantically using vector embeddings.
    """
    memory_service = MemoryService(db)
    results = memory_service.search_memories(
        owner_id=current_user.id,
        query_text=q,
        limit=limit
    )
    return results
