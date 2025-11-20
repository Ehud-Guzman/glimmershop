import React, { lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import RouteWrapper from '../components/RouteWrapper'; // default export for animation + suspense
import { PrivateRoute, AdminRoute, PublicRoute } from '../components/RouteWrappers';
import Categories from '../pages/Categories';

// Lazy-loaded pages
const lazyWithRetry = (importFn) =>
  lazy(async () => {
    try {
      return await importFn();
    } catch {
      await new Promise((res) => setTimeout(res, 1000));
      return await importFn();
    }
  });

const Home = lazyWithRetry(() => import('../pages/Home'));
const Products = lazyWithRetry(() => import('../pages/Products'));
const ProductDetails = lazyWithRetry(() => import('../pages/ProductDetails'));
const About = lazyWithRetry(() => import('../pages/About'));
const Login = lazyWithRetry(() => import('../pages/Login'));
const Register = lazyWithRetry(() => import('../pages/Register'));
const Cart = lazyWithRetry(() => import('../pages/Cart'));
const Checkout = lazyWithRetry(() => import('../pages/Checkout'));
const Orders = lazyWithRetry(() => import('../pages/Orders'));
const Profile = lazyWithRetry(() => import('../pages/Profile'));
const Contact = lazyWithRetry(() => import('../pages/Contact'));

// Dashboard
const DashboardLayout = lazyWithRetry(() => import('../components/dashboard/DashboardLayout'));
const DashboardOverview = lazyWithRetry(() => import('../components/dashboard/Overview'));
const Wishlist = lazyWithRetry(() => import('../components/dashboard/Wishlist'));
const Payments = lazyWithRetry(() => import('../components/dashboard/Payments'));
const Security = lazyWithRetry(() => import('../components/dashboard/Security'));
const Notifications = lazyWithRetry(() => import('../components/dashboard/Notifications'));
const Settings = lazyWithRetry(() => import('../components/dashboard/Settings'));

// Admin
const AdminLayout = lazyWithRetry(() => import('../admin/layouts/AdminLayout'));
const AdminDashboard = lazyWithRetry(() => import('../admin/pages/Dashboard'));
const AdminUsers = lazyWithRetry(() => import('../admin/pages/Users'));
const AdminProducts = lazyWithRetry(() => import('../admin/pages/Products'));
const AdminOrders = lazyWithRetry(() => import('../admin/pages/Orders'));
const AdminAnalytics = lazyWithRetry(() => import('../admin/pages/Analytics'));
const AdminLogs = lazyWithRetry(() => import('../admin/pages/Logs'));

export default function AppRoutes() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-neutral-900">
      <Navbar />

      <main className="flex-1">
        <Routes location={location} key={location.pathname}>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<RouteWrapper><Home /></RouteWrapper>} />
          <Route path="/about" element={<RouteWrapper><About /></RouteWrapper>} />
          <Route path="/categories" element={<RouteWrapper><Categories /></RouteWrapper>} />
          <Route path="/contact" element={<RouteWrapper><Contact /></RouteWrapper>} />

          {/* PRODUCTS ARE PUBLIC */}
          <Route path="/products" element={<RouteWrapper><Products /></RouteWrapper>} />
          <Route path="/products/:id" element={<RouteWrapper><ProductDetails /></RouteWrapper>} />

          {/* AUTH ROUTES */}
          <Route path="/login" element={<PublicRoute><RouteWrapper><Login /></RouteWrapper></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><RouteWrapper><Register /></RouteWrapper></PublicRoute>} />

          {/* PROTECTED USER ROUTES */}
          <Route path="/cart" element={<PrivateRoute><RouteWrapper><Cart /></RouteWrapper></PrivateRoute>} />
          <Route path="/checkout" element={<PrivateRoute><RouteWrapper><Checkout /></RouteWrapper></PrivateRoute>} />
          <Route path="/orders" element={<PrivateRoute><RouteWrapper><Orders /></RouteWrapper></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><RouteWrapper><Profile /></RouteWrapper></PrivateRoute>} />

          {/* DASHBOARD */}
          <Route path="/dashboard" element={<PrivateRoute><RouteWrapper><DashboardLayout /></RouteWrapper></PrivateRoute>}>
            <Route index element={<RouteWrapper><DashboardOverview /></RouteWrapper>} />
            <Route path="profile" element={<RouteWrapper><Profile /></RouteWrapper>} />
            <Route path="cart" element={<RouteWrapper><Cart /></RouteWrapper>} />
            <Route path="orders" element={<RouteWrapper><Orders /></RouteWrapper>} />
            <Route path="wishlist" element={<RouteWrapper><Wishlist /></RouteWrapper>} />
            <Route path="payments" element={<RouteWrapper><Payments /></RouteWrapper>} />
            <Route path="security" element={<RouteWrapper><Security /></RouteWrapper>} />
            <Route path="notifications" element={<RouteWrapper><Notifications /></RouteWrapper>} />
            <Route path="settings" element={<RouteWrapper><Settings /></RouteWrapper>} />
          </Route>

          {/* ADMIN ROUTES */}
          <Route path="/admin" element={<AdminRoute><RouteWrapper><AdminLayout /></RouteWrapper></AdminRoute>}>
            <Route index element={<RouteWrapper><AdminDashboard /></RouteWrapper>} />
            <Route path="users" element={<RouteWrapper><AdminUsers /></RouteWrapper>} />
            <Route path="products" element={<RouteWrapper><AdminProducts /></RouteWrapper>} />
            <Route path="orders" element={<RouteWrapper><AdminOrders /></RouteWrapper>} />
            <Route path="analytics" element={<RouteWrapper><AdminAnalytics /></RouteWrapper>} />
            <Route path="logs" element={<RouteWrapper><AdminLogs /></RouteWrapper>} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<RouteWrapper><div className="text-center text-6xl font-bold">404 - Page not found</div></RouteWrapper>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
