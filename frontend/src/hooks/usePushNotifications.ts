import { useEffect } from 'react';
import { createOrUpdateToken, deleteToken } from '@/api/services/notificationService';
import { useSessionStore } from '@/store/useSessionStore';

const usePushNotifications = () => {
  const { isInitialized } = useSessionStore();

  useEffect(() => {
    if (!isInitialized) return;

    // This is a placeholder for the push notification token
    const token = 'mock-push-notification-token';
    const platform = 'web'; // or 'ios', 'android'

    const registerToken = async () => {
      try {
        await createOrUpdateToken({ token, platform });
        console.log('Push notification token registered successfully.');
      } catch (error) {
        console.error('Failed to register push notification token:', error);
      }
    };

    const unregisterToken = async () => {
      if (token === 'mock-push-notification-token') {
        console.log('Skipping unregister for mock token.');
        return;
      }
      try {
        await deleteToken(token);
        console.log('Push notification token unregistered successfully.');
      } catch (error) {
        console.error('Failed to unregister push notification token:', error);
      }
    };

    registerToken();

    return () => {
      unregisterToken();
    };
  }, [isInitialized]);
};

export default usePushNotifications;