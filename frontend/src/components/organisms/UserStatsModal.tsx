import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '../../api/services/adminService';

interface UserStatsModalProps {
  userId: number;
  onClose: () => void;
}

const UserStatsModal: React.FC<UserStatsModalProps> = ({ userId, onClose }) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['userStats', userId],
    queryFn: () => adminService.getUserStatistics(userId),
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">User Statistics</h2>
        {isLoading && <p>Loading...</p>}
        {isError && <p>Error: {(error as Error).message}</p>}
        {data && (
          <div>
            <p><strong>ID:</strong> {data.data.id}</p>
            <p><strong>Name:</strong> {data.data.name}</p>
            <p><strong>Email:</strong> {data.data.email}</p>
            <p><strong>Conversations:</strong> {data.data.conversationsCount}</p>
            <p><strong>Referrals:</strong> {data.data.referralsCount}</p>
          </div>
        )}
        <button
          onClick={onClose}
          className="mt-4 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default UserStatsModal;