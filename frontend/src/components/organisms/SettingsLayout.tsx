import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useSessionStore } from '../../store/useSessionStore';

const SettingsLayout: React.FC = () => {
  const { user, profileId } = useSessionStore();

  const editProfilePath = user?.role === 'developer'
    ? `/developers/${profileId}/edit`
    : `/businesses/${profileId}/edit`;

  return (
    <div style={{ display: 'flex' }}>
      <nav style={{ width: '200px', borderRight: '1px solid #ccc' }}>
        <h2>Settings</h2>
        <ul>
          {profileId && (
            <li>
              <NavLink to={editProfilePath}>Profile</NavLink>
            </li>
          )}
          <li>
            <NavLink to="/settings/notifications">Notifications</NavLink>
          </li>
        </ul>
      </nav>
      <main style={{ flex: 1, padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default SettingsLayout;