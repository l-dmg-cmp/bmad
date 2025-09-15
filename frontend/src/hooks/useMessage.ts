import { useState, useEffect, useCallback } from 'react';
import { messageService } from '../api/services/messageService';
import { Message } from '../types';

export const useMessages = (conversationId: string) => {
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

    try {
      const response = await messageService.createMessage({
        conversationId: parseInt(conversationId, 10),
        body,
      });
      setMessages((prevMessages) => [...prevMessages, response.data]);
    } catch (err) {
      setError('Failed to send message');
    }
  };

  return { messages, isLoading, error, refetch: fetchMessages, sendMessage };
};