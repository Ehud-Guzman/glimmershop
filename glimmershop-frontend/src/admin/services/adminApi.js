import { api, handleApiError } from "../utils/api";
import { cache } from "./cache";

export const adminApi = {
  // Dashboard - with caching
  getDashboardStats: async () => {
    const cacheKey = 'dashboard_stats';
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await api.get('/admin/dashboard/stats');
      cache.set(cacheKey, response.data, 2 * 60 * 1000); // 2 minutes cache
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Users
  getUsers: async (params = {}) => {
    const cacheKey = `users_${JSON.stringify(params)}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await api.get('/users', { params }); // ✅ fixed path
      cache.set(cacheKey, response.data, 30 * 1000); 
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  updateUser: async (userId, userData) => {
    try {
      const response = await api.put(`/users/${userId}`, userData); // ✅ fixed path
      cache.clear();
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  deleteUser: async (userId) => {
    try {
      const response = await api.delete(`/users/${userId}`); // ✅ fixed path
      cache.clear();
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  restoreUser: async (userId) => {
    try {
      const response = await api.put(`/users/${userId}/restore`); // ✅ fixed path
      cache.clear();
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Products
  getProducts: async (params = {}) => {
    const cacheKey = `products_${JSON.stringify(params)}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await api.get('/admin/products', { params });
      cache.set(cacheKey, response.data, 30 * 1000);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  createProduct: async (productData) => {
    try {
      const response = await api.post('/admin/products', productData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      cache.clear();
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  updateProduct: async (productId, productData) => {
    try {
      const response = await api.put(`/admin/products/${productId}`, productData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      cache.clear();
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  deleteProduct: async (productId) => {
    try {
      const response = await api.delete(`/admin/products/${productId}`);
      cache.clear();
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Orders
  getOrders: async (params = {}) => {
    const cacheKey = `orders_${JSON.stringify(params)}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await api.get('/admin/orders', { params });
      cache.set(cacheKey, response.data, 15 * 1000);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  updateOrderStatus: async (orderId, status) => {
    try {
      const response = await api.put(`/admin/orders/${orderId}/status`, { status });
      cache.clear();
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Analytics
  getAnalytics: async (period = '30d') => {
    const cacheKey = `analytics_${period}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await api.get(`/admin/analytics?period=${period}`);
      cache.set(cacheKey, response.data, 5 * 60 * 1000);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Logs
  getLogs: async (params = {}) => {
    const cacheKey = `logs_${JSON.stringify(params)}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    try {
      const response = await api.get('/admin/logs', { params });
      cache.set(cacheKey, response.data, 10 * 1000);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }
};
