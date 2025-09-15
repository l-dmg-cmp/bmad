import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSessionStore } from '../../store/useSessionStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  role?: 'admin' | 'developer' | 'business';
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, role }) => {
  const { token, user } = useSessionStore();

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (role && user?.role !== role) {
    return <Navigate to="/" />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;