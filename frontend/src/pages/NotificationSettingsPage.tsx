import React from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { getNotificationSettings, updateNotificationSettings } from '../api/services/notificationService';
import { NotificationSettings } from '../types/notificationSettings';

const NotificationSettingsPage: React.FC = () => {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery<NotificationSettings>('notificationSettings', getNotificationSettings);

  const mutation = useMutation(updateNotificationSettings, {
    onSuccess: () => {
      queryClient.invalidateQueries('notificationSettings');
    },
  });

  const handleToggle = (setting: keyof NotificationSettings) => {
    if (data) {
      mutation.mutate({ ...data, [setting]: !data[setting] });
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error fetching settings</div>;
  }

  return (
    <div>
      <h1>Notification Settings</h1>
      <div>
        <label>
          <input
            type="checkbox"
            checked={data?.newMessages || false}
            onChange={() => handleToggle('newMessages')}
          />
          New Messages
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={data?.hiringRequests || false}
            onChange={() => handleToggle('hiringRequests')}
          />
          Hiring Requests
        </label>
      </div>
    </div>
  );
};

export default NotificationSettingsPage;