import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils";
import Button from "../../components/common/Button";

const ProductDetails = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch product from backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data.product || data);
      } catch (error) {
        console.error("❌ Failed to load product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-gray-500">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-gray-500">Product not found</p>
      </div>
    );
  }

  const imageSrc = Array.isArray(product.images)
    ? product.images[0]?.url || product.images[0]
    : product.image ||
      "https://res.cloudinary.com/dcywqtljq/image/upload/v1762412305/hp-pavilion-15_alpl8s.jpg";

  const inStock = product.stock > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-4 py-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* ✅ Product Image */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-4 flex justify-center items-center">
          <img
            src={imageSrc}
            alt={product.name}
            className="object-contain w-full h-[350px] sm:h-[400px] md:h-[500px] rounded-lg"
          />
        </div>

        {/* ✅ Product Info */}
        <div className="flex flex-col">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white mb-3">
            {product.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-4">
            {product.description}
          </p>

          <div className="flex items-center space-x-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.floor(product.rating || 4)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="text-sm text-gray-500">
              ({product.reviewCount || 0})
            </span>
          </div>

          <div className="flex items-center space-x-3 mb-6">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-gray-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          <Button
            variant={inStock ? "accent" : "secondary"}
            size="large"
            className="w-full sm:w-auto font-semibold rounded-xl text-base sm:text-lg"
            disabled={!inStock}
            onClick={() => addItem(product)}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            {inStock ? "Add to Cart" : "Out of Stock"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
