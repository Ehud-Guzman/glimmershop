import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ShoppingCart } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatCurrency } from '../../utils/helpers'
import Button from '../common/Button'

const ProductCard = ({ product }) => {
  const { addItem } = useCart()

  useEffect(() => {
    console.groupCollapsed(`🧩 ProductCard Loaded: ${product.name}`)
    console.log("✅ Full product object:", product)
    console.log("🖼️ product.images:", product.images)
    console.groupEnd()
  }, [product])

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
  }

  const getBadgeClass = (badge) => {
    switch (badge) {
      case 'new': return 'bg-green-500 text-white'
      case 'sale': return 'bg-red-500 text-white'
      case 'popular': return 'bg-blue-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  // ✅ Clean image handling
  const imageSrc = Array.isArray(product.images)
    ? product.images[0]?.url || product.images[0]
    : product.image ||
      'https://res.cloudinary.com/dcywqtljq/image/upload/v1762412305/hp-pavilion-15_alpl8s.jpg'

  // ✅ Stock logic fix
  const inStock = product.stock > 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      className="group bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 
                 shadow-sm hover:shadow-lg hover:border-blue-500/40 transition-all duration-300 
                 overflow-hidden flex flex-col"
    >
      <Link to={`/products/${product._id}`} className="flex flex-col h-full">

        {/* IMAGE AREA */}
        <div className="relative bg-gray-50 dark:bg-gray-800 flex items-center justify-center 
                        h-48 sm:h-56 md:h-64 lg:h-72 overflow-hidden p-3">
          <img
            src={imageSrc}
            alt={product.name}
            className="w-auto h-full object-contain transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* OUT OF STOCK OVERLAY */}
          {!inStock && (
            <div className="absolute inset-0 bg-white/80 dark:bg-black/70 flex items-center justify-center backdrop-blur-sm">
              <span className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-semibold shadow-sm">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* PRODUCT INFO */}
        <div className="flex-1 flex flex-col p-3 sm:p-4">
          <p className="text-[11px] sm:text-xs text-gray-500 uppercase tracking-wide mb-1 dark:text-gray-400">
            {product.category}
          </p>
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base leading-snug mb-1 line-clamp-2">
            {product.name}
          </h3>

          <div className="flex items-center space-x-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 sm:w-4 sm:h-4 ${
                  i < Math.floor(product.rating || 0)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400">
              ({product.reviewCount || 0})
            </span>
          </div>

          <div className="mt-auto">
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through dark:text-gray-400">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>

            <Button
              variant={inStock ? 'accent' : 'secondary'}
              size="small"
              className="w-full font-medium rounded-xl text-sm sm:text-base"
              disabled={!inStock}
              onClick={handleAddToCart}
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              {inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProductCard
