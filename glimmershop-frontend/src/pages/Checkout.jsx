import React from 'react'
import { motion } from 'framer-motion'

const Checkout = () => {
  return (
    <div className="section-padding min-h-screen">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">
            Checkout
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Secure checkout functionality will be implemented here
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Checkout