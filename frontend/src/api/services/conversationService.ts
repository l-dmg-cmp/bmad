import apiClient from '../apiClient';
import { Conversation, MessageDTO } from '../../types';

export const conversationService = {
  getConversations: () => {
    return apiClient.get<Conversation[]>('/api/conversations');
  },
  getConversationMessages: (id: number) => {
    return apiClient.get<MessageDTO[]>(`/api/conversations/${id}/messages`);
  },
};