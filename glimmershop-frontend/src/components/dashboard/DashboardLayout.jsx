// src/components/dashboard/DashboardLayout.jsx
import React, { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { 
  User, 
  ShoppingCart, 
  Package, 
  LogOut, 
  Settings,
  Bell,
  Menu,
  X,
  Home,
  Shield,
  CreditCard,
  Heart
} from "lucide-react";

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const tabs = [
    { 
      name: "Overview", 
      icon: <Home className="w-5 h-5" />, 
      path: "", 
      description: "Your account dashboard"
    },
    { 
      name: "Profile", 
      icon: <User className="w-5 h-5" />, 
      path: "profile", 
      description: "Manage your personal information"
    },
    { 
      name: "My Cart", 
      icon: <ShoppingCart className="w-5 h-5" />, 
      path: "cart", 
      description: "View and manage your cart items"
    },
    { 
      name: "Orders", 
      icon: <Package className="w-5 h-5" />, 
      path: "orders", 
      description: "Track your orders and history"
    },
    { 
      name: "Wishlist", 
      icon: <Heart className="w-5 h-5" />, 
      path: "wishlist", 
      description: "Your saved items"
    },
    { 
      name: "Payment Methods", 
      icon: <CreditCard className="w-5 h-5" />, 
      path: "payments", 
      description: "Manage your payment options"
    },
    { 
      name: "Security", 
      icon: <Shield className="w-5 h-5" />, 
      path: "security", 
      description: "Account security settings"
    },
    { 
      name: "Notifications", 
      icon: <Bell className="w-5 h-5" />, 
      path: "notifications", 
      description: "Manage your notification preferences"
    },
    { 
      name: "Settings", 
      icon: <Settings className="w-5 h-5" />, 
      path: "settings", 
      description: "Account and app settings"
    },
  ];

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "") {
      return location.pathname === "/dashboard";
    }
    return location.pathname === `/dashboard/${path}`;
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-neutral-200 dark:border-neutral-700"
      >
        <Menu className="w-6 h-6 text-neutral-600 dark:text-neutral-400" />
      </button>

      {/* Sidebar - FIXED: Removed problematic animation for desktop */}
      <div className="hidden lg:flex lg:static inset-y-0 left-0 z-40 bg-white dark:bg-neutral-800 w-80 p-6 flex-col border-r border-neutral-200 dark:border-neutral-700">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <span className="text-xl font-bold text-primary-500">GlimmerShop</span>
          </Link>
        </div>

        {/* User Info */}
        <div className="flex items-center space-x-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl mb-6">
          <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-neutral-900 dark:text-white truncate">
              {user?.name || 'User'}
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 truncate">
              {user?.email || 'user@example.com'}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {tabs.map((tab) => (
            <Link
              key={tab.path}
              to={`/dashboard/${tab.path}`}
              className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 group ${
                isActive(tab.path)
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              <div className={`${isActive(tab.path) ? 'text-white' : 'text-neutral-400 group-hover:text-primary-500'}`}>
                {tab.icon}
              </div>
              <div className="flex-1">
                <div className="font-medium">{tab.name}</div>
                <div className={`text-xs mt-1 ${
                  isActive(tab.path) 
                    ? 'text-primary-100' 
                    : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300'
                }`}>
                  {tab.description}
                </div>
              </div>
              {isActive(tab.path) && (
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all duration-200 mt-6"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="fixed lg:hidden inset-y-0 left-0 z-40 bg-white dark:bg-neutral-800 w-80 p-6 flex flex-col border-r border-neutral-200 dark:border-neutral-700"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <Link to="/" className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">G</span>
                  </div>
                  <span className="text-xl font-bold text-primary-500">GlimmerShop</span>
                </Link>
                
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User Info */}
              <div className="flex items-center space-x-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl mb-6">
                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-neutral-900 dark:text-white truncate">
                    {user?.name || 'User'}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 truncate">
                    {user?.email || 'user@example.com'}
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 space-y-2">
                {tabs.map((tab) => (
                  <Link
                    key={tab.path}
                    to={`/dashboard/${tab.path}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 group ${
                      isActive(tab.path)
                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  >
                    <div className={`${isActive(tab.path) ? 'text-white' : 'text-neutral-400 group-hover:text-primary-500'}`}>
                      {tab.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{tab.name}</div>
                      <div className={`text-xs mt-1 ${
                        isActive(tab.path) 
                          ? 'text-primary-100' 
                          : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300'
                      }`}>
                        {tab.description}
                      </div>
                    </div>
                    {isActive(tab.path) && (
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    )}
                  </Link>
                ))}
              </nav>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-3 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all duration-200 mt-6"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Sign Out</span>
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content - FIXED: Added proper margin for desktop */}
      <main className="flex-1 min-h-screen p-6 lg:p-8 bg-neutral-50 dark:bg-neutral-900 lg:ml-0">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;