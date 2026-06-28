from typing import List, Optional
from sqlalchemy.orm import Session
from app.models.memory import Memory
from app.schemas.memory import MemoryCreate, MemoryUpdate
from app.ai.embeddings import GeminiEmbeddingService
from app.ai.vector_db import ChromaDBService


class MemoryService:
    def __init__(self, db: Session):
        self.db = db
        # Services injected / initialized
        self.embedding_service = GeminiEmbeddingService()
        self.vector_db = ChromaDBService()

    def get_by_id(self, memory_id: int) -> Optional[Memory]:
        return self.db.query(Memory).filter(Memory.id == memory_id).first()

    def list_by_owner(self, owner_id: int, skip: int = 0, limit: int = 100) -> List[Memory]:
        return (
            self.db.query(Memory)
            .filter(Memory.owner_id == owner_id)
            .offset(skip)
            .limit(limit)
            .all()
        )

    def create(self, owner_id: int, obj_in: MemoryCreate, file_path: Optional[str] = None) -> Memory:
        # Create standard ORM record
        db_obj = Memory(
            title=obj_in.title,
            content=obj_in.content,
            memory_type=obj_in.memory_type,
            file_path=file_path,
            owner_id=owner_id
        )
        self.db.add(db_obj)
        self.db.commit()
        self.db.refresh(db_obj)
        
        # Semantic Indexing Process Flow (Clean Architecture pipeline)
        # 1. Check if content exists to embed
        if db_obj.content:
            try:
                # 2. Get embeddings from AI model
                vector = self.embedding_service.get_embedding(db_obj.content)
                
                # 3. Store in VectorDB (ChromaDB)
                vector_id = f"mem_{db_obj.id}"
                self.vector_db.upsert_memory_vector(
                    vector_id=vector_id,
                    vector=vector,
                    metadata={
                        "owner_id": owner_id,
                        "memory_id": db_obj.id,
                        "type": db_obj.memory_type
                    },
                    document_text=db_obj.content
                )
                
                # 4. Save reference back to main database
                db_obj.vector_id = vector_id
                self.db.add(db_obj)
                self.db.commit()
                self.db.refresh(db_obj)
            except Exception as e:
                # In production: log error but do not fail the request; mark vector indexing as pending
                print(f"Failed to vector index memory {db_obj.id}: {e}")
                
        return db_obj

    def update(self, memory_id: int, obj_in: MemoryUpdate) -> Optional[Memory]:
        db_memory = self.get_by_id(memory_id)
        if not db_memory:
            return None
            
        update_data = obj_in.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_memory, field, value)
            
        self.db.add(db_memory)
        self.db.commit()
        self.db.refresh(db_memory)
        
        # If content changed, regenerate embedding and update ChromaDB
        if "content" in update_data and db_memory.content:
            try:
                vector = self.embedding_service.get_embedding(db_memory.content)
                vector_id = db_memory.vector_id or f"mem_{db_memory.id}"
                self.vector_db.upsert_memory_vector(
                    vector_id=vector_id,
                    vector=vector,
                    metadata={
                        "owner_id": db_memory.owner_id,
                        "memory_id": db_memory.id,
                        "type": db_memory.memory_type
                    },
                    document_text=db_memory.content
                )
                if not db_memory.vector_id:
                    db_memory.vector_id = vector_id
                    self.db.add(db_memory)
                    self.db.commit()
            except Exception as e:
                print(f"Failed to update vector index for memory {db_memory.id}: {e}")
                
        return db_memory

    def search_memories(self, owner_id: int, query_text: str, limit: int = 5) -> List[dict]:
        """
        Executes semantic search against ChromaDB using query embeddings
        and pulls corresponding details from the SQL DB.
        """
        results = []
        try:
            # 1. Embed search query
            query_vector = self.embedding_service.get_embedding(query_text)
            
            # 2. Query ChromaDB for nearest neighbors
            search_matches = self.vector_db.search_vectors(
                owner_id=owner_id,
                query_vector=query_vector,
                limit=limit
            )
            
            # 3. Join vector matches with database records
            for match in search_matches:
                memory_id = match["metadata"]["memory_id"]
                db_mem = self.get_by_id(memory_id)
                if db_mem:
                    results.append({
                        "memory": db_mem,
                        "score": match["score"]
                    })
        except Exception as e:
            print(f"Search failed: {e}")
            # Fallback to standard SQL ILIKE search in case vector DB is offline
            db_mems = (
                self.db.query(Memory)
                .filter(Memory.owner_id == owner_id)
                .filter(Memory.content.ilike(f"%{query_text}%"))
                .limit(limit)
                .all()
            )
            results = [{"memory": m, "score": 0.5} for m in db_mems]
            
        return results

    def delete(self, memory_id: int) -> bool:
        db_memory = self.get_by_id(memory_id)
        if not db_memory:
            return False
            
        # Delete from ChromaDB
        if db_memory.vector_id:
            try:
                self.vector_db.delete_vector(db_memory.vector_id)
            except Exception as e:
                print(f"Failed to delete vector {db_memory.vector_id}: {e}")
                
        # Delete from DB
        self.db.delete(db_memory)
        self.db.commit()
        return True
