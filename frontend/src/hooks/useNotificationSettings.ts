import { useState, useCallback } from 'react';
import { NotificationSettings } from '../types/notificationSettings';
import * as notificationService from '../api/services/notificationService';

export const useNotificationSettings = () => {
  const [settings, setSettings] = useState<NotificationSettings | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await notificationService.getNotificationSettings();
      setSettings(data);
    } catch (err) {
      setError('Failed to fetch notification settings.');
    } finally {
      setLoading(false);
    }
  }, []);

  const updateSettings = useCallback(async (newSettings: NotificationSettings) => {
    setLoading(true);
    setError(null);
    try {
      const data = await notificationService.updateNotificationSettings(newSettings);
      setSettings(data);
      return data;
    } catch (err) {
      setError('Failed to update notification settings.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    settings,
    loading,
    error,
    fetchSettings,
    updateSettings,
  };
};