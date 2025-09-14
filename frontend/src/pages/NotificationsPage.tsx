import React from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../api/apiClient';

interface Notification {
  id: number;
  message: string;
  read: boolean;
  timestamp: string;
}

const NotificationsPage: React.FC = () => {
  const { data, isLoading, error } = useQuery<{ notifications: Notification[] }>({
    queryKey: ['notifications'],
    queryFn: () => apiClient.get('/notifications'),
  });

  if (error) {
    return <div>Error loading notifications</div>;
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Notifications</h1>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <ul className="space-y-4">
          {data?.notifications.map((notification) => (
            <li key={notification.id} className={`p-4 border rounded-lg ${notification.read ? 'bg-gray-100' : 'bg-white'}`}>
              <p>{notification.message}</p>
              <p className="text-sm text-gray-500">{new Date(notification.timestamp).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NotificationsPage;