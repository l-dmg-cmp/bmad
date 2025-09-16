import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/apiClient';
import { Avatar } from '../components/atoms';
import MessageThread from '../components/organisms/MessageThread';
import { useSessionStore } from '../store/useSessionStore';
import { Conversation as ConversationType, User } from '../types';

interface Conversation {
  id: number;
  participant: {
    id: number;
    name: string;
    avatarUrl?: string;
  };
  lastMessage: {
    content: string;
    timestamp: string;
  };
}

const ConversationsPage: React.FC = () => {
  const [selectedConversationId, setSelectedConversationId] = useState<number | null>(null);
  const { user } = useSessionStore();
  const { data: conversations, isLoading, error } = useQuery<ConversationType[], Error, Conversation[]>({
    queryKey: ['conversations', user],
    queryFn: () => apiClient.get('/api/conversations').then(res => res.data),
    select: (data: ConversationType[]) => {
      if (!user) return [];
      return data.map(conversation => {
        const participant = user.role === 'developer' ? conversation.business : conversation.developer;
        return {
          ...conversation,
          participant: {
            id: participant.id,
            name: participant.name,
            avatarUrl: participant.profilePicture,
          },
          lastMessage: {
            content: 'No messages yet',
            timestamp: conversation.updatedAt,
          },
        };
      });
    },
    enabled: !!user,
  });

  useEffect(() => {
    if (conversations && conversations.length > 0 && !selectedConversationId) {
      setSelectedConversationId(conversations[0].id);
    }
  }, [conversations, selectedConversationId]);

  if (error) {
    return <div>Error loading conversations</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="p-4 border rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Conversations</h2>
            {isLoading ? (
              <div>Loading...</div>
            ) : (
              <ul>
                {conversations?.map((conversation) => (
                  <li key={conversation.id} onClick={() => setSelectedConversationId(conversation.id)}>
                    <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                      <Avatar src={conversation.participant.avatarUrl} alt={conversation.participant.name} size="base" />
                      <div className="ml-4">
                        <p className="font-semibold">{conversation.participant.name}</p>
                        <p className="text-sm text-gray-500">{conversation.lastMessage.content}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="md:col-span-2">
          {selectedConversationId ? (
            <MessageThread conversationId={String(selectedConversationId)} />
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-500">Select a conversation to start chatting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConversationsPage;