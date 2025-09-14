import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/organisms';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DeveloperProfilePage from './pages/DeveloperProfilePage';
import DeveloperProfileEditPage from './pages/DeveloperProfileEditPage';
import BusinessProfilePage from './pages/BusinessProfilePage';
import BusinessProfileEditPage from './pages/BusinessProfileEditPage';
import DeveloperSearchPage from './pages/DeveloperSearchPage';
import ConversationsPage from './pages/ConversationsPage';
import PricingPage from './pages/PricingPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import NotificationsPage from './pages/NotificationsPage';

// Placeholder pages
const HomePage = () => <div className="p-8">Home Page</div>;
const BusinessesPage = () => <div className="p-8">Businesses Page</div>;
const AboutPage = () => <div className="p-8">About Page</div>;
const NotFoundPage = () => <div className="p-8">404 - Page Not Found</div>;

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/developers" element={<DeveloperSearchPage />} />
          <Route path="/developers/:id" element={<DeveloperProfilePage />} />
          <Route path="/developers/:id/edit" element={<DeveloperProfileEditPage />} />
          <Route path="/businesses" element={<BusinessesPage />} />
          <Route path="/businesses/:id" element={<BusinessProfilePage />} />
          <Route path="/businesses/:id/edit" element={<BusinessProfileEditPage />} />
          <Route path="/conversations" element={<ConversationsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;