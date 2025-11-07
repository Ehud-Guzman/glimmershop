import React, { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import LoadingSpinner from '../components/common/LoadingSpinner'

// Lazy load pages for code splitting
const Home = lazy(() => import('../pages/Home'))
const Products = lazy(() => import('../pages/Products'))
const ProductDetails = lazy(() => import('../pages/ProductDetails'))
const Cart = lazy(() => import('../pages/Cart'))
const Checkout = lazy(() => import('../pages/Checkout'))
const Orders = lazy(() => import('../pages/Orders'))
const Login = lazy(() => import('../pages/Login'))
const Register = lazy(() => import('../pages/Register'))

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
}

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.4
}

const AppRoutes = () => {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes>
            <Route
              path="/"
              element={
                <Suspense fallback={<LoadingSpinner size="large" className="min-h-screen" />}>
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Home />
                  </motion.div>
                </Suspense>
              }
            />
            
            <Route
              path="/products"
              element={
                <Suspense fallback={<LoadingSpinner size="large" className="min-h-screen" />}>
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Products />
                  </motion.div>
                </Suspense>
              }
            />
            
            <Route
              path="/products/:id"
              element={
                <Suspense fallback={<LoadingSpinner size="large" className="min-h-screen" />}>
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <ProductDetails />
                  </motion.div>
                </Suspense>
              }
            />
            
            <Route
              path="/cart"
              element={
                <Suspense fallback={<LoadingSpinner size="large" className="min-h-screen" />}>
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Cart />
                  </motion.div>
                </Suspense>
              }
            />
            
            <Route
              path="/checkout"
              element={
                <Suspense fallback={<LoadingSpinner size="large" className="min-h-screen" />}>
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Checkout />
                  </motion.div>
                </Suspense>
              }
            />
            
            <Route
              path="/orders"
              element={
                <Suspense fallback={<LoadingSpinner size="large" className="min-h-screen" />}>
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Orders />
                  </motion.div>
                </Suspense>
              }
            />
            
            <Route
              path="/login"
              element={
                <Suspense fallback={<LoadingSpinner size="large" className="min-h-screen" />}>
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Login />
                  </motion.div>
                </Suspense>
              }
            />
            
            <Route
              path="/register"
              element={
                <Suspense fallback={<LoadingSpinner size="large" className="min-h-screen" />}>
                  <motion.div
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Register />
                  </motion.div>
                </Suspense>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
      
      <Footer />
    </div>
  )
}

export default AppRoutes