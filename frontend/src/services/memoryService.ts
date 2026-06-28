import { apiClient } from './apiClient';
import { Memory, MemorySearchResult, ChatQuery, ChatResponse, MemoryType } from '../types';


export const memoryService = {
  /**
   * Retrieves all memories for the current user.
   */
  async listMemories(skip = 0, limit = 100): Promise<Memory[]> {
    return apiClient<Memory[]>(`/memories/?skip=${skip}&limit=${limit}`);
  },

  /**
   * Retrieves detailed memory metadata by ID.
   */
  async getMemory(id: number): Promise<Memory> {
    return apiClient<Memory>(`/memories/${id}`);
  },

  /**
   * Uploads a new file (PDF, Image, Voice note) or saves a written text note.
   */
  async createMemory(
    title: string,
    memoryType: MemoryType,
    content?: string,
    file?: File
  ): Promise<Memory> {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('memory_type', memoryType);
    
    if (content) {
      formData.append('content', content);
    }
    
    if (file) {
      formData.append('file', file);
    }

    return apiClient<Memory>('/memories/', {
      method: 'POST',
      body: formData,
    });
  },

  /**
   * Updates title or content values of a memory.
   */
  async updateMemory(id: number, data: { title?: string; content?: string }): Promise<Memory> {
    return apiClient<Memory>(`/memories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  /**
   * Deletes a memory from database and vector indexes.
   */
  async deleteMemory(id: number): Promise<boolean> {
    return apiClient<boolean>(`/memories/${id}`, {
      method: 'DELETE',
    });
  },

  /**
   * Queries vector search matches against memories.
   */
  async search(query: string, limit = 5): Promise<MemorySearchResult[]> {
    return apiClient<MemorySearchResult[]>(`/search/?q=${encodeURIComponent(query)}&limit=${limit}`);
  },

  /**
   * Performs retrieval-augmented conversational chat using the search query and LLMs.
   */
  async chat(prompt: string, conversationId?: string): Promise<ChatResponse> {
    const body: ChatQuery = { prompt, conversation_id: conversationId };
    return apiClient<ChatResponse>('/chat/', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },
};
