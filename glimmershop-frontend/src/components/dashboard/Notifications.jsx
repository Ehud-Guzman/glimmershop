import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bell, Mail, ShoppingCart, Package, Star, Zap, Shield, CheckCircle, XCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

// Default settings structure
const defaultNotificationSettings = {
  email: {
    orders: true,
    promotions: true,
    security: true,
    productUpdates: false
  },
  push: {
    orders: true,
    promotions: false,
    security: true,
    productUpdates: true
  },
  sms: {
    orders: false,
    promotions: false,
    security: true,
    productUpdates: false
  }
}

const Notifications = () => {
  const { user, token } = useAuth()
  const [notificationSettings, setNotificationSettings] = useState(defaultNotificationSettings)
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  // Fetch user notifications and settings
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true)
        setError(null)
        
        if (!token) {
          setError('Authentication required')
          setLoading(false)
          return
        }

        console.log('Fetching notifications...')

        // Try to fetch notifications, but handle the case where endpoint doesn't exist
        try {
          const notificationsResponse = await fetch('http://localhost:5000/api/notifications', {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          })

          if (notificationsResponse.ok) {
            const notificationsData = await notificationsResponse.json()
            setNotifications(notificationsData.notifications || [])
          } else {
            console.log('Notifications endpoint not available yet, using empty array')
            setNotifications([])
          }
        } catch (fetchError) {
          console.log('Could not fetch notifications, using empty array:', fetchError.message)
          setNotifications([])
        }

        // Try to fetch notification settings
        try {
          const settingsResponse = await fetch('http://localhost:5000/api/notifications/settings', {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          })

          if (settingsResponse.ok) {
            const settingsData = await settingsResponse.json()
            if (settingsData.settings) {
              // Merge with defaults to ensure all fields exist
              setNotificationSettings({
                ...defaultNotificationSettings,
                ...settingsData.settings
              })
            }
          } else {
            console.log('Settings endpoint not available yet, using defaults')
          }
        } catch (settingsError) {
          console.log('Could not fetch settings, using defaults:', settingsError.message)
        }

      } catch (error) {
        console.error('Error in notification setup:', error)
        setError('Failed to load notification settings')
      } finally {
        setLoading(false)
      }
    }

    fetchNotifications()
  }, [token])

  // Save settings to backend
  const saveSettings = async (newSettings) => {
    try {
      setSaving(true)
      setError(null)

      const response = await fetch('http://localhost:5000/api/notifications/settings', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ settings: newSettings })
      })

      if (!response.ok) {
        throw new Error('Failed to save settings')
      }

      const result = await response.json()
      return result
    } catch (error) {
      console.error('Error saving settings:', error)
      setError('Failed to save notification settings. The backend endpoint might not be available yet.')
      throw error
    } finally {
      setSaving(false)
    }
  }

  const handleSettingChange = async (channel, type, value) => {
    const newSettings = {
      ...notificationSettings,
      [channel]: {
        ...notificationSettings[channel],
        [type]: value
      }
    }

    setNotificationSettings(newSettings)
    
    try {
      await saveSettings(newSettings)
    } catch (error) {
      // Revert on error
      setNotificationSettings(notificationSettings)
    }
  }

  const markAsRead = async (notificationId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/notifications/${notificationId}/read`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        setNotifications(prev => 
          prev.map(notif => 
            notif.id === notificationId 
              ? { ...notif, read: true }
              : notif
          )
        )
      }
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }

  const markAllAsRead = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/notifications/read-all', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        setNotifications(prev => 
          prev.map(notif => ({ ...notif, read: true }))
        )
      }
    } catch (error) {
      console.error('Error marking all notifications as read:', error)
    }
  }

  const deleteNotification = async (notificationId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/notifications/${notificationId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (response.ok) {
        setNotifications(prev => 
          prev.filter(notif => notif.id !== notificationId)
        )
      }
    } catch (error) {
      console.error('Error deleting notification:', error)
    }
  }

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'order':
        return <Package className="w-5 h-5 text-green-500" />
      case 'promotion':
        return <ShoppingCart className="w-5 h-5 text-blue-500" />
      case 'security':
        return <Shield className="w-5 h-5 text-red-500" />
      case 'product':
        return <Star className="w-5 h-5 text-yellow-500" />
      case 'system':
        return <Zap className="w-5 h-5 text-purple-500" />
      default:
        return <Bell className="w-5 h-5 text-gray-500" />
    }
  }

  const notificationTypes = [
    {
      icon: <ShoppingCart className="w-5 h-5" />,
      title: 'Order Updates',
      description: 'Notifications about your orders and shipments',
      key: 'orders'
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Promotions & Offers',
      description: 'Special offers, discounts, and new product alerts',
      key: 'promotions'
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'Security Alerts',
      description: 'Important security and account notifications',
      key: 'security'
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: 'Product Updates',
      description: 'Updates about products you own or showed interest in',
      key: 'productUpdates'
    }
  ]

  // Helper to safely get setting value
  const getSettingValue = (channel, key) => {
    return notificationSettings[channel]?.[key] ?? false
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Notifications
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-2">
            Manage how you receive notifications and alerts
          </p>
        </div>
        {notifications.some(n => !n.read) && (
          <button
            onClick={markAllAsRead}
            disabled={saving}
            className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 transition-colors"
          >
            Mark All as Read
          </button>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
          <p className="text-red-700 dark:text-red-300">{error}</p>
          <p className="text-sm text-red-600 dark:text-red-400 mt-1">
            This feature requires backend API endpoints to be set up.
          </p>
        </div>
      )}

      {/* Notification Channels */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
            Notification Channels
          </h2>
          {saving && (
            <span className="text-sm text-primary-600">Saving...</span>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-700">
                <th className="text-left py-4 font-semibold text-neutral-900 dark:text-white">
                  Notification Type
                </th>
                <th className="text-center py-4 font-semibold text-neutral-900 dark:text-white">
                  Email
                </th>
                <th className="text-center py-4 font-semibold text-neutral-900 dark:text-white">
                  Push
                </th>
                <th className="text-center py-4 font-semibold text-neutral-900 dark:text-white">
                  SMS
                </th>
              </tr>
            </thead>
            <tbody>
              {notificationTypes.map((type) => (
                <tr key={type.key} className="border-b border-neutral-200 dark:border-neutral-700">
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <div className="text-primary-500">
                        {type.icon}
                      </div>
                      <div>
                        <div className="font-medium text-neutral-900 dark:text-white">
                          {type.title}
                        </div>
                        <div className="text-sm text-neutral-600 dark:text-neutral-400">
                          {type.description}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="text-center py-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={getSettingValue('email', type.key)}
                        onChange={(e) => handleSettingChange('email', type.key, e.target.checked)}
                        disabled={saving}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-500 peer-disabled:opacity-50"></div>
                    </label>
                  </td>
                  <td className="text-center py-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={getSettingValue('push', type.key)}
                        onChange={(e) => handleSettingChange('push', type.key, e.target.checked)}
                        disabled={saving}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-500 peer-disabled:opacity-50"></div>
                    </label>
                  </td>
                  <td className="text-center py-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={getSettingValue('sms', type.key)}
                        onChange={(e) => handleSettingChange('sms', type.key, e.target.checked)}
                        disabled={saving}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-500 peer-disabled:opacity-50"></div>
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Recent Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft"
      >
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
          Recent Notifications
        </h2>

        <div className="space-y-4">
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex items-start space-x-4 p-4 rounded-lg border ${
                  notification.read
                    ? 'border-neutral-200 dark:border-neutral-700 bg-transparent'
                    : 'border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-900/20'
                }`}
              >
                <div className="flex-shrink-0">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <h3 className={`font-medium ${
                    notification.read
                      ? 'text-neutral-900 dark:text-white'
                      : 'text-primary-900 dark:text-primary-100'
                  }`}>
                    {notification.title}
                  </h3>
                  <p className={`text-sm ${
                    notification.read
                      ? 'text-neutral-600 dark:text-neutral-400'
                      : 'text-primary-700 dark:text-primary-300'
                  }`}>
                    {notification.message}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    {new Date(notification.createdAt).toLocaleDateString()} at{' '}
                    {new Date(notification.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex flex-col space-y-2">
                  {!notification.read && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      Mark as read
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(notification.id)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <Bell className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
              <p className="text-neutral-600 dark:text-neutral-400">
                No notifications yet
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
                Notifications will appear here once the backend API is set up
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Notification Statistics */}
      {notifications.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft"
        >
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
            Notification Statistics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-neutral-50 dark:bg-neutral-700/50 rounded-lg p-4 text-center">
              <Bell className="w-8 h-8 text-primary-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                {notifications.length}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Total</p>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-700/50 rounded-lg p-4 text-center">
              <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                {notifications.filter(n => n.read).length}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Read</p>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-700/50 rounded-lg p-4 text-center">
              <XCircle className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                {notifications.filter(n => !n.read).length}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Unread</p>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-700/50 rounded-lg p-4 text-center">
              <Package className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                {notifications.filter(n => n.type === 'order').length}
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Order Alerts</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default Notifications