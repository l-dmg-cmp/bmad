import React, { useState } from 'react';
import { useAdmin } from '../hooks/useAdmin';
import UserTable from '../components/organisms/UserTable';
import SpecialtyManager from '../components/organisms/SpecialtyManager';
import PaginationControls from '../components/molecules/PaginationControls';
import ConversationTable from '../components/organisms/ConversationTable';
import ReferralTable from '../components/organisms/ReferralTable';

const AdminDashboardPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const {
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
  } = useAdmin();

  const { data: stats, isLoading: isLoadingStats, error: errorStats } = useStats();
  const { data: usersPage, isLoading: isLoadingUsers, error: errorUsers, refetch: refetchUsers } = useUsers();
  const { data: conversationsPage, isLoading: isLoadingConversations, error: errorConversations } = useConversations();
  const { data: referralsPage, isLoading: isLoadingReferrals, error: errorReferrals } = useReferrals();

  if (isLoadingStats || isLoadingUsers || isLoadingConversations || isLoadingReferrals) {
    return <div className="p-8">Loading admin dashboard...</div>;
  }

  if (errorStats || errorUsers || errorConversations || errorReferrals) {
    return <div className="p-8 text-red-500">Error loading admin data.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-navy mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Users</h2>
          <p className="text-3xl font-bold">{stats?.data.totalUsers ?? 'N/A'}</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Developers</h2>
          <p className="text-3xl font-bold">{stats?.data.totalDevelopers ?? 'N/A'}</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Businesses</h2>
          <p className="text-3xl font-bold">{stats?.data.totalBusinesses ?? 'N/A'}</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold">Revenue</h2>
          <p className="text-3xl font-bold">${stats?.data.revenue?.toLocaleString() ?? 'N/A'}</p>
        </div>
      </div>
      <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-navy">User Management</h2>
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border rounded px-4 py-2"
          />
        </div>
        {usersPage && <UserTable users={usersPage.data.content} refetch={refetchUsers} />}
        {usersPage && (
          <PaginationControls
            currentPage={usersPageable.page}
            totalPages={usersPage.data.totalPages}
            onPageChange={(page) => setUsersPageable({ ...usersPageable, page })}
          />
        )}
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-navy mb-4">Conversations</h2>
        {conversationsPage && <ConversationTable conversations={conversationsPage.data.content} />}
        {conversationsPage && (
          <PaginationControls
            currentPage={conversationsPageable.page}
            totalPages={conversationsPage.data.totalPages}
            onPageChange={(page) => setConversationsPageable({ ...conversationsPageable, page })}
          />
        )}
      </div>
      <div className="mt-8">
        <SpecialtyManager />
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-navy mb-4">Referrals</h2>
        {referralsPage && <ReferralTable referrals={referralsPage.data.content} />}
        {referralsPage && (
          <PaginationControls
            currentPage={referralsPageable.page}
            totalPages={referralsPage.data.totalPages}
            onPageChange={(page) => setReferralsPageable({ ...referralsPageable, page })}
          />
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;