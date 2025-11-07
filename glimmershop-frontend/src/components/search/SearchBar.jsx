import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Clock } from 'lucide-react';
import { debounce } from '../../utils/helpers';

const SearchBar = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const inputRef = useRef(null);

  // Mock search function - replace with actual API call
  const performSearch = async (searchQuery) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const mockResults = [
        { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 99.99 },
        { id: 2, name: 'Running Shoes', category: 'Sports', price: 129.99 },
        { id: 3, name: 'Coffee Maker', category: 'Home', price: 79.99 },
        { id: 4, name: 'Yoga Mat', category: 'Fitness', price: 29.99 },
        { id: 5, name: 'Smart Watch', category: 'Electronics', price: 199.99 },
      ].filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      setResults(mockResults);
      setIsLoading(false);
    }, 500);
  };

  // Debounced search
  const debouncedSearch = debounce(performSearch, 300);

  useEffect(() => {
    inputRef.current?.focus();
    // Load recent searches from localStorage
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    inputRef.current?.focus();
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      // Add to recent searches
      const newRecent = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
      setRecentSearches(newRecent);
      localStorage.setItem('recentSearches', JSON.stringify(newRecent));
      
      // Navigate to search results page
      window.location.href = `/search?q=${encodeURIComponent(query)}`;
      onClose();
    }
  };

  const handleRecentSearch = (searchTerm) => {
    setQuery(searchTerm);
    performSearch(searchTerm);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  return (
    <div className="w-full">
      {/* Search Input */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Search for products, brands, and more..."
            className="w-full pl-10 pr-10 py-3 border-0 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-500 rounded-lg focus:ring-2 focus:ring-primary-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </form>

      {/* Search Results */}
      <div className="mt-4 max-h-96 overflow-y-auto">
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-500"></div>
          </div>
        )}

        {!isLoading && query && results.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3 px-2">
              Search Results
            </h3>
            <div className="space-y-2">
              {results.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg cursor-pointer transition-colors"
                  onClick={() => {
                    window.location.href = `/products/${product.id}`;
                    onClose();
                  }}
                >
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white">
                      {product.name}
                    </p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                      {product.category}
                    </p>
                  </div>
                  <p className="font-semibold text-primary-600 dark:text-primary-400">
                    ${product.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {!isLoading && query && results.length === 0 && (
          <div className="text-center py-8">
            <p className="text-neutral-600 dark:text-neutral-400">
              No products found for "{query}"
            </p>
            <p className="text-sm text-neutral-500 mt-2">
              Try different keywords or browse categories
            </p>
          </div>
        )}

        {!isLoading && !query && recentSearches.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3 px-2">
              <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                Recent Searches
              </h3>
              <button
                onClick={clearRecentSearches}
                className="text-xs text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
              >
                Clear all
              </button>
            </div>
            <div className="space-y-2">
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleRecentSearch(search)}
                  className="flex items-center w-full p-3 text-left hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <Clock className="w-4 h-4 text-neutral-400 mr-3" />
                  <span className="text-neutral-700 dark:text-neutral-300">
                    {search}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {!isLoading && !query && recentSearches.length === 0 && (
          <div className="text-center py-8">
            <p className="text-neutral-600 dark:text-neutral-400">
              Recent searches will appear here
            </p>
          </div>
        )}
      </div>

      {/* Quick Categories */}
      <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-700">
        <h3 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-3 px-2">
          Popular Categories
        </h3>
        <div className="flex flex-wrap gap-2">
          {['Electronics', 'Clothing', 'Home', 'Sports', 'Beauty'].map((category) => (
            <button
              key={category}
              onClick={() => handleRecentSearch(category)}
              className="px-3 py-2 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-full text-sm text-neutral-700 dark:text-neutral-300 transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;