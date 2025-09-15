import React, { useState } from 'react';

interface MessageInputFormProps {
  sendMessage: (message: string) => void;
}

const MessageInputForm: React.FC<MessageInputFormProps> = ({ sendMessage }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessage(message);
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <div className="flex">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-2 border rounded-l-lg"
          placeholder="Type a message..."
        />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-r-lg">
          Send
        </button>
      </div>
    </form>
  );
};

export default MessageInputForm;