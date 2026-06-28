from typing import Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api import deps
from app.database.session import get_db
from app.schemas import chat as chat_schemas
from app.schemas import user as user_schemas
from app.services.memory import MemoryService
from app.core.config import settings

router = APIRouter()


@router.post("/", response_model=chat_schemas.ChatResponse)
def chat_with_memories(
    *,
    db: Session = Depends(get_db),
    query_in: chat_schemas.ChatQuery,
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    RAG (Retrieval-Augmented Generation) chat endpoint.
    Retrieves matching memories first, constructs context, and prompts Gemini.
    """
    memory_service = MemoryService(db)
    
    # 1. Fetch matching vector databases memories
    matches = memory_service.search_memories(
        owner_id=current_user.id,
        query_text=query_in.prompt,
        limit=3
    )
    
    sources = [m["memory"] for m in matches]
    
    # 2. Construct context block from matches
    context_str = ""
    if sources:
        context_parts = []
        for i, source in enumerate(sources):
            content_snippet = (source.content[:200] + "...") if len(source.content or "") > 200 else (source.content or "")
            context_parts.append(f"[{i+1}] Title: {source.title}\nContent: {content_snippet}")
        context_str = "\n\n".join(context_parts)

    # 3. Request Gemini completion or use mock fallback
    response_text = ""
    if not settings.GEMINI_API_KEY:
        if sources:
            response_text = (
                f"Based on your stored memories (found {len(sources)} matches, including '{sources[0].title}'), "
                "here is a summary: This is a placeholder response because the Gemini API key is not configured. "
                f"You asked: '{query_in.prompt}'"
            )
        else:
            response_text = (
                "I searched your memories but couldn't find any relevant details. "
                f"Here is a generic response to: '{query_in.prompt}'. "
                "Please upload documents or configure your Gemini API Key in your configuration (.env)."
            )
    else:
        # Real integration loop example:
        # import google.generativeai as genai
        # model = genai.GenerativeModel('gemini-pro')
        # system_prompt = (
        #     "You are Mnemonic, a helpful AI Memory assistant. "
        #     "Use the user's memories below to answer their prompt:\n"
        #     f"Memories:\n{context_str}\n\n"
        #     "Answer the prompt naturally based only on the memories provided."
        # )
        # response = model.generate_content([system_prompt, query_in.prompt])
        # response_text = response.text
        response_text = "[Gemini Mock RAG Response] Simulated answer with context mapping."
        
    return chat_schemas.ChatResponse(
        response=response_text,
        conversation_id=query_in.conversation_id or "default_conv",
        sources=sources
    )
