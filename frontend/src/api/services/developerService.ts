import apiClient from '../apiClient';
import { Developer } from '../../types';

export const developerService = {
  getDevelopers: () => {
    return apiClient.get<Developer[]>('/api/developers');
  },
  getDeveloperById: (id: number) => {
    return apiClient.get<Developer>(`/api/developers/${id}`);
  },
  updateDeveloper: (id: number, data: Partial<Developer>) => {
    return apiClient.put<Developer>(`/api/developers/${id}`, data);
  },
};