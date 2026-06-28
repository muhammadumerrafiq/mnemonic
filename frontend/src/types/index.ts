export interface User {
  id: number;
  email: string;
  full_name: string | null;
  is_active: boolean;
}

export type MemoryType = 'pdf' | 'image' | 'note' | 'voice' | 'video';

export interface Memory {
  id: number;
  title: string;
  content: string | null;
  memory_type: MemoryType;
  file_path: string | null;
  vector_id: string | null;
  created_at: string;
  updated_at: string;
  owner_id: number;
}

export interface MemorySearchResult {
  memory: Memory;
  score: number;
}

export interface ChatQuery {
  prompt: string;
  conversation_id?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatResponse {
  response: string;
  conversation_id: string;
  sources: Memory[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
