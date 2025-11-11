import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Calendar, DollarSign, Clock, CheckCircle, XCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchOrders } from '../utils/api';
import { formatCurrency } from '../utils/helpers';

const Orders = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (!token) {
          setError('Authentication required');
          return;
        }

        const ordersData = await fetchOrders(token);
        console.log('Orders data:', ordersData); // Debug: Check what data you're receiving
        setOrders(ordersData);
      } catch (error) {
        console.error('Error loading orders:', error);
        setError('Failed to load orders. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [token]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'pending':
      case 'processing':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-blue-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'pending':
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
    }
  };

  const toggleOrderExpansion = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status === filter);

  // Helper function to extract order items with proper fallbacks
  const getOrderItems = (order) => {
    if (order.items && Array.isArray(order.items)) {
      return order.items;
    }
    if (order.orderItems && Array.isArray(order.orderItems)) {
      return order.orderItems;
    }
    if (order.products && Array.isArray(order.products)) {
      return order.products;
    }
    return [];
  };

  // Helper function to get item name - FIXED for your API structure
  const getItemName = (item) => {
    return item.product?.name || item.name || item.productName || item.title || 'Unknown Product';
  };

  // Helper function to get item quantity
  const getItemQuantity = (item) => {
    return item.quantity || item.qty || 1;
  };

  // Helper function to get item price
  const getItemPrice = (item) => {
    return item.price || item.unitPrice || item.cost || 0;
  };

  // Helper function to get item total
  const getItemTotal = (item) => {
    const quantity = getItemQuantity(item);
    const price = getItemPrice(item);
    return quantity * price;
  };

  // Helper function to get product image
  const getItemImage = (item) => {
    return item.product?.image || item.image || item.productImage;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">My Orders</h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-2">
            Track and manage your orders
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {['all', 'pending', 'processing', 'delivered', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium capitalize whitespace-nowrap transition-colors ${
              filter === status
                ? 'bg-primary-500 text-white'
                : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-700'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
          <p className="text-red-700 dark:text-red-300">{error}</p>
        </div>
      )}

      {/* Orders List */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-soft border border-neutral-200 dark:border-neutral-700 overflow-hidden">
        {filteredOrders.length > 0 ? (
          <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
            {filteredOrders.map((order, index) => {
              const orderItems = getOrderItems(order);
              const isExpanded = expandedOrder === (order.id || order._id);
              
              return (
                <motion.div
                  key={order.id || order._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors"
                >
                  {/* Order Header - Clickable */}
                  <div 
                    className="flex items-center justify-between mb-4 cursor-pointer"
                    onClick={() => toggleOrderExpansion(order.id || order._id)}
                  >
                    <div className="flex items-center space-x-4">
                      <Package className="w-8 h-8 text-primary-500" />
                      <div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white">
                          {order.orderNumber || order.id || `ORD-${order._id?.slice(-6)}`}
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                          {orderItems.length} item{orderItems.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-lg font-bold text-neutral-900 dark:text-white">
                          {formatCurrency(order.total || order.amount || 0)}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          {getStatusIcon(order.status)}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-neutral-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-neutral-400" />
                      )}
                    </div>
                  </div>

                  {/* Order Meta Information */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                    <div className="flex items-center space-x-2 text-neutral-600 dark:text-neutral-400">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(order.createdAt || order.date).toLocaleDateString('en-KE', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="text-neutral-600 dark:text-neutral-400">
                      Payment: {order.paymentMethod || 'Credit Card'}
                    </div>
                    <div className="text-neutral-600 dark:text-neutral-400">
                      Payment Status: {order.paymentStatus || 'Paid'}
                    </div>
                  </div>

                  {/* Expanded Order Details */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 border-t border-neutral-200 dark:border-neutral-700 pt-4"
                    >
                      <h4 className="font-semibold text-neutral-900 dark:text-white mb-3">Order Items</h4>
                      
                      {orderItems.length > 0 ? (
                        <div className="space-y-3">
                          {orderItems.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-700/30 rounded-lg">
                              <div className="flex items-center space-x-3 flex-1">
                                {/* Product Image if available */}
                                {getItemImage(item) && (
                                  <img 
                                    src={getItemImage(item)} 
                                    alt={getItemName(item)}
                                    className="w-12 h-12 object-cover rounded-lg"
                                  />
                                )}
                                <div className="flex-1">
                                  <p className="font-medium text-neutral-900 dark:text-white">
                                    {getItemName(item)}
                                  </p>
                                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                    Quantity: {getItemQuantity(item)} × {formatCurrency(getItemPrice(item))}
                                  </p>
                                  {/* Show product details if available */}
                                  {item.product?.category && (
                                    <p className="text-sm text-neutral-500">Category: {item.product.category}</p>
                                  )}
                                  {item.product?.brand && (
                                    <p className="text-sm text-neutral-500">Brand: {item.product.brand}</p>
                                  )}
                                  {item.product?.description && (
                                    <p className="text-sm text-neutral-500 truncate">
                                      {item.product.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-semibold text-neutral-900 dark:text-white">
                                  {formatCurrency(getItemTotal(item))}
                                </p>
                                <p className="text-sm text-neutral-500">
                                  {getItemQuantity(item)} × {formatCurrency(getItemPrice(item))}
                                </p>
                              </div>
                            </div>
                          ))}
                          
                          {/* Order Summary */}
                          <div className="border-t border-neutral-200 dark:border-neutral-700 pt-3 mt-3">
                            <div className="flex justify-between text-sm">
                              <span className="text-neutral-600 dark:text-white">Subtotal:</span>
                              <span className="font-medium">
                                {formatCurrency(order.items?.reduce((sum, item) => sum + getItemTotal(item), 0) || order.total)}
                              </span>
                            </div>
                            {order.shippingFee > 0 && (
                              <div className="flex justify-between text-sm mt-1">
                                <span className="text-neutral-600 dark:text-neutral-400">Shipping:</span>
                                <span className="font-medium">{formatCurrency(order.shippingFee)}</span>
                              </div>
                            )}
                            {order.tax > 0 && (
                              <div className="flex justify-between text-sm mt-1">
                                <span className="text-neutral-600 dark:text-neutral-400">Tax:</span>
                                <span className="font-medium">{formatCurrency(order.tax)}</span>
                              </div>
                            )}
                            <div className="flex justify-between text-lg font-bold mt-2 pt-2 border-t border-neutral-200 dark:border-neutral-700">
                              <span>Total:</span>
                              <span>{formatCurrency(order.total)}</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-neutral-600 dark:text-neutral-400 text-center py-4">
                          No item details available
                        </p>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
              {filter === 'all' ? 'No orders yet' : `No ${filter} orders`}
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-4">
              {filter === 'all' 
                ? "You haven't placed any orders yet." 
                : `You don't have any ${filter} orders.`
              }
            </p>
            {filter === 'all' && (
              <a
                href="/products"
                className="inline-flex items-center px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                Start Shopping
              </a>
            )}
          </div>
        )}
      </div>

      {/* Order Statistics */}
      {orders.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-neutral-800 rounded-xl p-4 border border-neutral-200 dark:border-neutral-700">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Orders</p>
            <p className="text-2xl font-bold text-neutral-900 dark:text-white">{orders.length}</p>
          </div>
          <div className="bg-white dark:bg-neutral-800 rounded-xl p-4 border border-neutral-200 dark:border-neutral-700">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Total Spent</p>
            <p className="text-2xl font-bold text-neutral-900 dark:text-white">
              {formatCurrency(orders.reduce((sum, order) => sum + (order.total || 0), 0))}
            </p>
          </div>
          <div className="bg-white dark:bg-neutral-800 rounded-xl p-4 border border-neutral-200 dark:border-neutral-700">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">
              {orders.filter(order => order.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white dark:bg-neutral-800 rounded-xl p-4 border border-neutral-200 dark:border-neutral-700">
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Delivered</p>
            <p className="text-2xl font-bold text-green-600">
              {orders.filter(order => order.status === 'delivered' || order.status === 'completed').length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;