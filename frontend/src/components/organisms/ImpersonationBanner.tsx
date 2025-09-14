import React from 'react';
import { useSessionStore } from '../../store/useSessionStore';

const ImpersonationBanner: React.FC = () => {
  const { setToken } = useSessionStore();
  const originalToken = localStorage.getItem('originalAdminToken');

  if (!originalToken) {
    return null;
  }

  const stopImpersonating = () => {
    setToken(originalToken);
    localStorage.removeItem('originalAdminToken');
    window.location.reload();
  };

  return (
    <div className="bg-yellow-500 text-white text-center p-2">
      You are currently impersonating a user.
      <button
        onClick={stopImpersonating}
        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded ml-4"
      >
        Stop Impersonating
      </button>
    </div>
  );
};

export default ImpersonationBanner;