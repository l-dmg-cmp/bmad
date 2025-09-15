import apiClient from '../apiClient';
import { Specialty } from '../../types/specialty';
import { RoleLevel } from '../../types/roleLevel';
import { RoleType } from '../../types/roleType';

export const marketDataService = {
  getSpecialties: () => {
    return apiClient.get<Specialty[]>('/api/specialties');
  },
  getRoleLevels: () => {
    return apiClient.get<RoleLevel[]>('/api/role-levels');
  },
  getRoleTypes: () => {
    return apiClient.get<RoleType[]>('/api/role-types');
  },
};