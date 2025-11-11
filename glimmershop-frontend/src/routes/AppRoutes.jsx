import React, { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import LoadingSpinner from '../components/common/LoadingSpinner'
import Categories from '../pages/Categories'
import { useAuth } from '../context/AuthContext'

// Lazy load pages with better error handling
const lazyWithRetry = (componentImport) =>
  lazy(async () => {
    try {
      return await componentImport()
    } catch (error) {
      // Retry once on failure
      await new Promise(resolve => setTimeout(resolve, 1000))
      return await componentImport()
    }
  })

// Public pages
const Home = lazyWithRetry(() => import('../pages/Home'))
const Products = lazyWithRetry(() => import('../pages/Products'))
const ProductDetails = lazyWithRetry(() => import('../pages/ProductDetails'))
const About = lazyWithRetry(() => import('../pages/About'))
const Login = lazyWithRetry(() => import('../pages/Login'))
const Register = lazyWithRetry(() => import('../pages/Register'))


// Protected pages
const Cart = lazyWithRetry(() => import('../pages/Cart'))
const Checkout = lazyWithRetry(() => import('../pages/Checkout'))
const Orders = lazyWithRetry(() => import('../pages/Orders'))

// Dashboard
const DashboardLayout = lazyWithRetry(() => import('../components/dashboard/DashboardLayout'))
const DashboardOverview = lazyWithRetry(() => import('../components/dashboard/Overview'))
const Profile = lazyWithRetry(() => import('../pages/Profile'))
const Wishlist = lazyWithRetry(() => import('../components/dashboard/Wishlist'))
const Payments = lazyWithRetry(() => import('../components/dashboard/Payments'))
const Security = lazyWithRetry(() => import('../components/dashboard/Security'))
const Notifications = lazyWithRetry(() => import('../components/dashboard/Notifications'))
const Settings = lazyWithRetry(() => import('../components/dashboard/Settings'))
const Contact = lazyWithRetry(() => import('../pages/Contact'))

// Page animation config
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
}

const pageTransition = {
  type: 'tween',
  ease: [0.25, 0.46, 0.45, 0.94],
  duration: 0.4
}

// 🔒 Protected route wrapper
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    )
  }
  
  return isAuthenticated ? children : <Navigate to="/login" replace state={{ from: location }} />
}

// 🔓 Public-only route wrapper (redirects to home if already authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    )
  }
  
  return !isAuthenticated ? children : <Navigate to="/" replace />
}

// 🎭 Animated route wrapper
const AnimatedRoute = ({ children }) => (
  <motion.div
    initial="initial"
    animate="in"
    exit="out"
    variants={pageVariants}
    transition={pageTransition}
    className="min-h-screen"
  >
    {children}
  </motion.div>
)

// 🌀 Loading fallback component
const RouteLoading = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <LoadingSpinner size="large" className="mb-4" />
      <p className="text-neutral-600 dark:text-neutral-400">Loading...</p>
    </div>
  </div>
)

const AppRoutes = () => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            {/* Public Routes */}
            <Route
              path="/"
              element={
                <Suspense fallback={<RouteLoading />}>
                  <AnimatedRoute>
                    <Home />
                  </AnimatedRoute>
                </Suspense>
              }
            />
            
            <Route
              path="/about"
              element={
                <Suspense fallback={<RouteLoading />}>
                  <AnimatedRoute>
                    <About />
                  </AnimatedRoute>
                </Suspense>
              }
            />
            
            <Route
              path="/categories"
              element={
                <AnimatedRoute>
                  <Categories />
                </AnimatedRoute>
              }
            />
            
            <Route
              path="/contact"
              element={
                <Suspense fallback={<RouteLoading />}>
                  <AnimatedRoute>
                    <Contact />
                  </AnimatedRoute>
                </Suspense>
              }
            />
            
            {/* Auth Routes - Only accessible when not logged in */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Suspense fallback={<RouteLoading />}>
                    <AnimatedRoute>
                      <Login />
                    </AnimatedRoute>
                  </Suspense>
                </PublicRoute>
              }
            />
            
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <Suspense fallback={<RouteLoading />}>
                    <AnimatedRoute>
                      <Register />
                    </AnimatedRoute>
                  </Suspense>
                </PublicRoute>
              }
            />

            {/* Protected Product Routes */}
            <Route
              path="/products"
              element={
                <PrivateRoute>
                  <Suspense fallback={<RouteLoading />}>
                    <AnimatedRoute>
                      <Products />
                    </AnimatedRoute>
                  </Suspense>
                </PrivateRoute>
              }
            />
            
            <Route
              path="/products/:id"
              element={
                <PrivateRoute>
                  <Suspense fallback={<RouteLoading />}>
                    <AnimatedRoute>
                      <ProductDetails />
                    </AnimatedRoute>
                  </Suspense>
                </PrivateRoute>
              }
            />

            {/* Protected Shopping Routes */}
            <Route
              path="/cart"
              element={
                <PrivateRoute>
                  <Suspense fallback={<RouteLoading />}>
                    <AnimatedRoute>
                      <Cart />
                    </AnimatedRoute>
                  </Suspense>
                </PrivateRoute>
              }
            />
            
            <Route
              path="/checkout"
              element={
                <PrivateRoute>
                  <Suspense fallback={<RouteLoading />}>
                    <AnimatedRoute>
                      <Checkout />
                    </AnimatedRoute>
                  </Suspense>
                </PrivateRoute>
              }
            />
            
            <Route
              path="/orders"
              element={
                <PrivateRoute>
                  <Suspense fallback={<RouteLoading />}>
                    <AnimatedRoute>
                      <Orders />
                    </AnimatedRoute>
                  </Suspense>
                </PrivateRoute>
              }
            />

            {/* ✅ ADDED: Standalone Profile Route */}
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Suspense fallback={<RouteLoading />}>
                    <AnimatedRoute>
                      <Profile />
                    </AnimatedRoute>
                  </Suspense>
                </PrivateRoute>
              }
            />

           {/* Dashboard Routes */}
<Route
  path="/dashboard"
  element={
    <PrivateRoute>
      <Suspense fallback={<RouteLoading />}>
        <DashboardLayout />
      </Suspense>
    </PrivateRoute>
  }
>
  <Route
    index
    element={
      <Suspense fallback={<RouteLoading />}>
        <DashboardOverview />
      </Suspense>
    }
  />
              <Route
                path="profile"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <Profile />
                  </Suspense>
                }
              />

              
              <Route
                path="cart"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <Cart />
                  </Suspense>
                }
              />
              <Route
                path="orders"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <Orders />
                  </Suspense>
                }
              />
              <Route
                path="wishlist"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <Wishlist />
                  </Suspense>
                }
              />
              <Route
                path="payments"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <Payments />
                  </Suspense>
                }
              />
              <Route
                path="security"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <Security />
                  </Suspense>
                }
              />
              <Route
                path="notifications"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <Notifications />
                  </Suspense>
                }
              />
              <Route
                path="settings"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <Settings />
                  </Suspense>
                }
              />
            </Route>

            {/* Error/404 Route */}
            <Route
              path="/404"
              element={
                <AnimatedRoute>
                  <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="text-6xl font-bold text-neutral-900 dark:text-white mb-4">404</h1>
                      <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8">
                        Page not found
                      </p>
                      <Navigate to="/" replace />
                    </div>
                  </div>
                </AnimatedRoute>
              }
            />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}

export default AppRoutes