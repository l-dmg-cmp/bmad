import apiClient from '../apiClient';
import { Business } from '../../types';

export const businessService = {
  getBusinesses: (params: URLSearchParams = new URLSearchParams()) => {
    return apiClient.get<{ content: Business[] }>(`/api/search/businesses?${params.toString()}`)
      .then(response => response.data.content || []);
  },
  getBusinessById: (id: number) => {
    return apiClient.get<Business>(`/api/businesses/${id}`);
  },
  updateBusiness: (id: number, data: Partial<Business>) => {
    return apiClient.put<Business>(`/api/businesses/${id}`, data);
  },
};