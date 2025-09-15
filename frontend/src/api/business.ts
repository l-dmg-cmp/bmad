import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from './apiClient';
import { Business } from '../types';

const API_URL = '/api/businesses';

// Type for update data
export type UpdateBusinessData = Partial<Omit<Business, 'id'>>;

// Query keys
export const businessKeys = {
  all: ['businesses'] as const,
  lists: () => [...businessKeys.all, 'list'] as const,
  details: () => [...businessKeys.all, 'detail'] as const,
  detail: (id: string | undefined) => [...businessKeys.details(), id] as const,
};

// Fetch a single business profile
export const useBusinessProfile = (id: string) => {
  return useQuery({
    queryKey: businessKeys.detail(id),
    queryFn: () => apiClient.get<Business>(`${API_URL}/${id}`),
    enabled: !!id,
    select: (response) => response.data,
  });
};

// Update an existing business profile
export const useUpdateBusinessProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateBusinessData }) =>
      apiClient.put<Business>(`${API_URL}/${id}`, data),
    onSuccess: (response, { id }) => {
      // Update the cache
      queryClient.setQueryData(businessKeys.detail(id.toString()), response.data);
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: businessKeys.lists() });
    },
  });
};