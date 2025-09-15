import apiClient from '../apiClient';
import { Business } from '../../types';

export interface CreateBusinessData {
  name: string;
  bio: string;
  location: string;
}

export const businessService = {
  getBusinesses: (params: URLSearchParams = new URLSearchParams()) => {
    return apiClient.get<{ content: Business[] }>(`/api/search/businesses?${params.toString()}`)
      .then(response => response.data.content || []);
  },
  searchBusinesses: (params: URLSearchParams) => {
    return apiClient.get<any>(`/api/businesses/search?${params.toString()}`);
  },
  getBusinessById: async (id: number) => {
    const response = await apiClient.get<Business>(`/api/businesses/${id}`);
    return response.data;
  },
  createBusiness: (data: CreateBusinessData) => {
    return apiClient.post<Business>('/api/businesses', data);
  },
  updateBusiness: (id: number, data: Partial<Business>) => {
    return apiClient.put<Business>(`/api/businesses/${id}`, data);
  },
};