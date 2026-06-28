from typing import Any, List
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.api import deps
from app.database.session import get_db
from app.schemas import memory as memory_schemas
from app.schemas import user as user_schemas
from app.services.memory import MemoryService

router = APIRouter()


@router.get("/", response_model=List[memory_schemas.Memory])
def read_memories(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    Retrieve all memories belonging to the authenticated user.
    """
    memory_service = MemoryService(db)
    return memory_service.list_by_owner(owner_id=current_user.id, skip=skip, limit=limit)


@router.post("/", response_model=memory_schemas.Memory, status_code=status.HTTP_201_CREATED)
def create_memory(
    *,
    db: Session = Depends(get_db),
    title: str = Form(...),
    memory_type: str = Form(...),  # 'pdf', 'image', 'note', 'voice', 'video'
    content: str = Form(None),
    file: UploadFile = File(None),
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    Create a new memory. Supports raw content uploads (notes) or file attachments.
    If a file is provided, content extraction (OCR, PDF parse, or Whisper transcript)
    will be triggered in the background.
    """
    memory_service = MemoryService(db)
    
    # In production: save file to disk or cloud storage, and trigger extraction
    file_path = None
    extracted_text = content or ""
    
    if file:
        file_path = f"uploads/{current_user.id}/{file.filename}"
        print(f"[File Upload Mock] Saved upload file to {file_path}")
        
        # Mock extraction trigger based on type
        if memory_type == "pdf":
            extracted_text = f"[PDF Extracted Text] mock content for {file.filename}"
        elif memory_type in ["image", "png", "jpg"]:
            extracted_text = f"[OCR Extracted Text] mock visual text in {file.filename}"
        elif memory_type in ["voice", "audio", "wav", "mp3"]:
            extracted_text = f"[Whisper Audio Transcript] mock transcript text in {file.filename}"
            
    memory_in = memory_schemas.MemoryCreate(
        title=title,
        memory_type=memory_type,
        content=extracted_text
    )
    
    return memory_service.create(
        owner_id=current_user.id,
        obj_in=memory_in,
        file_path=file_path
    )


@router.get("/{memory_id}", response_model=memory_schemas.Memory)
def read_memory(
    *,
    db: Session = Depends(get_db),
    memory_id: int,
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    Retrieve specific memory metadata by its ID.
    """
    memory_service = MemoryService(db)
    memory = memory_service.get_by_id(memory_id=memory_id)
    if not memory:
        raise HTTPException(status_code=404, detail="Memory not found")
    if memory.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to access this memory")
    return memory


@router.put("/{memory_id}", response_model=memory_schemas.Memory)
def update_memory(
    *,
    db: Session = Depends(get_db),
    memory_id: int,
    memory_in: memory_schemas.MemoryUpdate,
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    Update details (title/content) of a specific memory.
    """
    memory_service = MemoryService(db)
    memory = memory_service.get_by_id(memory_id=memory_id)
    if not memory:
        raise HTTPException(status_code=404, detail="Memory not found")
    if memory.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to modify this memory")
        
    return memory_service.update(memory_id=memory_id, obj_in=memory_in)


@router.delete("/{memory_id}", response_model=bool)
def delete_memory(
    *,
    db: Session = Depends(get_db),
    memory_id: int,
    current_user: user_schemas.User = Depends(deps.get_current_user),
) -> Any:
    """
    Delete a memory record and its vector index embeddings.
    """
    memory_service = MemoryService(db)
    memory = memory_service.get_by_id(memory_id=memory_id)
    if not memory:
        raise HTTPException(status_code=404, detail="Memory not found")
    if memory.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this memory")
        
    return memory_service.delete(memory_id=memory_id)
