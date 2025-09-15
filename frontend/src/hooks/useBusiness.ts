import { useInfiniteQuery, useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { Business } from '../types';
import { businessService, CreateBusinessData } from '../api/services/businessService';

// Search filters
export interface SearchFilters {
  name?: string;
  location?: string;
}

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

// Hook to search businesses
export const useSearchBusinesses = (filters: SearchFilters) => {
  return useInfiniteQuery({
    queryKey: ['businesses', filters],
    queryFn: async ({ pageParam = 1 }) => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          params.set(key, String(value));
        }
      });
      params.set('page', String(pageParam - 1));
      const response = await businessService.searchBusinesses(params);
      return response.data;
    },
    getNextPageParam: (lastPage: any, allPages) => {
      return lastPage.last ? undefined : allPages.length + 1;
    },
    select: (data) => ({
      pages: data.pages.map((page: any) => page.content),
      pageParams: data.pageParams,
    }),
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