import React from 'react';
import { Conversation } from '../../types/conversation';

interface ConversationTableProps {
  conversations: Conversation[];
}

const ConversationTable: React.FC<ConversationTableProps> = ({ conversations }) => {
  return (
    <table className="min-w-full bg-white">
      <thead>
        <tr>
          <th className="py-2 px-4 border-b">Developer</th>
          <th className="py-2 px-4 border-b">Business</th>
          <th className="py-2 px-4 border-b">Date</th>
        </tr>
      </thead>
      <tbody>
        {conversations.map((conversation) => (
          <tr key={conversation.id}>
            <td className="py-2 px-4 border-b">{conversation.developer.username}</td>
            <td className="py-2 px-4 border-b">{conversation.business.username}</td>
            <td className="py-2 px-4 border-b">{new Date(conversation.createdAt).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ConversationTable;