import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Trash2, Eye } from 'lucide-react'
import { useCart } from '../../context/CartContext'

const Wishlist = () => {
  const { addItem } = useCart()
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: 'Gaming Laptop RTX 4070',
      price: 1499.99,
      image: '/assets/products/laptop-gaming.jpg',
      inStock: true
    },
    {
      id: 2,
      name: 'Mechanical Keyboard RGB',
      price: 129.99,
      image: '/assets/products/keyboard.jpg',
      inStock: true
    }
  ])

  const handleAddToCart = (product) => {
    addItem(product)
    // Optional: Remove from wishlist after adding to cart
    // setWishlistItems(items => items.filter(item => item.id !== product.id))
  }

  const handleRemoveFromWishlist = (productId) => {
    setWishlistItems(items => items.filter(item => item.id !== productId))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            My Wishlist
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-2">
            Your saved ICT products and components
          </p>
        </div>
        <div className="flex items-center space-x-2 text-neutral-600 dark:text-neutral-400">
          <Heart className="w-5 h-5" />
          <span>{wishlistItems.length} items</span>
        </div>
      </div>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-neutral-800 rounded-xl shadow-soft overflow-hidden border border-neutral-200 dark:border-neutral-700"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={() => handleRemoveFromWishlist(item.id)}
                  className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
                  {item.name}
                </h3>
                <p className="text-lg font-bold text-primary-600 mb-4">
                  ${item.price}
                </p>

                <div className="flex space-x-2">
                  <button
                    onClick={() => handleAddToCart(item)}
                    disabled={!item.inStock}
                    className="flex-1 bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                  <button className="p-2 border border-neutral-300 dark:border-neutral-600 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <Heart className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
            Your wishlist is empty
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Start saving your favorite ICT products
          </p>
          <button className="btn-primary">
            Browse Products
          </button>
        </motion.div>
      )}
    </div>
  )
}

export default Wishlist