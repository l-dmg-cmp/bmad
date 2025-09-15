import React, { useEffect, useState } from 'react';
import { useNotificationSettings } from '../hooks/useNotificationSettings';
import { NotificationSettings } from '../types';
import { toast } from 'react-toastify';

const NotificationSettingsPage: React.FC = () => {
  const { settings, loading, error, fetchSettings, updateSettings } = useNotificationSettings();
  const [localSettings, setLocalSettings] = useState<NotificationSettings | null>(null);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  useEffect(() => {
    if (settings) {
      setLocalSettings(settings);
    }
  }, [settings]);

  const handleToggle = (setting: keyof NotificationSettings) => {
    if (localSettings) {
      setLocalSettings({ ...localSettings, [setting]: !localSettings[setting] });
    }
  };

  const handleSave = async () => {
    if (localSettings) {
      try {
        await updateSettings(localSettings);
        toast.success('Settings updated successfully!');
      } catch (err) {
        toast.error('Failed to update settings.');
      }
    }
  };

  if (loading && !localSettings) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <h1>Notification Settings</h1>
      <div>
        <label>
          <input
            type="checkbox"
            checked={localSettings?.newMessages || false}
            onChange={() => handleToggle('newMessages')}
          />
          New Messages
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={localSettings?.hiringRequests || false}
            onChange={() => handleToggle('hiringRequests')}
          />
          Hiring Requests
        </label>
      </div>
      <button onClick={handleSave} disabled={loading}>
        {loading ? 'Saving...' : 'Save'}
      </button>
    </div>
  );
};

export default NotificationSettingsPage;