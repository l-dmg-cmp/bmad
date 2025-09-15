import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const SettingsLayout: React.FC = () => {
  return (
    <div style={{ display: 'flex' }}>
      <nav style={{ width: '200px', borderRight: '1px solid #ccc' }}>
        <h2>Settings</h2>
        <ul>
          <li>
            <NavLink to="/settings/profile">Profile</NavLink>
          </li>
          <li>
            <NavLink to="/settings/notifications">Notifications</NavLink>
          </li>
          <li>
            <NavLink to="/settings/account">Account</NavLink>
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