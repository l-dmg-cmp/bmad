import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../api/apiClient';
import { Input } from '../atoms';
import { Button } from '../atoms';

interface MessageInputFormProps {
  conversationId: number;
}

const MessageInputForm: React.FC<MessageInputFormProps> = ({ conversationId }) => {
  const [content, setContent] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newMesage: { content: string; conversationId: number }) => {
      return apiClient.post('/messages', newMesage);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', conversationId] });
      setContent('');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      mutation.mutate({ content, conversationId });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center mt-4">
      <Input
        label="Message"
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type a message..."
        className="flex-1"
        labelClassName="sr-only"
      />
      <Button type="submit" className="ml-2" disabled={mutation.isPending}>
        {mutation.isPending ? 'Sending...' : 'Send'}
      </Button>
    </form>
  );
};

export default MessageInputForm;