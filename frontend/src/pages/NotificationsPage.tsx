import React from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { getNotificationsByUserId, markNotificationAsRead } from '@/api/services/notificationService';
import { useSessionStore } from '@/store/useSessionStore';

const NotificationsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const { user } = useSessionStore();

  const { data: notifications, isLoading, isError } = useQuery(
    ['notifications', user?.id],
    () => getNotificationsByUserId(user!.id),
    {
      enabled: !!user,
    }
  );

  const mutation = useMutation(markNotificationAsRead, {
    onSuccess: () => {
      queryClient.invalidateQueries(['notifications', user?.id]);
    },
  });

  const handleMarkAsRead = (notificationId: number) => {
    mutation.mutate(notificationId);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error fetching notifications</div>;
  }

  return (
    <div>
      <h1>Notifications</h1>
      <ul>
        {notifications?.map((notification) => (
          <li key={notification.id}>
            {notification.message}
            {!notification.read && (
              <button onClick={() => handleMarkAsRead(notification.id)}>
                Mark as read
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationsPage;