import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Key, Lock, Eye, EyeOff, CheckCircle } from 'lucide-react'

const Security = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const securityFeatures = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Two-Factor Authentication',
      description: 'Add an extra layer of security to your account',
      status: 'Disabled',
      action: 'Enable'
    },
    {
      icon: <Key className="w-6 h-6" />,
      title: 'Login Alerts',
      description: 'Get notified of new sign-ins',
      status: 'Enabled',
      action: 'Manage'
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Active Sessions',
      description: 'Manage your active login sessions',
      status: '2 Active',
      action: 'View All'
    }
  ]

  const handleChangePassword = (e) => {
    e.preventDefault()
    // Handle password change logic here
    console.log('Password change requested')
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Security Settings
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 mt-2">
          Manage your account security and privacy
        </p>
      </div>

      {/* Change Password */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft"
      >
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
          Change Password
        </h2>

        <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Current Password
            </label>
            <div className="relative">
              <input
                type={showCurrentPassword ? 'text' : 'password'}
                value={formData.currentPassword}
                onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-white"
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              New Password
            </label>
            <div className="relative">
              <input
                type={showNewPassword ? 'text' : 'password'}
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-white"
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-white"
                placeholder="Confirm new password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary"
          >
            Update Password
          </button>
        </form>
      </motion.div>

      {/* Security Features */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft"
      >
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
          Security Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFeatures.map((feature, index) => (
            <div
              key={feature.title}
              className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-6"
            >
              <div className="text-primary-500 mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                {feature.description}
              </p>
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${
                  feature.status === 'Enabled' || feature.status.includes('Active')
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-neutral-500'
                }`}>
                  {feature.status}
                </span>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  {feature.action}
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Privacy Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft"
      >
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
          Privacy Settings
        </h2>

        <div className="space-y-4">
          {[
            {
              title: 'Data Collection',
              description: 'Allow us to collect anonymous usage data to improve our services'
            },
            {
              title: 'Marketing Emails',
              description: 'Receive emails about new products and promotions'
            },
            {
              title: 'Personalized Recommendations',
              description: 'Get product recommendations based on your browsing history'
            }
          ].map((setting, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg">
              <div>
                <h3 className="font-medium text-neutral-900 dark:text-white">
                  {setting.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {setting.description}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-500"></div>
              </label>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Security