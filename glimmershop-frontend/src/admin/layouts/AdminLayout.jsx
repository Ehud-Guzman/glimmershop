// admin/layouts/AdminLayout.jsx
import React, { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import {
  Users,
  Package,
  ShoppingCart,
  BarChart3,
  Activity,
  Settings,
  LogOut,
  Menu,
  X,
  Home,
  Shield,
} from "lucide-react";

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const adminTabs = [
    { name: "Dashboard", icon: <BarChart3 className="w-5 h-5" />, path: "" },
    { name: "Users", icon: <Users className="w-5 h-5" />, path: "users" },
    { name: "Products", icon: <Package className="w-5 h-5" />, path: "products" },
    { name: "Orders", icon: <ShoppingCart className="w-5 h-5" />, path: "orders" },
    { name: "Analytics", icon: <Activity className="w-5 h-5" />, path: "analytics" },
    { name: "Logs", icon: <Shield className="w-5 h-5" />, path: "logs" },
  ];

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const isActive = (path) => {
    if (path === "") return location.pathname === "/admin";
    return location.pathname === `/admin/${path}`;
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

      {/* Sidebar */}
      <div className="hidden lg:flex lg:static inset-y-0 left-0 z-40 bg-white dark:bg-neutral-800 w-64 p-6 flex-col border-r border-neutral-200 dark:border-neutral-700">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/admin" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-primary-600">Admin Panel</span>
          </Link>
        </div>

        {/* User Info */}
        <div className="flex items-center space-x-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl mb-6">
          <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0)?.toUpperCase() || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-neutral-900 dark:text-white truncate text-sm">
              {user?.name || 'Admin'}
            </h3>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 truncate">
              {user?.role || 'Administrator'}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {adminTabs.map((tab) => (
            <Link
              key={tab.path}
              to={`/admin/${tab.path}`}
              className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 group ${
                isActive(tab.path)
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              <div className={`${isActive(tab.path) ? 'text-white' : 'text-neutral-400 group-hover:text-primary-500'}`}>
                {tab.icon}
              </div>
              <span className="font-medium text-sm">{tab.name}</span>
            </Link>
          ))}
        </nav>

        {/* Footer Actions */}
        <div className="space-y-2 mt-6">
          <Link
            to="/"
            className="flex items-center space-x-3 p-3 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white transition-all"
          >
            <Home className="w-5 h-5" />
            <span className="font-medium text-sm">Back to Shop</span>
          </Link>
          
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all w-full"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium text-sm">Sign Out</span>
          </button>
        </div>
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
              className="fixed lg:hidden inset-y-0 left-0 z-40 bg-white dark:bg-neutral-800 w-64 p-6 flex flex-col border-r border-neutral-200 dark:border-neutral-700"
            >
              {/* Mobile Header */}
              <div className="flex items-center justify-between mb-8">
                <Link to="/admin" className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-primary-600">Admin Panel</span>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Navigation */}
              <nav className="flex-1 space-y-2">
                {adminTabs.map((tab) => (
                  <Link
                    key={tab.path}
                    to={`/admin/${tab.path}`}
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
                    <span className="font-medium text-sm">{tab.name}</span>
                  </Link>
                ))}
              </nav>

              {/* Mobile Footer */}
              <div className="space-y-2 mt-6">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center space-x-3 p-3 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 hover:text-neutral-900 dark:hover:text-white transition-all"
                >
                  <Home className="w-5 h-5" />
                  <span className="font-medium text-sm">Back to Shop</span>
                </Link>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-3 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all w-full"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium text-sm">Sign Out</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 min-h-screen p-4 lg:p-6 bg-neutral-50 dark:bg-neutral-900 lg:ml-0 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;