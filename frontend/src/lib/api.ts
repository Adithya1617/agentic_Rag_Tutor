import axios from 'axios';

// Vite exposes env vars on import.meta.env; prefer VITE_BACKEND_URL
const API_BASE_URL = (import.meta as any).env?.VITE_BACKEND_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types for API requests and responses
export interface ChatRequest {
  message: string;
  conversation_id?: string;
  context?: {
    subject?: string;
    topic?: string;
    level?: string;
    style?: string;
    history?: Array<{
      role: 'user' | 'assistant';
      content: string;
    }>;
  };
}

export interface ChatResponse {
  answer: string;
  citations: Array<{
    title?: string;
    source_id?: string;
  }>;
}

export interface HealthResponse {
  status: string;
}

// API functions
export const chatAPI = {
  sendMessage: async (request: ChatRequest): Promise<ChatResponse> => {
    const response = await api.post('/chat/', request);
    return response.data;
  },
};

export const healthAPI = {
  check: async (): Promise<HealthResponse> => {
    const response = await api.get('/health/');
    return response.data;
  },
};

export const pdfAPI = {
  upload: async (file: File, subject?: string): Promise<void> => {
    const formData = new FormData();
    formData.append('file', file);
    if (subject) {
      formData.append('subject', subject);
    }
    
  await api.post('/pdfs/upload-pdf/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};