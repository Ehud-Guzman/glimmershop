import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  ShoppingBag, 
  User, 
  Menu, 
  X,
  Moon,
  Sun
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { useTheme } from '../../context/ThemeContext'
import Button from '../common/Button'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const { getCartItemsCount } = useCart()
  const { isDark, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()
  
  const mobileMenuRef = useRef(null)
  const userMenuRef = useRef(null)

  const navigation = [
    { name: 'Home', href: '/', aria: 'Navigate to home page' },
    { name: 'Products', href: '/products', aria: 'Browse all products' },
    { name: 'Categories', href: '/categories', aria: 'View product categories' },
    { name: 'About', href: '/about', aria: 'Learn more about us' },
  ]

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsSearchOpen(false)
  }, [location])

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false)
        setIsSearchOpen(false)
        setIsUserMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  const isActive = (path) => location.pathname === path

  const handleLogout = useCallback(() => {
    logout()
    setIsUserMenuOpen(false)
    navigate('/')
  }, [logout, navigate])

  // Simple search implementation
  const SimpleSearchBar = () => (
    <div className="p-4 w-80">
      <div className="relative">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full px-4 py-2 bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-neutral-900 dark:text-white"
        />
        <Search className="absolute right-3 top-2.5 w-4 h-4 text-neutral-400" />
      </div>
      <div className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
        <p>Type to search for products</p>
      </div>
    </div>
  )

  return (
    <nav 
      className="bg-white shadow-soft sticky top-0 z-50 dark:bg-neutral-900 transition-colors duration-300"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-lg p-1 transition-all"
            aria-label="GlimmerShop - Home"
          >
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm select-none">G</span>
            </div>
            <span className="text-xl font-bold text-primary-500 dark:text-white transition-colors">
              GlimmerShop
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`nav-link px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive(item.href) 
                    ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20 font-semibold' 
                    : 'text-neutral-700 dark:text-neutral-300 hover:text-primary-500 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                }`}
                aria-current={isActive(item.href) ? 'page' : undefined}
                aria-label={item.aria}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2">
            {/* Search */}
            <div className="relative">
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-neutral-600 hover:text-primary-500 transition-all duration-200 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-label="Search products"
                aria-expanded={isSearchOpen}
              >
                <Search className="w-5 h-5" />
              </button>
              
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-neutral-800 rounded-lg shadow-xl border border-neutral-200 dark:border-neutral-700 z-50"
                  >
                    <SimpleSearchBar />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-neutral-600 hover:text-primary-500 transition-all duration-200 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-neutral-600 hover:text-primary-500 transition-all duration-200 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label={`Shopping cart with ${getCartItemsCount()} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {getCartItemsCount() > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium shadow-sm"
                >
                  {getCartItemsCount()}
                </motion.span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative" ref={userMenuRef}>
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  aria-label="User menu"
                  aria-expanded={isUserMenuOpen}
                >
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center dark:bg-primary-900 shadow-sm">
                    <User className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-neutral-700 dark:text-neutral-300 max-w-32 truncate">
                    {user.name}
                  </span>
                </button>
                
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-neutral-800 rounded-lg shadow-xl border border-neutral-200 dark:border-neutral-700 z-50"
                      role="menu"
                    >
                      <div className="p-2">
                        <div className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-700">
                          <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
                            {user.name}
                          </p>
                          <p className="text-sm text-neutral-500 dark:text-neutral-400 truncate">
                            {user.email}
                          </p>
                        </div>
                        
                        <Link
                          to="/profile"
                          className="block px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-700 rounded-md transition-colors focus:outline-none focus:bg-neutral-50 dark:focus:bg-neutral-700"
                          role="menuitem"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Profile
                        </Link>
                        <Link
                          to="/orders"
                          className="block px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-700 rounded-md transition-colors focus:outline-none focus:bg-neutral-50 dark:focus:bg-neutral-700"
                          role="menuitem"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          My Orders
                        </Link>
                        
                        <div className="my-1 border-t border-neutral-200 dark:border-neutral-700"></div>
                        
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-md transition-colors focus:outline-none focus:bg-red-50 dark:focus:bg-red-900/20"
                          role="menuitem"
                        >
                          Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="ghost" size="small">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="small">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-neutral-600 hover:text-primary-500 transition-all duration-200 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              ref={mobileMenuRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900"
              id="mobile-menu"
              role="menu"
            >
              <div className="py-4 space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 text-base font-medium transition-all duration-200 ${
                      isActive(item.href) 
                        ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20 border-r-2 border-primary-500' 
                        : 'text-neutral-700 dark:text-neutral-300 hover:text-primary-500 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                    }`}
                    role="menuitem"
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                ))}
                
                {!user && (
                  <div className="px-4 pt-4 border-t border-neutral-200 dark:border-neutral-700 space-y-3">
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-center btn-secondary py-3 rounded-lg font-medium"
                      role="menuitem"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-center btn-primary py-3 rounded-lg font-medium"
                      role="menuitem"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default React.memo(Navbar)