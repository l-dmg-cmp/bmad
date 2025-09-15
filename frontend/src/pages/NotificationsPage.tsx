import React, { useEffect } from 'react';
import { useNotifications } from '../hooks/useNotifications';
import { useSessionStore } from '../store/useSessionStore';

const NotificationsPage: React.FC = () => {
  const { user } = useSessionStore();
  // Assuming user.id is of type number. Adjust if necessary.
  const { notifications, loading, error, fetchNotifications, markAsRead } = useNotifications(user!.id);

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user, fetchNotifications]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <h1>Notifications</h1>
      <ul>
        {notifications.map((notification) => (
          <li key={notification.id} style={{ textDecoration: notification.read ? 'line-through' : 'none' }}>
            {notification.message}
            {!notification.read && (
              <button onClick={() => markAsRead(notification.id)}>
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