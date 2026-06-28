const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';


export class APIError extends Error {
  constructor(public status: number, message: string, public detail?: any) {
    super(message);
    this.name = 'APIError';
  }
}


export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('mnemonic_token');
  const headers = new Headers(options.headers || {});

  // Inject authentication header if jwt is active locally
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  // Set Content-Type unless uploading forms
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  const config: RequestInit = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    // Handle responses with no content cleanly
    if (response.status === 204) {
      return {} as T;
    }

    if (!response.ok) {
      let errorDetail = 'API Request failed';
      try {
        const errJson = await response.json();
        errorDetail = errJson.detail || errorDetail;
      } catch {
        // Fallback if body is not JSON
      }
      throw new APIError(response.status, errorDetail);
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new Error(error instanceof Error ? error.message : 'Network failure');
  }
}
