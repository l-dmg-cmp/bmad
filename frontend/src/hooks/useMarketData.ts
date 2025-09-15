import { useQuery } from '@tanstack/react-query';
import { marketDataService } from '../api/services/marketDataService';

export const marketDataKeys = {
  specialties: ['specialties'] as const,
  roleLevels: ['roleLevels'] as const,
  roleTypes: ['roleTypes'] as const,
};

export const useSpecialties = () => {
  return useQuery({
    queryKey: marketDataKeys.specialties,
    queryFn: async () => {
      const response = await marketDataService.getSpecialties();
      return response.data;
    },
  });
};

export const useRoleLevels = () => {
  return useQuery({
    queryKey: marketDataKeys.roleLevels,
    queryFn: async () => {
      const response = await marketDataService.getRoleLevels();
      return response.data;
    },
  });
};

export const useRoleTypes = () => {
  return useQuery({
    queryKey: marketDataKeys.roleTypes,
    queryFn: async () => {
      const response = await marketDataService.getRoleTypes();
      return response.data;
    },
  });
};