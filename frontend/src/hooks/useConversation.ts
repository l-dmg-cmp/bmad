import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { Conversation } from '../types';

export const useCreateConversation = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: { developerId: number; businessId: number }) =>
      apiClient.post<Conversation>('/api/conversations', data),
    onSuccess: (response) => {
      const newConversation = response.data;
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      navigate(`/conversations/${newConversation.id}`);
    },
    onError: (error) => {
      console.error('Failed to create conversation:', error);
    },
  });
};