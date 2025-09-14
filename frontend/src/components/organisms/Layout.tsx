import React from 'react';
import { Header, Footer } from '.';
import usePushNotifications from '@/hooks/usePushNotifications';
import { useSessionStore } from '@/store/useSessionStore';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user } = useSessionStore();
  usePushNotifications();

  return (
    <div className="flex flex-col min-h-screen">
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;