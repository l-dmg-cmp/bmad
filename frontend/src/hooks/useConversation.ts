import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { conversationService } from '../api/services/conversationService';

export const useCreateConversation = () => {
  const navigate = useNavigate();

  return useMutation(
    (developerId: string) => conversationService.createConversation(developerId),
    {
      onSuccess: (data: { data: { id: number } }) => {
        navigate(`/messages/${data.data.id}`);
      },
    }
  );
};