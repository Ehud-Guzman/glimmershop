import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Mail, Heart, ArrowUp, Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { motion, AnimatePresence } from 'framer-motion'

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const footerLinks = {
    shop: [
      { name: 'All Products', href: '/products' },
      { name: 'Categories', href: '/categories' },
      { name: 'New Arrivals', href: '/new-arrivals' },
      { name: 'Sale', href: '/sale' },
      { name: 'Best Sellers', href: '/best-sellers' }
    ],
    support: [
      { name: 'Shipping Info', href: '/shipping' },
      { name: 'Returns & Exchanges', href: '/returns' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Size Guide', href: '/size-guide' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Blog', href: '/blog' },
      { name: 'Sustainability', href: '/sustainability' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'Accessibility', href: '/accessibility' },
      { name: 'Imprint', href: '/imprint' }
    ]
  }

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Follow us on Facebook' },
    { icon: Twitter, href: '#', label: 'Follow us on Twitter' },
    { icon: Instagram, href: '#', label: 'Follow us on Instagram' },
    { icon: Mail, href: 'mailto:hello@glimmershop.com', label: 'Send us an email' }
  ]

  return (
    <footer className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white relative border-t border-neutral-200 dark:border-neutral-800 transition-colors duration-300">
      {/* Back to Top Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 bg-primary-500 hover:bg-primary-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg z-40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-neutral-900"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Company Info - Span 2 columns on lg screens */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm select-none">G</span>
              </div>
              <span className="text-xl font-bold text-primary-500 dark:text-white">GlimmerShop</span>
            </div>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6 max-w-md leading-relaxed text-sm">
              Premium e-commerce experience with curated products, exceptional quality, 
              and outstanding customer service. Your satisfaction is our priority.
            </p>
            
            {/* Theme Toggle in Footer */}
            <div className="flex items-center space-x-4 mb-6">
              <button
                onClick={toggleTheme}
                className="flex items-center space-x-2 px-3 py-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span className="text-sm font-medium">
                  {isDark ? 'Light Mode' : 'Dark Mode'}
                </span>
              </button>
            </div>

            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="text-neutral-400 hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-300 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  aria-label={social.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold mb-6 text-neutral-900 dark:text-white">Shop</h4>
            <div className="space-y-3">
              {footerLinks.shop.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block text-neutral-600 dark:text-neutral-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-300 py-1 text-sm focus:outline-none focus:text-primary-500"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Customer Service */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold mb-6 text-neutral-900 dark:text-white">Support</h4>
            <div className="space-y-3">
              {footerLinks.support.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block text-neutral-600 dark:text-neutral-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-300 py-1 text-sm focus:outline-none focus:text-primary-500"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold mb-6 text-neutral-900 dark:text-white">Company</h4>
            <div className="space-y-3">
              {footerLinks.company.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block text-neutral-600 dark:text-neutral-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-300 py-1 text-sm focus:outline-none focus:text-primary-500"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-semibold mb-6 text-neutral-900 dark:text-white">Legal</h4>
            <div className="space-y-3">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block text-neutral-600 dark:text-neutral-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-300 py-1 text-sm focus:outline-none focus:text-primary-500"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-200 dark:border-neutral-800 mt-12 pt-8 flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
          <div className="text-center lg:text-left">
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-2">
              © {new Date().getFullYear()} GlimmerShop. All rights reserved.
            </p>
            <div className="flex items-center justify-center lg:justify-start space-x-1 text-neutral-500 dark:text-neutral-500 text-sm">
              <span>Made with</span>
              <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Heart className="w-4 h-4 text-red-500 fill-current" />
              </motion.span>
              <span>by</span>
              <a 
                href="https://glimmerink.netlify.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-500 hover:text-primary-600 dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-300 font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
              >
                GlimmerInk Creations
              </a>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-neutral-600 dark:text-neutral-400">
            <span className="text-center">Premium E-commerce Experience</span>
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Secure Payments</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>SSL Encrypted</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default React.memo(Footer)