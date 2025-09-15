import apiClient from '../apiClient';
import { Message } from '../../types';

interface CreateMessagePayload {
  conversationId: number;
  body: string;
}

export const messageService = {
  getMessagesByConversation: (conversationId: string) => {
    return apiClient.get<Message[]>(`/api/messages/conversation/${conversationId}`);
  },
  createMessage: (payload: CreateMessagePayload) => {
    return apiClient.post<Message>('/api/messages', payload);
  },
};