import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, CreditCard, Trash2, Edit } from 'lucide-react'

const Payments = () => {
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: 'visa',
      last4: '4242',
      expiry: '12/25',
      name: 'Primary Card',
      isDefault: true
    },
    {
      id: 2,
      type: 'mastercard',
      last4: '8888',
      expiry: '08/24',
      name: 'Backup Card',
      isDefault: false
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)

  const handleSetDefault = (methodId) => {
    setPaymentMethods(methods =>
      methods.map(method => ({
        ...method,
        isDefault: method.id === methodId
      }))
    )
  }

  const handleDeleteMethod = (methodId) => {
    setPaymentMethods(methods => methods.filter(method => method.id !== methodId))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Payment Methods
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-2">
            Manage your payment options and billing
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Payment Method</span>
        </button>
      </div>

      {/* Payment Methods List */}
      <div className="space-y-4">
        {paymentMethods.map((method, index) => (
          <motion.div
            key={method.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft border border-neutral-200 dark:border-neutral-700"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-white">
                    {method.name}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                    {method.type.toUpperCase()} •••• {method.last4} • Expires {method.expiry}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                {method.isDefault && (
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium dark:bg-green-900/20 dark:text-green-400">
                    Default
                  </span>
                )}
                
                {!method.isDefault && (
                  <button
                    onClick={() => handleSetDefault(method.id)}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    Set Default
                  </button>
                )}

                <button className="p-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300">
                  <Edit className="w-4 h-4" />
                </button>

                {!method.isDefault && (
                  <button
                    onClick={() => handleDeleteMethod(method.id)}
                    className="p-2 text-red-400 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Billing History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-soft"
      >
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
          Billing History
        </h2>
        
        <div className="space-y-4">
          {[
            { date: '2024-01-15', amount: 1299.99, description: 'Gaming Laptop & Accessories', status: 'Paid' },
            { date: '2024-01-10', amount: 299.99, description: 'Mechanical Keyboard', status: 'Paid' }
          ].map((invoice, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-neutral-200 dark:border-neutral-700 rounded-lg">
              <div>
                <p className="font-medium text-neutral-900 dark:text-white">
                  {invoice.description}
                </p>
                <p className="text-sm text-neutral-500">
                  {new Date(invoice.date).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-neutral-900 dark:text-white">
                  ${invoice.amount}
                </p>
                <span className="text-sm text-green-600 dark:text-green-400">
                  {invoice.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Payments