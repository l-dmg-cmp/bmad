import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import HomePage from '@/pages/HomePage';
import { Layout, ImpersonationBanner, SettingsLayout } from '@/components/organisms';
import DeveloperSearchPage from '@/pages/DeveloperSearchPage';
import DeveloperProfilePage from '@/pages/DeveloperProfilePage';
import DeveloperProfileEditPage from '@/pages/DeveloperProfileEditPage';
import CreateDeveloperProfilePage from '@/pages/CreateDeveloperProfilePage';
import BusinessProfilePage from '@/pages/BusinessProfilePage';
import BusinessProfileEditPage from '@/pages/BusinessProfileEditPage';
import CreateBusinessProfilePage from '@/pages/CreateBusinessProfilePage';
import BusinessesPage from '@/pages/BusinessesPage';
import ConversationsPage from '@/pages/ConversationsPage';
import ConversationPage from '@/pages/ConversationPage';
import NotificationsPage from '@/pages/NotificationsPage';
import PricingPage from '@/pages/PricingPage';
import AdminDashboardPage from '@/pages/AdminDashboardPage';
import NotificationSettingsPage from '@/pages/NotificationSettingsPage';
import ProtectedRoute from '@/components/organisms/ProtectedRoute';


// Placeholder pages
const NotFoundPage = () => <div className="p-8">404 - Page Not Found</div>;

const AppRouter: React.FC = () => {
  return (
    <Router>
      <Layout>
        <ImpersonationBanner />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/developers" element={<DeveloperSearchPage />} />
          <Route path="/developers/:id" element={<DeveloperProfilePage />} />
          <Route path="/developers/new" element={<ProtectedRoute role="developer"><CreateDeveloperProfilePage /></ProtectedRoute>} />
          <Route path="/developers/:id/edit" element={<ProtectedRoute role="developer"><DeveloperProfileEditPage /></ProtectedRoute>} />
          <Route path="/businesses" element={<BusinessesPage />} />
          <Route path="/businesses/:id" element={<BusinessProfilePage />} />
          <Route path="/businesses/new" element={<ProtectedRoute role="business"><CreateBusinessProfilePage /></ProtectedRoute>} />
          <Route path="/businesses/:id/edit" element={<ProtectedRoute role="business"><BusinessProfileEditPage /></ProtectedRoute>} />
          <Route path="/conversations" element={<ProtectedRoute><ConversationsPage /></ProtectedRoute>} />
          <Route path="/conversations/:id" element={<ProtectedRoute><ConversationPage /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><SettingsLayout /></ProtectedRoute>}>
            <Route path="notifications" element={<NotificationSettingsPage />} />
          </Route>
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboardPage /></ProtectedRoute>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default AppRouter;