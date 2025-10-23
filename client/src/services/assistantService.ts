import api from './api';

interface ChatMessage {
  role: string;
  content: string;
  createdAt: string;
}

interface ChatResponse {
  message: string;
}

export const assistantService = {
  sendMessage: async (message: string): Promise<string> => {
    const response = await api.post<ChatResponse>('/assistant/chat', { message });
    return response.data.message;
  },

  getHistory: async (limit = 50, offset = 0): Promise<ChatMessage[]> => {
    const response = await api.get<ChatMessage[]>('/assistant/history', {
      params: { limit, offset },
    });
    return response.data;
  },

  provideFeedback: async (messageId: string, feedback: string): Promise<void> => {
    await api.post('/assistant/feedback', { messageId, feedback });
  },
};
