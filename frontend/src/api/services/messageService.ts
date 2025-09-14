import apiClient from '../apiClient';
import { Message } from '../../types';

interface CreateMessagePayload {
  conversationId: number;
  body: string;
}

export const messageService = {
  createMessage: (payload: CreateMessagePayload) => {
    return apiClient.post<Message>('/api/messages', payload);
  },
};