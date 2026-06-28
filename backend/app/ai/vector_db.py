from typing import Dict, List, Any
from app.core.config import settings


class ChromaDBService:
    def __init__(self):
        self.host = settings.CHROMADB_HOST
        self.port = settings.CHROMADB_PORT
        # In production: initialize chromadb HTTPClient or PersistentClient
        # import chromadb
        # self.client = chromadb.HttpClient(host=self.host, port=self.port)
        # self.collection = self.client.get_or_create_collection("memories")

    def upsert_memory_vector(
        self,
        vector_id: str,
        vector: List[float],
        metadata: Dict[str, Any],
        document_text: str
    ) -> bool:
        """
        Inserts or updates a memory embedding vector in ChromaDB.
        """
        # In production:
        # self.collection.upsert(
        #     ids=[vector_id],
        #     embeddings=[vector],
        #     metadatas=[metadata],
        #     documents=[document_text]
        # )
        print(f"[ChromaDB Mock] Upserted vector {vector_id} with metadata {metadata}")
        return True

    def search_vectors(
        self,
        owner_id: int,
        query_vector: List[float],
        limit: int = 5
    ) -> List[Dict[str, Any]]:
        """
        Searches closest embeddings in ChromaDB for a given query vector.
        Filters by owner_id for multi-tenant isolation.
        """
        # In production:
        # results = self.collection.query(
        #     query_embeddings=[query_vector],
        #     n_results=limit,
        #     where={"owner_id": owner_id}
        # )
        # Parse output into clean dict format
        print(f"[ChromaDB Mock] Querying vectors for owner {owner_id}")
        return []

    def delete_vector(self, vector_id: str) -> bool:
        """
        Deletes vector from database by its ID.
        """
        # In production:
        # self.collection.delete(ids=[vector_id])
        print(f"[ChromaDB Mock] Deleted vector {vector_id}")
        return True
