from datetime import datetime
from typing import Optional
from pydantic import BaseModel


# Shared properties
class MemoryBase(BaseModel):
    title: str
    content: Optional[str] = None
    memory_type: str  # 'pdf', 'image', 'note', 'voice', 'video'


# Properties to receive via API on creation
class MemoryCreate(MemoryBase):
    pass


# Properties to receive via API on update
class MemoryUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None


class MemoryInDBBase(MemoryBase):
    id: int
    owner_id: int
    file_path: Optional[str] = None
    vector_id: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# Properties to return to client
class Memory(MemoryInDBBase):
    pass


# Search response with similarity score
class MemorySearchResult(BaseModel):
    memory: Memory
    score: float
