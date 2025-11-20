import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Truck, CheckCircle, XCircle, RefreshCw } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { SearchBar } from "../components/ui/SearchBar";
import { Pagination } from "../components/ui/Pagination";
import { Modal } from "../components/ui/Modal";
import { useApi } from "../hooks/useApi";
import { adminApi } from "../services/adminApi";

const Orders = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const { data: ordersData, loading, error, execute: refetchOrders } = useApi(
    () => adminApi.getOrders({ 
      page: currentPage,
      ...filters 
    }),
    { orders: [], total: 0, totalPages: 1 }
  );

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
      processing: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
      shipped: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
      delivered: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
      cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
    };
    return colors[status] || colors.pending;
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: RefreshCw,
      processing: RefreshCw,
      shipped: Truck,
      delivered: CheckCircle,
      cancelled: XCircle
    };
    return icons[status] || RefreshCw;
  };

  const columns = [
    {
      key: "_id",
      title: "Order ID",
      sortable: true,
      render: (value) => `#${value.slice(-8).toUpperCase()}`
    },
    {
      key: "user",
      title: "Customer",
      sortable: true,
      render: (value, order) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-white">
            {order.user?.name || "Unknown"}
          </div>
          <div className="text-sm text-neutral-500 dark:text-neutral-400">
            {order.user?.email || "No email"}
          </div>
        </div>
      )
    },
    {
      key: "total",
      title: "Amount",
      sortable: true,
      render: (value) => `$${value.toFixed(2)}`
    },
    {
      key: "status",
      title: "Status",
      sortable: true,
      render: (value) => {
        const Icon = getStatusIcon(value);
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(value)}`}>
            <Icon className="w-3 h-3 mr-1" />
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </span>
        );
      }
    },
    {
      key: "createdAt",
      title: "Order Date",
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString()
    }
  ];

  const actions = [
    {
      label: "View Details",
      icon: Eye,
      onClick: (order) => {
        setSelectedOrder(order);
        setIsDetailModalOpen(true);
      }
    }
  ];

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await adminApi.updateOrderStatus(orderId, newStatus);
      await refetchOrders();
    } catch (error) {
      alert("Failed to update order status");
    }
  };

  const filterOptions = [
    {
      key: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "pending", label: "Pending" },
        { value: "processing", label: "Processing" },
        { value: "shipped", label: "Shipped" },
        { value: "delivered", label: "Delivered" },
        { value: "cancelled", label: "Cancelled" }
      ]
    },
    {
      key: "startDate",
      label: "From Date",
      type: "date"
    },
    {
      key: "endDate", 
      label: "To Date",
      type: "date"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Order Management
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Manage and track customer orders
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <SearchBar
        onSearch={setSearchTerm}
        onFilter={setFilters}
        filters={filterOptions}
        placeholder="Search orders..."
      />

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={ordersData.orders}
        loading={loading}
        searchable={false}
        actions={actions}
      />

      {/* Pagination */}
      {ordersData.totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={ordersData.totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Order Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Order #${selectedOrder?._id?.slice(-8)?.toUpperCase()}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="p-6 space-y-6">
            {/* Order Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-white mb-3">
                  Order Information
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Order ID:</span>
                    <span className="font-medium">#{selectedOrder._id.slice(-8).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Date:</span>
                    <span>{new Date(selectedOrder.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Status:</span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(selectedOrder.status)}`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Payment Method:</span>
                    <span>{selectedOrder.paymentMethod}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-neutral-900 dark:text-white mb-3">
                  Customer Information
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Name:</span>
                    <span>{selectedOrder.user?.name || "Unknown"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Email:</span>
                    <span>{selectedOrder.user?.email || "No email"}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div>
              <h4 className="font-semibold text-neutral-900 dark:text-white mb-3">
                Order Items
              </h4>
              <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg">
                {selectedOrder.items?.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-700 last:border-b-0">
                    <div className="flex items-center space-x-3">
                      {item.product?.images?.[0] ? (
                        <img
                          src={item.product.images[0].url}
                          alt={item.product.name}
                          className="w-10 h-10 rounded object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-neutral-200 dark:bg-neutral-700 rounded flex items-center justify-center">
                          <Package className="w-5 h-5 text-neutral-400" />
                        </div>
                      )}
                      <div>
                        <div className="font-medium text-neutral-900 dark:text-white">
                          {item.product?.name || "Unknown Product"}
                        </div>
                        <div className="text-sm text-neutral-500 dark:text-neutral-400">
                          ${item.price} × {item.quantity}
                        </div>
                      </div>
                    </div>
                    <div className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Total */}
            <div className="flex justify-between items-center pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-2xl font-bold text-primary-600">
                ${selectedOrder.total?.toFixed(2)}
              </span>
            </div>

            {/* Status Update */}
            <div>
              <h4 className="font-semibold text-neutral-900 dark:text-white mb-3">
                Update Status
              </h4>
              <div className="flex flex-wrap gap-2">
                {["pending", "processing", "shipped", "delivered", "cancelled"].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleStatusUpdate(selectedOrder._id, status)}
                    disabled={selectedOrder.status === status}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedOrder.status === status
                        ? "bg-primary-500 text-white"
                        : "bg-neutral-100 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600"
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Orders;