import React from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../../api/apiClient';
import { Avatar } from '../atoms';
import MessageInputForm from '../molecules/MessageInputForm';

interface Message {
  id: number;
  sender: {
    id: number;
    name: string;
    avatarUrl?: string;
  };
  content: string;
  timestamp: string;
}

interface MessageThreadProps {
  conversationId: number;
}

const MessageThread: React.FC<MessageThreadProps> = ({ conversationId }) => {
  const { data, isLoading, error } = useQuery<{ messages: Message[] }>({
    queryKey: ['messages', conversationId],
    queryFn: () => apiClient.get(`/conversations/${conversationId}/messages`),
    enabled: !!conversationId,
  });

  if (isLoading) {
    return <div>Loading messages...</div>;
  }

  if (error) {
    return <div>Error loading messages</div>;
  }

  return (
    <div className="p-4 border rounded-lg shadow h-full flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {data?.messages.map((message) => (
          <div key={message.id} className="flex items-start mb-4">
            <Avatar src={message.sender.avatarUrl} alt={message.sender.name} size="base" />
            <div className="ml-3">
              <p className="font-semibold">{message.sender.name}</p>
              <p>{message.content}</p>
              <p className="text-xs text-gray-500">{new Date(message.timestamp).toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
      <MessageInputForm conversationId={conversationId} />
    </div>
  );
};

export default MessageThread;