import apiClient from '../apiClient';
import { Developer } from '../../types';

export interface CreateDeveloperData {
  name: string;
  title: string;
  bio: string;
  location: string;
  availability?: 'available' | 'busy' | 'unavailable';
  rate?: string;
  roleLevel?: string;
  roleType?: string;
  specialties?: string[];
  skills?: string[];
}

export const developerService = {
  getDevelopers: () => {
    return apiClient.get<Developer[]>('/api/developers');
  },
  searchDevelopers: (params: URLSearchParams, searchStatus?: string) => {
   if (searchStatus) {
     params.set('searchStatus', searchStatus);
   }
    return apiClient.get<Developer[]>(`/api/developers/search?${params.toString()}`);
  },
  getDeveloperById: async (id: number) => {
    const response = await apiClient.get<Developer>(`/api/developers/${id}`);
    return response.data;
  },
  createDeveloper: (data: CreateDeveloperData) => {
    return apiClient.post<Developer>('/api/developers', data);
  },
  updateDeveloper: (id: number, data: Partial<Developer>) => {
    return apiClient.put<Developer>(`/api/developers/${id}`, data);
  },
};