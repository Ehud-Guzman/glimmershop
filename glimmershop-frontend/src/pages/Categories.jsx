import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Cpu,
  Monitor,
  HardDrive,
  Camera,
  Server,
  Headphones,
  Zap,
  TrendingUp,
  Loader
} from 'lucide-react'
import ProductCard from '../components/shop/ProductCard'
import { fetchProducts } from '../utils/api' // Only fetch products for now

const ictCategories = [
  {
    id: 'laptops',
    name: 'Laptops & Notebooks',
    description: 'High-performance laptops for work and gaming',
    image: '/assets/categories/laptops.jpg',
    icon: <Monitor className="w-8 h-8" />,
    featured: true,
    subcategories: ['Gaming Laptops', 'Business Laptops', 'Ultrabooks', 'Workstations']
  },
  {
    id: 'desktops',
    name: 'Desktop Computers',
    description: 'Powerful desktop PCs and workstations',
    image: '/assets/categories/desktops.jpg',
    icon: <Cpu className="w-8 h-8" />,
    featured: true,
    subcategories: ['Gaming PCs', 'Workstations', 'All-in-One', 'Mini PCs']
  },
  {
    id: 'components',
    name: 'PC Components',
    description: 'CPU, GPU, Motherboards, and more',
    image: '/assets/categories/components.jpg',
    icon: <Server className="w-8 h-8" />,
    featured: true,
    subcategories: ['Processors', 'Graphics Cards', 'Motherboards', 'Power Supplies']
  },
  {
    id: 'storage',
    name: 'Storage Solutions',
    description: 'SSD, HDD, NVMe drives',
    image: '/assets/categories/storage.jpg',
    icon: <HardDrive className="w-8 h-8" />,
    featured: false,
    subcategories: ['SSD', 'HDD', 'NVMe', 'External Storage']
  },
  {
    id: 'memory',
    name: 'Memory & RAM',
    description: 'DDR4, DDR5 RAM modules',
    image: '/assets/categories/memory.jpg',
    icon: <Zap className="w-8 h-8" />,
    featured: false,
    subcategories: ['DDR4', 'DDR5', 'Server Memory', 'Laptop Memory']
  },
  {
    id: 'cctv',
    name: 'CCTV & Security',
    description: 'Surveillance cameras and systems',
    image: '/assets/categories/cctv.jpg',
    icon: <Camera className="w-8 h-8" />,
    featured: true,
    subcategories: ['IP Cameras', 'DVR Systems', 'Access Control', 'Security Kits']
  },
  {
    id: 'networking',
    name: 'Networking',
    description: 'Routers, Switches, Access Points',
    image: '/assets/categories/networking.jpg',
    icon: <TrendingUp className="w-8 h-8" />,
    featured: false,
    subcategories: ['Routers', 'Switches', 'Access Points', 'Network Storage']
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Keyboards, Mice, Monitors, and more',
    image: '/assets/categories/accessories.jpg',
    icon: <Headphones className="w-8 h-8" />,
    featured: false,
    subcategories: ['Keyboards', 'Mice', 'Monitors', 'Headsets']
  }
]

