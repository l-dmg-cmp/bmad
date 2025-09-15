import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '../api/services/adminService';
import { Pageable } from '../types';

export const useAdmin = () => {
  const [usersPageable, setUsersPageable] = useState<Pageable>({ page: 0, size: 10 });
  const [conversationsPageable, setConversationsPageable] = useState<Pageable>({ page: 0, size: 10 });
  const [referralsPageable, setReferralsPageable] = useState<Pageable>({ page: 0, size: 10 });

  const useStats = () => useQuery({
    queryKey: ['adminStats'],
    queryFn: adminService.getSystemStats,
  });

  const useUsers = () => useQuery({
    queryKey: ['adminUsers', usersPageable],
    queryFn: () => adminService.getAllUsers(usersPageable),
  });

  const useConversations = () => useQuery({
    queryKey: ['adminConversations', conversationsPageable],
    queryFn: () => adminService.getAllConversations(conversationsPageable),
  });

  const useReferrals = () => useQuery({
    queryKey: ['adminReferrals', referralsPageable],
    queryFn: () => adminService.getAllReferrals(referralsPageable),
  });

  return {
    usersPageable,
    setUsersPageable,
    conversationsPageable,
    setConversationsPageable,
    referralsPageable,
    setReferralsPageable,
    useStats,
    useUsers,
    useConversations,
    useReferrals,
  };
};