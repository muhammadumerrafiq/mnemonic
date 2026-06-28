from datetime import datetime
from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship
from app.database.base_class import Base


class Memory(Base):
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True, nullable=False)
    content = Column(Text, nullable=True)  # Extracted text (OCR, PDF reader, or Whisper transcript)
    memory_type = Column(String(50), nullable=False)  # 'pdf', 'image', 'note', 'voice', 'video'
    file_path = Column(String(1024), nullable=True)  # Path to local uploads or cloud storage
    vector_id = Column(String(255), unique=True, index=True, nullable=True)  # Pointer to ChromaDB collection entry
    
    # Audit timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Ownership
    owner_id = Column(Integer, ForeignKey("user.id", ondelete="CASCADE"), nullable=False)
    owner = relationship("User", back_populates="memories")
