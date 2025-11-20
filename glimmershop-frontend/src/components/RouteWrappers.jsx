// src/components/RouteWrappers.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './common/LoadingSpinner';

// Spinner wrapper
const LoadingWrapper = ({ children }) => (
  <div className="min-h-screen flex items-center justify-center">
    <LoadingSpinner size="large" />
  </div>
);

// 🔒 PrivateRoute: only for authenticated users
export const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingWrapper />;

  return isAuthenticated ? children : <Navigate to="/login" replace state={{ from: location }} />;
};

// 🔥 AdminRoute: only for authenticated admins
export const AdminRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingWrapper />;

  const isAdmin = isAuthenticated && user?.role === 'admin';
  return isAdmin ? children : <Navigate to="/" replace state={{ from: location }} />;
};

// 🔓 PublicRoute: only for unauthenticated users
export const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <LoadingWrapper />;

  return !isAuthenticated ? children : <Navigate to="/" replace />;
};
