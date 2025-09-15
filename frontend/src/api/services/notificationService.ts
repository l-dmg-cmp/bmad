import apiClient from '../apiClient';
import { Notification } from '../../types/notification';
import { NotificationSettings } from '../../types/notificationSettings';

export const getNotificationSettings = async (): Promise<NotificationSettings> => {
  const response = await apiClient.get<NotificationSettings>('/api/settings/notifications');
  return response.data;
};

export const updateNotificationSettings = async (settings: NotificationSettings): Promise<NotificationSettings> => {
  const response = await apiClient.put<NotificationSettings>('/api/settings/notifications', settings);
  return response.data;
};

export const getNotificationsByUserId = async (userId: number): Promise<Notification[]> => {
  const response = await apiClient.get<Notification[]>(`/api/notifications/user/${userId}`);
  return response.data;
};

export const markNotificationAsRead = async (notificationId: number): Promise<void> => {
  await apiClient.put(`/api/notifications/${notificationId}/read`, {});
};

export const createOrUpdateToken = async (tokenData: { token: string; platform: string }): Promise<void> => {
  await apiClient.post('/api/notification_tokens', tokenData);
};

export const deleteToken = async (token: string): Promise<void> => {
  await apiClient.delete(`/api/notification_tokens/${token}`);
};