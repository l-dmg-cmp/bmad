import React from 'react';
import { useParams } from 'react-router-dom';
import { useMessages } from '../hooks/useMessage';

const ConversationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { messages, isLoading, error } = useMessages(id!);

  if (isLoading) {
    return <div className="p-8">Loading messages...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Conversation {id}</h1>
      <div className="mt-4">
        {messages.map((message) => (
          <div key={message.id} className="p-2 border-b">
            <p className="font-bold">{message.sender.name}</p>
            <p>{message.body}</p>
            <p className="text-xs text-gray-500">{new Date(message.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversationPage;