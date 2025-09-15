import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { Business } from '../types';
import { CreateBusinessData } from '../api/services/businessService';

// Query keys
export const businessKeys = {
  all: ['businesses'] as const,
  lists: () => [...businessKeys.all, 'list'] as const,
  list: (filters: object) => [...businessKeys.lists(), filters] as const,
  details: () => [...businessKeys.all, 'detail'] as const,
  detail: (id: string | undefined) => [...businessKeys.details(), id] as const,
};

// Hook to get a single business
export const useBusiness = (id?: string) => {
  return useQuery({
    queryKey: businessKeys.detail(id),
    queryFn: () => apiClient.get<Business>(`/api/businesses/${id}`),
    enabled: !!id,
    select: (response) => response.data,
  });
};

// Hook to get all businesses
export const useBusinesses = () => {
  return useQuery({
    queryKey: businessKeys.lists(),
    queryFn: () => apiClient.get<Business[]>('/api/businesses'),
    select: (response) => response.data,
  });
};

// Hook to create a business
export const useCreateBusiness = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: CreateBusinessData) =>
      apiClient.post<Business>('/api/businesses', data),
    onSuccess: (response) => {
      const newBusiness = response.data;
      queryClient.invalidateQueries({ queryKey: businessKeys.lists() });
      queryClient.setQueryData(
        businessKeys.detail(newBusiness.id.toString()),
        newBusiness
      );
      navigate(`/businesses/${newBusiness.id}`);
    },
    onError: (error) => {
      console.error('Failed to create business:', error);
    },
  });
};

// Hook to update a business
export const useUpdateBusiness = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Business> }) =>
      apiClient.put<Business>(`/api/businesses/${id}`, data),
    onSuccess: (response, { id }) => {
      const updatedBusiness = response.data;
      queryClient.setQueryData(
        businessKeys.detail(id),
        updatedBusiness
      );
      queryClient.invalidateQueries({ queryKey: businessKeys.lists() });
      navigate(`/businesses/${id}`);
    },
    onError: (error) => {
      console.error('Failed to update business:', error);
    },
  });
};