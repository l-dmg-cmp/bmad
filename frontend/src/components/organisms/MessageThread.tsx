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
        {messages.map((message) => {
          const isSender = message.sender?.id === user?.id;
          return (
            <div
              key={message.id}
              className={clsx('flex w-full mb-4', {
                'justify-end': isSender,
                'justify-start': !isSender,
              })}
            >
              <div
                className={clsx('flex items-end', {
                  'flex-row-reverse': isSender,
                })}
              >
                <Avatar src={message.sender?.avatarUrl} alt={message.sender?.name || ''} size="base" />
                <div
                  className={clsx('rounded-lg px-4 py-2', {
                    'bg-green-500 text-white ml-3': isSender,
                    'bg-gray-300 text-black mr-3': !isSender,
                  })}
                >
                  <p className="font-semibold">{message.sender?.name}</p>
                  <p>{message.body}</p>
                  <p
                    className={clsx('text-xs mt-1', {
                      'text-green-200': isSender,
                      'text-gray-500': !isSender,
                    })}
                  >
                    {new Date(message.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <MessageInputForm sendMessage={sendMessage} />
    </div>
  );
};

export default MessageThread;