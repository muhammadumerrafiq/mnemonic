from typing import List, Optional
from pydantic import BaseModel
from app.schemas.memory import Memory


class ChatQuery(BaseModel):
    prompt: str
    conversation_id: Optional[str] = None


class ChatMessage(BaseModel):
    role: str  # 'user' or 'assistant'
    content: str
    timestamp: float


class ChatResponse(BaseModel):
    response: str
    conversation_id: str
    sources: List[Memory] = []
