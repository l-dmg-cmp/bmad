import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { Developer } from '../components/molecules';

// Types for API requests
export interface CreateDeveloperData {
  name: string;
  title: string;
  location: string;
  availability?: 'available' | 'busy' | 'unavailable';
  rate?: string;
  skills: string[];
}

export interface UpdateDeveloperData {
  name?: string;
  title?: string;
  location?: string;
  availability?: 'available' | 'busy' | 'unavailable';
  rate?: string;
  skills?: string[];
}

export interface SearchFilters {
  roleLevels?: string[];
  roleTypes?: string[];
  specialties?: string[];
  location?: string;
  query?: string;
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

// Hook to get all developers with optional filters
export const useDevelopers = (filters: SearchFilters = {}) => {
  return useQuery({
    queryKey: developerKeys.list(filters),
    queryFn: () => {
      const params = new URLSearchParams();
      
      if (filters.roleLevels?.length) {
        filters.roleLevels.forEach(level => params.append('roleLevels', level));
      }
      if (filters.roleTypes?.length) {
        filters.roleTypes.forEach(type => params.append('roleTypes', type));
      }
      if (filters.specialties?.length) {
        filters.specialties.forEach(specialty => params.append('specialties', specialty));
      }
      if (filters.location) {
        params.append('location', filters.location);
      }

      const queryString = params.toString();
      const url = queryString ? `/api/developers?${queryString}` : '/api/developers';
      
      return apiClient.get<Developer[]>(url);
    },
    select: (response) => response.data,
  });
};

// Hook to search developers
export const useSearchDevelopers = (query: string) => {
  return useQuery({
    queryKey: developerKeys.search(query),
    queryFn: () => apiClient.get<Developer[]>(`/api/developers/search?query=${encodeURIComponent(query)}`),
    enabled: !!query && query.length > 0,
    select: (response) => response.data,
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
      apiClient.put<Developer>(`/api/developers/${id}`, data),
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