import apiClient from '../apiClient';
import { Page, Pageable } from '../../types/page';
import { User } from '../../types/user';
import { Specialty } from '../../types/specialty';
import { Conversation } from '../../types/conversation';
import { Referral } from '../../types/referral';

export interface SystemStats {
  totalUsers: number;
  totalDevelopers: number;
  totalBusinesses: number;
  revenue: number; // Assuming a number for simplicity
}

export interface UserStats {
  id: number;
  name: string;
  email: string;
  conversationsCount: number;
  referralsCount: number;
}

export const adminService = {
  getSystemStats: () => {
    return apiClient.get<SystemStats>('/api/admin/stats');
  },
  getUserStatistics: (id: number) => {
    return apiClient.get<UserStats>(`/api/admin/stats/user/${id}`);
  },
  getAllUsers: (pageable: Pageable) => {
    const params = new URLSearchParams({
      page: pageable.page.toString(),
      size: pageable.size.toString(),
      ...(pageable.sort && { sort: pageable.sort }),
    });
    return apiClient.get<Page<User>>(`/api/admin/users?${params.toString()}`);
  },
  impersonateUser: (id: number) => {
    return apiClient.post<{ token: string }>(`/api/admin/users/${id}/impersonate`, {});
  },
  invisiblizeDeveloperProfile: (id: number) => {
    return apiClient.post(`/api/admin/developers/${id}/invisiblize`, {});
  },
  createSpecialty: (specialty: { name: string }) => {
    return apiClient.post<Specialty>('/api/admin/specialties', specialty);
  },
  updateSpecialty: (id: number, specialty: { name: string }) => {
    return apiClient.put<Specialty>(`/api/admin/specialties/${id}`, specialty);
  },
  deleteSpecialty: (id: number) => {
    return apiClient.delete(`/api/admin/specialties/${id}`);
  },
  getAllConversations: (pageable: Pageable) => {
    const params = new URLSearchParams({
      page: pageable.page.toString(),
      size: pageable.size.toString(),
      ...(pageable.sort && { sort: pageable.sort }),
    });
    return apiClient.get<Page<Conversation>>(`/api/admin/conversations?${params.toString()}`);
  },
  getAllReferrals: (pageable: Pageable) => {
    const params = new URLSearchParams({
      page: pageable.page.toString(),
      size: pageable.size.toString(),
      ...(pageable.sort && { sort: pageable.sort }),
    });
    return apiClient.get<Page<Referral>>(`/api/admin/referrals?${params.toString()}`);
  },
};