const Categories = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load products from backend
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true)
        setError(null)
        const productsData = await fetchProducts()
        setProducts(productsData)
      } catch (err) {
        setError('Failed to load products. Please try again later.')
        console.error('Error loading products:', err)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [])

  // Map product counts per category (memoized for performance)
  const productCounts = useMemo(() => {
    const counts = {}
    products.forEach(p => {
      const cat = (p.category || p.categoryName || p.type || 'unknown').toLowerCase()
      counts[cat] = (counts[cat] || 0) + 1
    })
    return counts
  }, [products])

  // Filter products based on category, search, price
  const filteredProducts = useMemo(() => {
    if (!products || products.length === 0) return []

    let filtered = [...products]

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => {
        const cat = (p.category || p.categoryName || p.type || '').toLowerCase()
        return cat === selectedCategory.toLowerCase()
      })
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(p => {
        const text = `${p.name || ''} ${p.description || ''} ${p.brand || ''} ${(p.features || []).join(' ')}`.toLowerCase()
        return text.includes(query)
      })
    }

    filtered = filtered.filter(p => {
      const price = p.price || p.unitPrice || 0
      return price >= priceRange[0] && price <= priceRange[1]
    })

    switch (sortBy) {
      case 'price-low': return filtered.sort((a, b) => (a.price || 0) - (b.price || 0))
      case 'price-high': return filtered.sort((a, b) => (b.price || 0) - (a.price || 0))
      case 'rating': return filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
      case 'name': return filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
      case 'featured':
      default: return filtered // Keep backend order or manual feature sort
    }
  }, [products, selectedCategory, sortBy, searchQuery, priceRange])

  const selectedCategoryData = ictCategories.find(c => c.id === selectedCategory)

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader className="w-12 h-12 animate-spin text-primary-500" />
    </div>
  )

  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
      <div className="text-red-500 text-6xl mb-4">⚠️</div>
      <h2 className="text-2xl font-bold mb-2">Unable to load products</h2>
      <p className="mb-4 text-neutral-600 dark:text-neutral-400">{error}</p>
      <button onClick={() => window.location.reload()} className="btn-primary">Try Again</button>
    </div>
  )

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
        <div className="container-custom section-padding text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">ICT Products</h1>
            <p className="text-xl text-primary-100 mb-8">
              Premium computer hardware, components, and security systems.
            </p>
            <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-sm rounded-xl p-2">
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-300 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search processors, graphics cards, laptops..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-lg text-white placeholder-primary-200 focus:outline-none focus:ring-2 focus:ring-accent-500"
                  />
                </div>
                <button className="btn-accent px-8 py-4 rounded-lg">Search</button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main */}
      <div className="container-custom section-padding flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-80 space-y-6 sticky top-24">
          {/* Categories */}
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Filter className="w-5 h-5 mr-2" /> Categories
            </h3>
            <div className="space-y-2">
              <button onClick={() => setSelectedCategory('all')} className={`block w-full text-left px-4 py-3 rounded-xl ${selectedCategory === 'all' ? 'bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-400' : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'}`}>
                <div className="flex justify-between items-center">
                  <span className="font-medium">All Products</span>
                  <span className="text-sm bg-neutral-200 dark:bg-neutral-600 px-2 py-1 rounded-full">{products.length}</span>
                </div>
              </button>
              {ictCategories.map(cat => (
                <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} className={`block w-full text-left px-4 py-3 rounded-xl ${selectedCategory === cat.id ? 'bg-primary-100 text-primary-600 dark:bg-primary-900 dark:text-primary-400' : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'}`}>
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{cat.name}</span>
                    <span className="text-sm bg-neutral-200 dark:bg-neutral-600 px-2 py-1 rounded-full">{productCounts[cat.id] || 0}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6">
            <h3 className="text-lg font-semibold mb-4">Price Range</h3>
            <input type="range" min="0" max="5000" step="100" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])} className="w-full h-2 bg-neutral-200 rounded-lg dark:bg-neutral-600"/>
            <div className="flex justify-between text-sm text-neutral-600 dark:text-neutral-400">
              <span>{priceRange[0]}</span>
              <span>{priceRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="flex-1">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
            <div>
              <nav className="flex items-center space-x-2 text-sm text-neutral-500 dark:text-neutral-400 mb-2">
                <Link to="/" className="hover:text-primary-500">Home</Link>
                <span>/</span>
                <span className="text-neutral-900 dark:text-white">Categories</span>
                {selectedCategory !== 'all' && (
                  <>
                    <span>/</span>
                    <span className="text-neutral-900 dark:text-white">{selectedCategoryData?.name}</span>
                  </>
                )}
              </nav>
              <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">{selectedCategory === 'all' ? 'All ICT Products' : selectedCategoryData?.name}</h1>
              <p className="text-neutral-600 dark:text-neutral-400 mt-2">{filteredProducts.length} products found {selectedCategory !== 'all' && `in ${selectedCategoryData?.name}`}</p>
            </div>

            {/* View & Sort */}
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex bg-white dark:bg-neutral-800 rounded-lg border border-neutral-300 dark:border-neutral-700 p-1">
                <button onClick={() => setViewMode('grid')} className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600 dark:bg-primary-900' : 'text-neutral-600 dark:text-neutral-400'}`}><Grid className="w-4 h-4" /></button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary-100 text-primary-600 dark:bg-primary-900' : 'text-neutral-600 dark:text-neutral-400'}`}><List className="w-4 h-4" /></button>
              </div>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="featured">Featured</option>
                <option value="name">Name A-Z</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Category Description */}
          {selectedCategoryData && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl p-6 mb-8 flex items-start space-x-4">
              <div className="text-primary-500">{selectedCategoryData.icon}</div>
              <div>
                <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">{selectedCategoryData.name}</h2>
                <p className="text-neutral-600 dark:text-neutral-400 mb-4">{selectedCategoryData.description}</p>
                <div className="flex flex-wrap gap-2">{selectedCategoryData.subcategories.map((sub, idx) => <span key={idx} className="bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 px-3 py-1 rounded-full text-sm border border-neutral-200 dark:border-neutral-700">{sub}</span>)}</div>
              </div>
            </motion.div>
          )}

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className={viewMode === 'grid' ? 'product-grid' : 'space-y-6'}>
              {filteredProducts.map((p, idx) => (
                <motion.div key={p._id || p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
              <div className="text-neutral-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">No products found</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">{products.length === 0 ? 'No products available.' : 'Try adjusting your search terms or filters'}</p>
              <button onClick={() => { setSelectedCategory('all'); setSearchQuery(''); setPriceRange([0,5000]) }} className="btn-primary">Reset Filters</button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
    
  )
}

export default Categories
