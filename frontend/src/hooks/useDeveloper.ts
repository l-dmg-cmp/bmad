import { useInfiniteQuery, useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { Developer } from '../types';
import { developerService } from '../api/services/developerService';

// Types for API requests
export interface CreateDeveloperData {
  name: string;
  title: string;
  bio: string;
  location: string;
  availability?: 'available' | 'busy' | 'unavailable';
  rate?: string;
  skills?: string[];
}

export interface UpdateDeveloperData {
  name?: string;
  bio?: string;
  location?: string;
  roleLevel?: string;
  roleType?: string;
  specialties?: string[];
  rate?: string;
 linkedin?: string;
 github?: string;
 twitter?: string;
 searchStatus?: 'ACTIVELY_LOOKING' | 'OPEN' | 'NOT_INTERESTED' | 'INVISIBLE';
 profilePicture?: string;
}

export interface SearchFilters {
  roleLevels?: string[];
  roleTypes?: string[];
  specialties?: string[];
  location?: string;
  query: string;
 searchStatus?: 'ACTIVELY_LOOKING' | 'OPEN' | 'NOT_INTERESTED' | 'INVISIBLE';
}

// Query keys
export const developerKeys = {
  all: ['developers'] as const,
  lists: () => [...developerKeys.all, 'list'] as const,
  list: (filters: SearchFilters) => [...developerKeys.lists(), filters] as const,
  details: () => [...developerKeys.all, 'detail'] as const,
  detail: (id: string | undefined) => [...developerKeys.details(), id] as const,
  search: (query: string) => [...developerKeys.all, 'search', query] as const,
};

// Hook to get a single developer
export const useDeveloper = (id?: string) => {
  return useQuery({
    queryKey: developerKeys.detail(id),
    queryFn: () => apiClient.get<Developer>(`/api/developers/${id}`),
    enabled: !!id,
    select: (response) => response.data,
  });
};

// Hook to search developers
export const useSearchDevelopers = (filters: SearchFilters) => {
  return useInfiniteQuery({
    queryKey: ['developers', filters],
    queryFn: async ({ pageParam = 1 }) => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((v) => params.append(key, v));
        } else if (value) {
          params.set(key, String(value));
        }
      });
      params.set('page', String(pageParam - 1));
      const response = await developerService.searchDevelopers(params, filters.searchStatus);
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

// Hook to create a developer
export const useCreateDeveloper = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: CreateDeveloperData) => 
      apiClient.post<Developer>('/api/developers', data),
    onSuccess: (response) => {
      const newDeveloper = response.data;
      // Invalidate and refetch developers list
      queryClient.invalidateQueries({ queryKey: developerKeys.lists() });
      
      // Add the new developer to the cache
      queryClient.setQueryData(
        developerKeys.detail(newDeveloper.id.toString()),
        newDeveloper
      );

      // Navigate to the new developer's profile
      navigate(`/developers/${newDeveloper.id}`);
    },
    onError: (error) => {
      console.error('Failed to create developer:', error);
    },
  });
};

// Hook to update a developer
export const useUpdateDeveloper = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateDeveloperData }) =>
      apiClient.put<Developer>(`/api/developers/${id}`, {
        name: data.name,
        bio: data.bio,
        location: data.location,
        roleLevel: data.roleLevel,
        roleType: data.roleType,
        specialties: data.specialties,
        rate: data.rate,
       linkedin: data.linkedin,
       github: data.github,
       twitter: data.twitter,
       searchStatus: data.searchStatus,
       profilePicture: data.profilePicture,
      }),
    onSuccess: (response, { id }) => {
      const updatedDeveloper = response.data;
      // Update the developer in the cache
      queryClient.setQueryData(
        developerKeys.detail(id),
        updatedDeveloper
      );

      // Invalidate developers list to ensure consistency
      queryClient.invalidateQueries({ queryKey: developerKeys.lists() });

      // Navigate back to the profile view
      navigate(`/developers/${id}`);
    },
    onError: (error) => {
      console.error('Failed to update developer:', error);
    },
  });
};

// Hook to delete a developer (if needed in the future)
export const useDeleteDeveloper = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (id: string) => 
      apiClient.delete(`/api/developers/${id}`),
    onSuccess: (_, id) => {
      // Remove the developer from cache
      queryClient.removeQueries({ queryKey: developerKeys.detail(id) });
      
      // Invalidate developers list
      queryClient.invalidateQueries({ queryKey: developerKeys.lists() });

      // Navigate to developers list
      navigate('/developers');
    },
    onError: (error) => {
      console.error('Failed to delete developer:', error);
    },
  });
};