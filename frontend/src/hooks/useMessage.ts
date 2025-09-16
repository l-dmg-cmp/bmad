import { useState, useEffect, useCallback } from 'react';
import { messageService } from '../api/services/messageService';
import { Message } from '../types';
import { useSessionStore } from '../store/useSessionStore';

export const useMessages = (conversationId: string) => {
  const { user } = useSessionStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    if (!conversationId) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await messageService.getMessagesByConversation(conversationId);
      setMessages(response.data);
    } catch (err) {
      setError('Failed to fetch messages');
    } finally {
      setIsLoading(false);
    }
  }, [conversationId]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const sendMessage = async (body: string) => {
    if (!conversationId) return;

    if (!user) return;

    try {
      const newMessage: Message = {
        id: Date.now(), // Temporary ID
        conversationId: parseInt(conversationId, 10),
        senderId: user.id,
        sender: user,
        body,
        createdAt: new Date().toISOString(),
      };

      setMessages((prevMessages) => [...prevMessages, newMessage]);

      await messageService.createMessage({
        conversationId: parseInt(conversationId, 10),
        body,
      });
    } catch (err) {
      setError('Failed to send message');
    }
  };

  return { messages, isLoading, error, refetch: fetchMessages, sendMessage };
};