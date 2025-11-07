import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  HeadphonesIcon,
} from "lucide-react";
import ProductCard from "../components/shop/ProductCard";
import { fetchProducts } from "../utils/api";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await fetchProducts();
        if (products?.length) {
          setFeaturedProducts(products.filter((p) => p.isFeatured));
          setNewArrivals(products.slice(0, 4));
        } else {
          setError("No products found.");
        }
      } catch (err) {
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 overflow-hidden">
      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white relative">
        <div className="container mx-auto px-6 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Premium Tech, <br />
              <span className="text-accent-400">Built to Impress</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-100 mb-10 leading-relaxed max-w-lg">
              Elevate your workspace and lifestyle with curated gadgets that
              define performance and luxury.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/products">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all"
                >
                  Shop Now <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <Link to="/categories">
                <button className="border border-white/30 hover:bg-white hover:text-primary-800 transition-all px-8 py-4 rounded-xl font-semibold">
                  Browse Categories
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden p-4">
              <img
                src="/assets/hero-product.jpg"
                alt="Premium Products"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-16 bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
        <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <Truck className="w-8 h-8" />,
              title: "Fast & Free Shipping",
              desc: "Free delivery on all orders above Ksh 10,000.",
            },
            {
              icon: <ShieldCheck className="w-8 h-8" />,
              title: "Trusted Quality",
              desc: "All products are verified and backed by warranty.",
            },
            {
              icon: <HeadphonesIcon className="w-8 h-8" />,
              title: "24/7 Support",
              desc: "We’ve got your back anytime, anywhere.",
            },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-8 text-center hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <div className="flex justify-center text-primary-600 mb-4">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2 dark:text-white">
                {f.title}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 dark:text-white">
              Featured Products
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Handpicked gear that defines performance and style.
            </p>
          </div>

          {loading ? (
            <p className="text-center text-neutral-500">Loading...</p>
          ) : error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
              {featuredProducts.map((product, i) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/products">
              <button className="px-8 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all font-semibold flex items-center gap-2 mx-auto">
                View All Products
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= NEW ARRIVALS ================= */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 dark:text-white">
              New Arrivals
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Stay ahead of the curve with the latest tech drops.
            </p>
          </div>

          {loading ? (
            <p className="text-center text-neutral-500">Loading...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
              {newArrivals.map((product, i) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
