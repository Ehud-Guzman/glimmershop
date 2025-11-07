import React from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { formatCurrency } from '../utils'
import Button from '../components/common/Button'

const Cart = () => {
  const { items, updateQuantity, removeItem, getCartTotal, getCartItemsCount, clearCart } = useCart()
  const { isAuthenticated } = useAuth()

  const shippingCost = getCartTotal() > 50 ? 0 : 9.99
  const tax = getCartTotal() * 0.08 // 8% tax
  const total = getCartTotal() + shippingCost + tax

  if (items.length === 0) {
    return (
      <div className="section-padding min-h-screen">
        <div className="container-custom text-center">
          <div className="max-w-md mx-auto">
            <ShoppingBag className="w-24 h-24 text-neutral-300 mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
              Your cart is empty
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link to="/products">
              <Button variant="primary" size="large">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="section-padding min-h-screen">
      <div className="container-custom">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Shopping Cart ({getCartItemsCount()})
          </h1>
          <button
            onClick={clearCart}
            className="text-red-500 hover:text-red-600 text-sm font-medium"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-soft overflow-hidden">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center p-6 border-b border-neutral-200 dark:border-neutral-700 last:border-b-0"
                  >
                    {/* Product Image */}
                    <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-700 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 ml-6">
                      <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">
                        {item.name}
                      </h3>
                      <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-2">
                        {item.category}
                      </p>
                      <p className="price-current">
                        {formatCurrency(item.price)}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-3 mr-6">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full border border-neutral-300 dark:border-neutral-600 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium text-neutral-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full border border-neutral-300 dark:border-neutral-600 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Total Price */}
                    <div className="text-right mr-6">
                      <p className="font-semibold text-neutral-900 dark:text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-soft p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Subtotal</span>
                  <span>{formatCurrency(getCartTotal())}</span>
                </div>
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                  <span>Tax</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="border-t border-neutral-200 dark:border-neutral-700 pt-4">
                  <div className="flex justify-between text-lg font-semibold text-neutral-900 dark:text-white">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>

              {getCartTotal() < 50 && (
                <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4 mb-6">
                  <p className="text-primary-700 dark:text-primary-300 text-sm">
                    Add {formatCurrency(50 - getCartTotal())} more for free shipping!
                  </p>
                </div>
              )}

              <Link to={isAuthenticated ? "/checkout" : "/login"}>
                <Button variant="primary" className="w-full mb-4">
                  Proceed to Checkout
                </Button>
              </Link>

              <Link to="/products">
                <Button variant="secondary" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart