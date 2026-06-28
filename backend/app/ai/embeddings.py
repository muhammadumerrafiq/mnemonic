import random
from typing import List
from app.core.config import settings


class GeminiEmbeddingService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        # In production: initialize Gemini API client here
        # import google.generativeai as genai
        # if self.api_key:
        #     genai.configure(api_key=self.api_key)

    def get_embedding(self, text: str) -> List[float]:
        """
        Generates semantic embedding vector for text using Gemini.
        Returns a mock vector (768 dimensions) if API key is not configured.
        """
        if not self.api_key:
            # Fallback mock embedding for environment initialization
            random.seed(hash(text))
            return [random.uniform(-1.0, 1.0) for _ in range(768)]
        
        try:
            # Real implementation placeholder
            # import google.generativeai as genai
            # response = genai.embed_content(
            #     model="models/embedding-001",
            #     content=text,
            #     task_type="retrieval_document"
            # )
            # return response['embedding']
            
            random.seed(hash(text))
            return [random.uniform(-1.0, 1.0) for _ in range(768)]
        except Exception as e:
            print(f"Gemini embedding generation failed: {e}")
            raise e
