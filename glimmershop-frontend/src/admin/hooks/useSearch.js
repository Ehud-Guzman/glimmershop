import { useState, useMemo } from 'react';

export const useSearch = (items, searchKeys = []) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Search term matching
      const matchesSearch = searchTerm === '' || 
        searchKeys.some(key => 
          String(item[key] || '').toLowerCase().includes(searchTerm.toLowerCase())
        );

      // Filter matching
      const matchesFilters = Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        return String(item[key]) === String(value);
      });

      return matchesSearch && matchesFilters;
    });
  }, [items, searchTerm, filters, searchKeys]);

  return {
    searchTerm,
    setSearchTerm,
    filters,
    setFilters,
    filteredItems
  };
};