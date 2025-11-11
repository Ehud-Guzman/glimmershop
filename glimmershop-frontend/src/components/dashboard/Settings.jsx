import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Globe, Moon, Sun, Bell, Shield, CreditCard, User } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const Settings = () => {
  const { isDark, toggleTheme } = useTheme()
  const [settings, setSettings] = useState({
    language: 'en',
    currency: 'USD',
    timezone: 'UTC-5',
    dateFormat: 'MM/DD/YYYY'
  })

  const settingGroups = [
    {
      title: 'Appearance',
      icon: <Moon className="w-5 h-5" />,
      settings: [
        {
          name: 'Theme',
          description: 'Choose between light and dark mode',
          component: (
            <button
              onClick={toggleTheme}
              className="flex items-center dark:text-white space-x-2 px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
          )
        }
      ]
    },
    {
      title: 'Language & Region',
      icon: <Globe className="w-5 h-5" />,
      settings: [
        {
          name: 'Language',
          description: 'Choose your preferred language',
          component: (
            <select
              value={settings.language}
              onChange={(e) => setSettings({ ...settings, language: e.target.value })}
              className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-white"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          )
        },
        {
          name: 'Currency',
          description: 'Set your preferred currency',
          component: (
            <select
              value={settings.currency}
              onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
              className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-neutral-700 dark:text-white"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          )
        }
      ]
    },
    {
      title: 'Privacy & Data',
      icon: <Shield className="w-5 h-5" />,
      settings: [
        {
          name: 'Data Sharing',
          description: 'Control how your data is used for personalization',
          component: (
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-500"></div>
            </label>
          )
        },
        {
          name: 'Search History',
          description: 'Save your search history for better recommendations',
          component: (
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-500"></div>
            </label>
          )
        }
      ]
    }
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Settings
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 mt-2">
          Customize your GlimmerShop experience
        </p>
      </div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {settingGroups.map((group, groupIndex) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIndex * 0.1 }}
            className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="text-primary-500">
                {group.icon}
              </div>
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
                {group.title}
              </h2>
            </div>

            <div className="space-y-6">
              {group.settings.map((setting, settingIndex) => (
                <div
                  key={setting.name}
                  className="flex items-center justify-between py-4 border-b border-neutral-200 dark:border-neutral-700 last:border-b-0"
                >
                  <div className="flex-1">
                    <h3 className="font-medium text-neutral-900 dark:text-white">
                      {setting.name}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                      {setting.description}
                    </p>
                  </div>
                  <div className="ml-4">
                    {setting.component}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Advanced Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft"
      >
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
          Advanced Settings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: 'Clear Cache',
              description: 'Clear temporary files and data',
              action: 'Clear Now',
              type: 'danger'
            },
            {
              title: 'Export Data',
              description: 'Download your personal data',
              action: 'Export',
              type: 'primary'
            },
            {
              title: 'Reset Preferences',
              description: 'Reset all settings to default',
              action: 'Reset',
              type: 'danger'
            },
            {
              title: 'App Version',
              description: 'GlimmerShop v2.1.0',
              action: 'Check Updates',
              type: 'secondary'
            }
          ].map((setting, index) => (
            <div
              key={setting.title}
              className="border border-neutral-200 dark:border-neutral-700 rounded-lg p-6"
            >
              <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
                {setting.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                {setting.description}
              </p>
              <button className={`text-sm font-medium ${
                setting.type === 'danger'
                  ? 'text-red-600 hover:text-red-700'
                  : setting.type === 'primary'
                  ? 'text-primary-600 hover:text-primary-700'
                  : 'text-neutral-600 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-300'
              }`}>
                {setting.action}
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Save Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex justify-end space-x-4"
      >
        <button className="btn-secondary">
          Reset to Default
        </button>
        <button className="btn-primary">
          Save Changes
        </button>
      </motion.div>
    </div>
  )
}

export default Settings