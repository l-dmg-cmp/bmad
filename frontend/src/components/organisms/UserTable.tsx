import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '../../api/services/adminService';
import { useSessionStore } from '../../store/useSessionStore';
import { User } from '../../types/user';
import UserStatsModal from './UserStatsModal';

interface UserTableProps {
  users: User[];
  refetch: () => void;
}

const UserTable: React.FC<UserTableProps> = ({ users, refetch }) => {
  const [isStatsModalOpen, setStatsModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const setToken = useSessionStore((state) => state.setToken);
  const queryClient = useQueryClient();

  const impersonateMutation = useMutation({
    mutationFn: adminService.impersonateUser,
    onSuccess: (data) => {
      const originalToken = useSessionStore.getState().token;
      if (originalToken) {
        localStorage.setItem('originalAdminToken', originalToken);
      }
      setToken(data.data.token);
      window.location.reload();
    },
    onError: (error) => {
      console.error('Failed to impersonate user:', error);
      // You might want to show a notification to the user
    },
  });

  const invisiblizeDeveloperMutation = useMutation({
    mutationFn: adminService.invisiblizeDeveloperProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      refetch();
    },
    onError: (error) => {
      console.error('Failed to invisiblize developer profile:', error);
    },
  });

  const handleViewStats = (id: number) => {
    setSelectedUserId(id);
    setStatsModalOpen(true);
  };

  return (
    <div className="container mx-auto mt-8">
      <h2 className="text-2xl font-semibold mb-4">User Management</h2>
      <table className="min-w-full bg-white">
        <thead>
          <tr>
            <th className="py-2 px-4 border-b">ID</th>
            <th className="py-2 px-4 border-b">Username</th>
            <th className="py-2 px-4 border-b">Email</th>
            <th className="py-2 px-4 border-b">Roles</th>
            <th className="py-2 px-4 border-b">Created At</th>
            <th className="py-2 px-4 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="py-2 px-4 border-b">{user.id}</td>
              <td className="py-2 px-4 border-b">{user.username}</td>
              <td className="py-2 px-4 border-b">{user.email}</td>
              <td className="py-2 px-4 border-b">{user.roles.join(', ')}</td>
              <td className="py-2 px-4 border-b">{new Date(user.createdAt).toLocaleDateString()}</td>
              <td className="py-2 px-4 border-b">
                <button
                  onClick={() => impersonateMutation.mutate(Number(user.id))}
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                  disabled={impersonateMutation.isLoading}
                >
                  Impersonate
                </button>
                {user.roles.includes('DEVELOPER') && (
                  <button
                    onClick={() => invisiblizeDeveloperMutation.mutate(Number(user.id))}
                    className="ml-2 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                    disabled={invisiblizeDeveloperMutation.isLoading}
                  >
                    {user.invisible ? 'Make Visible' : 'Make Invisible'}
                  </button>
                )}
               <button
                 onClick={() => handleViewStats(Number(user.id))}
                 className="ml-2 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
               >
                 View Stats
               </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isStatsModalOpen && selectedUserId && (
        <UserStatsModal
          userId={selectedUserId}
          onClose={() => setStatsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default UserTable;