import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  Activity, 
  Bot, 
  Fuel, 
  Network, 
  Settings, 
  Menu, 
  X,
  Zap,
  Bell,
  ChevronDown,
  User,
  LogOut,
  HelpCircle,
  Moon,
  Sun
} from 'lucide-react';
import { NotificationBanner } from './NotificationBanner';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'High Gas Prices Detected',
      message: 'Current gas prices are 40% above average. Consider delaying non-urgent transactions.',
      type: 'warning' as const,
      time: '10 minutes ago',
      read: false
    },
    {
      id: '2',
      title: 'Agent Performance Update',
      message: 'Trading Bot Alpha has achieved 99.5% uptime this week.',
      type: 'info' as const,
      time: '1 hour ago',
      read: true
    },
    {
      id: '3',
      title: 'New DePIN Service Available',
      message: 'Arweave integration is now available for your agents.',
      type: 'info' as const,
      time: '2 days ago',
      read: true
    }
  ]);
  
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Activity },
    { name: 'Agents', href: '/agents', icon: Bot },
    { name: 'Gas Optimization', href: '/gas-optimization', icon: Fuel },
    { name: 'DePIN Integration', href: '/depin', icon: Network },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      if (!target.closest('#user-menu') && !target.closest('#user-menu-button')) {
        setUserMenuOpen(false);
      }
      
      if (!target.closest('#notifications-menu') && !target.closest('#notifications-button')) {
        setNotificationsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // In a real app, this would update the theme in localStorage and apply it to the document
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const dismissNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getPageTitle = () => {
    const currentRoute = navigation.find(item => item.href === location.pathname);
    return currentRoute ? currentRoute.name : 'Dashboard';
  };

  return (
    <div className="h-screen flex bg-bg">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 flex z-40 md:hidden ${sidebarOpen ? '' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-surface">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              type="button"
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
            <div className="flex-shrink-0 flex items-center px-4">
              <Zap className="h-8 w-8 text-accent" />
              <span className="ml-2 text-heading text-white">ChaosChain Oracle</span>
            </div>
            <nav className="mt-5 px-2 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`group flex items-center px-2 py-2 text-base font-medium rounded-md transition-colors duration-150 ${
                      isActive
                        ? 'bg-accent text-white'
                        : 'text-text-secondary hover:bg-primary hover:text-white'
                    }`}
                    onClick={() => setSidebarOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="mr-4 h-6 w-6" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
          <div className="flex-shrink-0 flex border-t border-gray-700 p-4">
            <button
              onClick={toggleDarkMode}
              className="flex-shrink-0 group block text-text-secondary hover:text-text-primary"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col h-0 flex-1 bg-surface">
            <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
              <div className="flex items-center flex-shrink-0 px-4">
                <Zap className="h-8 w-8 text-accent" />
                <span className="ml-2 text-heading text-white">ChaosChain Oracle</span>
              </div>
              <nav className="mt-5 flex-1 px-2 space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                        isActive
                          ? 'bg-accent text-white'
                          : 'text-text-secondary hover:bg-primary hover:text-white'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <Icon className="mr-3 h-6 w-6" />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex-shrink-0 flex border-t border-gray-700 p-4">
              <button
                onClick={toggleDarkMode}
                className="flex-shrink-0 group block text-text-secondary hover:text-text-primary"
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        <header className="bg-surface border-b border-gray-700">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center">
              <div className="md:hidden">
                <button
                  type="button"
                  className="p-2 rounded-md text-text-secondary hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Open sidebar"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </div>
              <h1 className="text-xl font-semibold text-text-primary ml-2 md:ml-0">{getPageTitle()}</h1>
            </div>
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  id="notifications-button"
                  className="p-1 rounded-full text-text-secondary hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  aria-label="View notifications"
                >
                  <Bell className="h-6 w-6" />
                  {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-surface"></span>
                  )}
                </button>
                
                {notificationsOpen && (
                  <div
                    id="notifications-menu"
                    className="origin-top-right absolute right-0 mt-2 w-80 rounded-md shadow-lg bg-surface ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="notifications-button"
                  >
                    <div className="py-1" role="none">
                      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700">
                        <h3 className="text-sm font-medium text-text-primary">Notifications</h3>
                        {unreadCount > 0 && (
                          <button
                            onClick={markAllAsRead}
                            className="text-xs text-accent hover:text-accent/80"
                          >
                            Mark all as read
                          </button>
                        )}
                      </div>
                      <div className="max-h-60 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="px-4 py-3 text-sm text-text-secondary">
                            No notifications
                          </div>
                        ) : (
                          notifications.map((notification) => (
                            <div 
                              key={notification.id} 
                              className={`px-4 py-3 hover:bg-gray-700 ${notification.read ? '' : 'bg-gray-800'}`}
                            >
                              <div className="flex justify-between">
                                <p className="text-sm font-medium text-text-primary">{notification.title}</p>
                                <button
                                  onClick={() => dismissNotification(notification.id)}
                                  className="text-text-secondary hover:text-text-primary"
                                  aria-label="Dismiss notification"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                              <p className="text-xs text-text-secondary mt-1">{notification.message}</p>
                              <p className="text-xs text-text-secondary mt-1">{notification.time}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* User menu */}
              <div className="relative">
                <button
                  id="user-menu-button"
                  className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  aria-expanded={userMenuOpen}
                  aria-haspopup="true"
                >
                  <span className="sr-only">Open user menu</span>
                  <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-white">
                    <User className="h-5 w-5" />
                  </div>
                  <ChevronDown className="ml-1 h-4 w-4 text-text-secondary" />
                </button>
                
                {userMenuOpen && (
                  <div
                    id="user-menu"
                    className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-surface ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="user-menu-button"
                  >
                    <div className="py-1" role="none">
                      <a
                        href="#"
                        className="flex items-center px-4 py-2 text-sm text-text-primary hover:bg-gray-700"
                        role="menuitem"
                      >
                        <User className="mr-3 h-4 w-4" />
                        Your Profile
                      </a>
                      <a
                        href="#"
                        className="flex items-center px-4 py-2 text-sm text-text-primary hover:bg-gray-700"
                        role="menuitem"
                      >
                        <Settings className="mr-3 h-4 w-4" />
                        Settings
                      </a>
                      <a
                        href="#"
                        className="flex items-center px-4 py-2 text-sm text-text-primary hover:bg-gray-700"
                        role="menuitem"
                      >
                        <HelpCircle className="mr-3 h-4 w-4" />
                        Help & Support
                      </a>
                      <a
                        href="#"
                        className="flex items-center px-4 py-2 text-sm text-text-primary hover:bg-gray-700"
                        role="menuitem"
                      >
                        <LogOut className="mr-3 h-4 w-4" />
                        Sign out
                      </a>
                    </div>
                  </div>
                )}
              </div>
              
              <ConnectButton />
            </div>
          </div>
        </header>
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
