import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useSessionStore } from '../../store/useSessionStore';

const SettingsLayout: React.FC = () => {
  const { user, profileId } = useSessionStore();

  const editProfilePath = user?.role === 'developer'
    ? `/developers/${profileId}/edit`
    : `/businesses/${profileId}/edit`;

  return (
    <div>
      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default SettingsLayout;