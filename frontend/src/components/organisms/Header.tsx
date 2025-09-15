import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bars3Icon,
  XMarkIcon,
  BellIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';
import { Avatar, Button } from '../atoms';
import { useSessionStore } from '../../store/useSessionStore';

export interface HeaderProps {
  notificationCount?: number;
  messageCount?: number;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  notificationCount = 0,
  messageCount = 0,
  className,
}) => {
  const { user, logout, isAdmin, profileId } = useSessionStore();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const navigationItems = React.useMemo(() => {
    const baseNavigation = [
      { label: 'About', path: '/about' },
      { label: 'Pricing', path: '/pricing' },
    ];

    if (!user || !user.role) {
      return [
        { label: 'Developers', path: '/developers' },
        { label: 'Businesses', path: '/businesses' },
        ...baseNavigation,
      ];
    }

    const isDeveloper = user.role.includes('developer');
    const isBusiness = user.role.includes('business');

    if (isDeveloper) {
      return [
        { label: 'Find Businesses', path: '/businesses' },
        ...baseNavigation,
      ];
    }

    if (isBusiness) {
      return [
        { label: 'Find Developers', path: '/developers' },
        ...baseNavigation,
      ];
    }

    return [
      { label: 'Developers', path: '/developers' },
      { label: 'Businesses', path: '/businesses' },
      ...baseNavigation,
    ];
  }, [user]);

  const userMenuItems = React.useMemo(() => {
    if (!user || !user.role) {
      return [];
    }

    const profilePath = user.role === 'developer'
      ? `/developers/${profileId}`
      : `/businesses/${profileId}`;
    
    const editProfilePath = user.role === 'developer'
      ? `/developers/${profileId}/edit`
      : `/businesses/${profileId}/edit`;

    const items = [];
    if (profileId) {
      items.push({ label: 'View Profile', path: profilePath });
      items.push({ label: 'Edit Profile', path: editProfilePath });
    }
    items.push({ label: 'Settings', path: '/settings/notifications' });

    if (isAdmin) {
      items.push({ label: 'Admin Dashboard', path: '/admin' });
    }

    return items;
  }, [user, isAdmin]);


  return (
    <header className={`bg-white shadow-sm border-b border-navy-lightest ${className || ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavigation('/')}
              className="text-2xl font-bold text-navy hover:text-salmon transition-colors"
            >
              RailsDevs
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-navy-mid hover:text-navy transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {/* Notifications */}
                <button
                  onClick={() => handleNavigation('/notifications')}
                  className="relative p-2 text-navy-mid hover:text-navy transition-colors"
                  aria-label={`Notifications${notificationCount > 0 ? ` (${notificationCount})` : ''}`}
                >
                  <BellIcon className="h-6 w-6" />
                  {notificationCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-salmon text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {notificationCount > 9 ? '9+' : notificationCount}
                    </span>
                  )}
                </button>

                {/* Messages */}
                <button
                  onClick={() => handleNavigation('/conversations')}
                  className="relative p-2 text-navy-mid hover:text-navy transition-colors"
                  aria-label={`Messages${messageCount > 0 ? ` (${messageCount})` : ''}`}
                >
                  <ChatBubbleLeftRightIcon className="h-6 w-6" />
                  {messageCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-salmon text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {messageCount > 9 ? '9+' : messageCount}
                    </span>
                  )}
                </button>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={toggleUserMenu}
                    className="flex items-center space-x-2 p-1 rounded-full hover:bg-navy-lightest transition-colors"
                    aria-expanded={isUserMenuOpen}
                    aria-haspopup="true"
                  >
                    <Avatar
                      src={user.avatarUrl || ''}
                      alt={user.name || ''}
                      size="sm"
                    />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-navy-lightest z-50">
                      <div className="py-2">
                        <div className="px-4 py-2 border-b border-navy-lightest">
                          <p className="text-sm font-medium text-navy">{user.name}</p>
                          <p className="text-xs text-navy-mid">{user.email}</p>
                        </div>
                        
                        {userMenuItems.map((item) => (
                          <button
                            key={item.path}
                            onClick={() => {
                              handleNavigation(item.path);
                              setIsUserMenuOpen(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-navy-mid hover:bg-navy-lightest hover:text-navy transition-colors"
                          >
                            {item.label}
                          </button>
                        ))}
                        
                        <div className="border-t border-navy-lightest mt-2 pt-2">
                          <button
                            onClick={() => {
                              handleLogout();
                              setIsUserMenuOpen(false);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm text-navy-mid hover:bg-navy-lightest hover:text-navy transition-colors"
                          >
                            Sign Out
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {/* Auth Buttons */}
                <div className="hidden md:flex items-center space-x-3">
                  <Button
                    variant="tertiary"
                    size="sm"
                    onClick={() => navigate('/login')}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate('/register')}
                  >
                    Sign Up
                  </Button>
                </div>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 text-navy-mid hover:text-navy transition-colors"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navigationItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-navy-mid hover:text-navy transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Auth Buttons */}
          {!user && (
            <div className="px-2 pt-2 pb-3 space-y-2 border-t border-navy-lightest">
              <Button
                variant="tertiary"
                size="sm"
                onClick={() => {
                  navigate('/login');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full"
              >
                Sign In
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  navigate('/register');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full"
              >
                Sign Up
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;