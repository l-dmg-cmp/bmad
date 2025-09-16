import React from 'react';
import { useMessages } from '../../hooks/useMessage';
import { useSessionStore } from '../../store/useSessionStore';
import { Avatar } from '../atoms';
import MessageInputForm from '../molecules/MessageInputForm';
import { clsx } from 'clsx';

interface MessageThreadProps {
  conversationId: string;
}

const MessageThread: React.FC<MessageThreadProps> = ({ conversationId }) => {
  const { messages, isLoading, error, sendMessage } = useMessages(conversationId);
  const { user } = useSessionStore();

  if (isLoading) {
    return <div>Loading messages...</div>;
  }

  if (error) {
    return <div>Error loading messages</div>;
  }

  return (
    <div className="p-4 border rounded-lg shadow h-full flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={clsx('flex items-start mb-4', {
              'justify-end': message.sender?.id === user?.id,
            })}
          >
            <Avatar src={message.sender?.avatarUrl} alt={message.sender?.name || ''} size="base" />
            <div
              className={clsx('ml-3', {
                'order-first mr-3 ml-0': message.sender?.id === user?.id,
              })}
            >
              <p className="font-semibold">{message.sender?.name}</p>
              <p>{message.body}</p>
              <p className="text-xs text-gray-500">{new Date(message.createdAt).toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
      <MessageInputForm sendMessage={sendMessage} />
    </div>
  );
};

export default MessageThread;