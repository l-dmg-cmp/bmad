import React from 'react';
import { Notification } from '../../types/notification';
import { clsx } from 'clsx';

interface NotificationDropdownProps {
  notifications: Notification[];
  onMarkAsRead: (id: number) => void;
  onViewAll: () => void;
}

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ notifications, onMarkAsRead, onViewAll }) => {
  return (
    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold">Notifications</h3>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <p className="p-4 text-gray-500">No new notifications</p>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={clsx('p-4 border-b hover:bg-gray-100', {
                'bg-blue-50': !notification.readStatus,
              })}
            >
              <p>{notification.message}</p>
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-gray-500">{new Date(notification.createdAt).toLocaleString()}</p>
                {!notification.readStatus && (
                  <button
                    onClick={() => onMarkAsRead(notification.id)}
                    className="text-xs text-blue-500 hover:underline"
                  >
                    Mark as read
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;