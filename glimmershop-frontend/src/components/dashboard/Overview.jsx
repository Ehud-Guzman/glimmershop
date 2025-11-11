import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  ShoppingCart, 
  Package, 
  Star, 
  Eye,
  Heart,
  CreditCard,
  Clock,
  ArrowRight,
  Zap
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { fetchOrders } from '../../utils/api'
import { formatCurrency } from '../../utils/helpers' // Import your currency formatter

const Overview = () => {
  const { user, token } = useAuth() // Get token from AuthContext
  const { getCartItemsCount, getCartTotal } = useCart()
  const [recentOrders, setRecentOrders] = useState([])
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    wishlistItems: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Check if token exists
        if (!token) {
          setError('Authentication required. Please log in.')
          setLoading(false)
          return
        }
        
        console.log('Fetching orders with token...') // Debug
        
        // Fetch real orders data from API with token
        const orders = await fetchOrders(token) // Pass the token here
        
        console.log('Orders data received:', orders) // Debug
        
        setRecentOrders(orders.slice(0, 2)) // Show only 2 most recent orders
        
        // Calculate stats from real data
        setStats({
          totalOrders: orders.length,
          totalSpent: orders.reduce((sum, order) => sum + (order.total || 0), 0),
          wishlistItems: 0 // You'll need a separate API call for wishlist
        })
      } catch (error) {
        console.error('Error loading dashboard data:', error)
        
        // Check if it's an authentication error
        if (error.response?.status === 401 || error.message?.includes('401')) {
          setError('Your session has expired. Please log in again.')
        } else {
          setError('Failed to load dashboard data. Please try again.')
        }
        
        // Set empty state on error
        setRecentOrders([])
        setStats({
          totalOrders: 0,
          totalSpent: 0,
          wishlistItems: 0
        })
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      loadData()
    } else {
      setLoading(false)
      setError('Authentication required. Please log in.')
    }
  }, [token]) // Add token as dependency

  // Fixed color mappings
  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: 'bg-blue-100 dark:bg-blue-900/20',
        text: 'text-blue-600 dark:text-blue-400'
      },
      green: {
        bg: 'bg-green-100 dark:bg-green-900/20',
        text: 'text-green-600 dark:text-green-400'
      },
      purple: {
        bg: 'bg-purple-100 dark:bg-purple-900/20',
        text: 'text-purple-600 dark:text-purple-400'
      },
      red: {
        bg: 'bg-red-100 dark:bg-red-900/20',
        text: 'text-red-600 dark:text-red-400'
      }
    }
    return colorMap[color] || colorMap.blue
  }

  const statsCards = [
    {
      title: 'Cart Items',
      value: getCartItemsCount(),
      description: 'Items in your cart',
      icon: <ShoppingCart className="w-6 h-6" />,
      color: 'blue',
      link: '/dashboard/cart'
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders,
      description: 'All time orders',
      icon: <Package className="w-6 h-6" />,
      color: 'green',
      link: '/dashboard/orders'
    },
    {
      title: 'Total Spent',
      value: formatCurrency(stats.totalSpent), // Use KSH formatting
      description: 'Lifetime value',
      icon: <CreditCard className="w-6 h-6" />,
      color: 'purple',
      link: '/dashboard/orders'
    },
    {
      title: 'Wishlist',
      value: stats.wishlistItems,
      description: 'Saved items',
      icon: <Heart className="w-6 h-6" />,
      color: 'red',
      link: '/dashboard/wishlist'
    }
  ]

  const quickActions = [
    {
      title: 'Continue Shopping',
      description: 'Browse latest ICT products',
      icon: <Zap className="w-6 h-6" />,
      link: '/products',
      color: 'bg-blue-500'
    },
    {
      title: 'Track Orders',
      description: 'Check your order status',
      icon: <Eye className="w-6 h-6" />,
      link: '/dashboard/orders',
      color: 'bg-green-500'
    },
    {
      title: 'Update Profile',
      description: 'Manage your account info',
      icon: <Star className="w-6 h-6" />,
      link: '/dashboard/profile',
      color: 'bg-purple-500'
    }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8 w-full">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-white w-full"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.name || 'Customer'}! 👋
            </h1>
            <p className="text-primary-100 text-lg">
              Here's what's happening with your ICT purchases
            </p>
          </div>
          <div className="text-6xl opacity-20">
            🚀
          </div>
        </div>
      </motion.div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4"
        >
          <p className="text-red-700 dark:text-red-300">{error}</p>
          {error.includes('Authentication') && (
            <Link 
              to="/login" 
              className="text-primary-600 hover:text-primary-700 font-medium mt-2 inline-block"
            >
              Go to Login
            </Link>
          )}
        </motion.div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {statsCards.map((stat, index) => {
          const colorClasses = getColorClasses(stat.color)
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft hover:shadow-large transition-all duration-300 w-full"
            >
              <Link to={stat.link} className="block">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${colorClasses.bg} ${colorClasses.text}`}>
                    {stat.icon}
                  </div>
                  <TrendingUp className="w-5 h-5 text-neutral-400" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-1">
                  {stat.value}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                  {stat.title}
                </p>
                <p className="text-neutral-500 dark:text-neutral-500 text-xs mt-2">
                  {stat.description}
                </p>
              </Link>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft w-full"
        >
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
            Quick Actions
          </h2>
          <div className="space-y-4">
            {quickActions.map((action, index) => (
              <Link
                key={action.title}
                to={action.link}
                className="flex items-center space-x-4 p-4 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-200 group w-full"
              >
                <div className={`p-3 rounded-lg text-white ${action.color}`}>
                  {action.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-neutral-900 dark:text-white group-hover:text-primary-600 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {action.description}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-primary-500 transition-colors" />
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft w-full"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
              Recent Orders
            </h2>
            <Link 
              to="/dashboard/orders"
              className="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order.id || order._id}
                className="flex items-center justify-between p-4 rounded-lg border border-neutral-200 dark:border-neutral-700 w-full"
              >
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-white">
                    {order.orderNumber || order.id || `ORD-${order._id?.slice(-6)}`}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {order.items?.map(item => item.name || item.productName).join(', ') || 'No items'}
                  </p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="text-xs text-neutral-500">
                      {new Date(order.createdAt || order.date).toLocaleDateString()}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === 'delivered' || order.status === 'completed'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                        : order.status === 'processing' || order.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                        : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-neutral-900 dark:text-white">
                    {formatCurrency(order.total || order.amount || 0)} {/* Use KSH formatting */}
                  </p>
                  <Clock className="w-4 h-4 text-neutral-400 mt-1 mx-auto" />
                </div>
              </div>
            ))}

            {recentOrders.length === 0 && !error && (
              <div className="text-center py-8 w-full">
                <Package className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                <p className="text-neutral-600 dark:text-neutral-400">
                  No orders yet
                </p>
                <Link
                  to="/products"
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium mt-2 inline-block"
                >
                  Start Shopping
                </Link>
              </div>
            )}

            {error && (
              <div className="text-center py-8 w-full">
                <Package className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                <p className="text-neutral-600 dark:text-neutral-400">
                  {error}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft w-full"
      >
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
          Recent Activity
        </h2>
        <div className="space-y-3">
          {recentOrders.length > 0 ? (
            recentOrders.slice(0, 3).map((order, index) => (
              <div key={order.id || order._id} className="flex items-center space-x-4 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-700/50 w-full">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <div className="flex-1">
                  <span className="text-neutral-900 dark:text-white">
                    Order placed{' '}
                    <span className="text-primary-600 font-medium">
                      {order.orderNumber || order.id || `ORD-${order._id?.slice(-6)}`}
                    </span>
                  </span>
                </div>
                <span className="text-sm text-neutral-500">
                  {new Date(order.createdAt || order.date).toLocaleDateString()}
                </span>
              </div>
            ))
          ) : (
            <div className="text-center py-4">
              <p className="text-neutral-600 dark:text-neutral-400">
                {error ? 'Failed to load activity' : 'No recent activity'}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default Overview