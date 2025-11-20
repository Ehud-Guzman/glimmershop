import React, { useState } from "react";
import { motion } from "framer-motion";
import { Edit, Trash2, Plus, Package, Eye, EyeOff } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { SearchBar } from "../components/ui/SearchBar";
import { Pagination } from "../components/ui/Pagination";
import { Modal } from "../components/ui/Modal";
import { ProductForm } from "../components/forms/ProductForm";
import { useApi } from "../hooks/useApi";
import { adminApi } from "../services/adminApi";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { data: productsData, loading, error, execute: refetchProducts } = useApi(
    () => adminApi.getProducts({ 
      page: currentPage, 
      q: searchTerm,
      ...filters 
    }),
    { products: [], total: 0, totalPages: 1 }
  );

  const columns = [
    {
      key: "name",
      title: "Product",
      sortable: true,
      render: (value, product) => (
        <div className="flex items-center space-x-3">
          {product.images?.[0] ? (
            <img
              src={product.images[0].url}
              alt={product.name}
              className="w-10 h-10 rounded-lg object-cover"
            />
          ) : (
            <div className="w-10 h-10 bg-neutral-200 dark:bg-neutral-700 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-neutral-400" />
            </div>
          )}
          <div>
            <div className="font-medium text-neutral-900 dark:text-white">
              {product.name}
            </div>
            <div className="text-sm text-neutral-500 dark:text-neutral-400">
              {product.category}
            </div>
          </div>
        </div>
      )
    },
    {
      key: "price",
      title: "Price",
      sortable: true,
      render: (value) => `$${value.toFixed(2)}`
    },
    {
      key: "stock",
      title: "Stock",
      sortable: true,
      render: (value) => (
        <span className={`font-medium ${
          value > 10 ? "text-green-600" : value > 0 ? "text-orange-600" : "text-red-600"
        }`}>
          {value}
        </span>
      )
    },
    {
      key: "isActive",
      title: "Status",
      sortable: true,
      render: (value) => (
        <div className="flex items-center space-x-2">
          {value ? (
            <Eye className="w-4 h-4 text-green-500" />
          ) : (
            <EyeOff className="w-4 h-4 text-red-500" />
          )}
          <span className={value ? "text-green-600" : "text-red-600"}>
            {value ? "Active" : "Hidden"}
          </span>
        </div>
      )
    },
    {
      key: "createdAt",
      title: "Created",
      sortable: true,
      render: (value) => new Date(value).toLocaleDateString()
    }
  ];

  const actions = [
    {
      label: "Edit Product",
      icon: Edit,
      onClick: (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
      }
    },
    {
      label: "Delete Product", 
      icon: Trash2,
      onClick: async (product) => {
        if (window.confirm(`Delete ${product.name}?`)) {
          try {
            await adminApi.deleteProduct(product._id);
            await refetchProducts();
          } catch (error) {
            alert("Failed to delete product");
          }
        }
      }
    }
  ];

  const handleCreateProduct = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleSubmitProduct = async (productData) => {
    try {
      if (selectedProduct) {
        await adminApi.updateProduct(selectedProduct._id, productData);
      } else {
        await adminApi.createProduct(productData);
      }
      setIsModalOpen(false);
      await refetchProducts();
    } catch (error) {
      alert("Failed to save product");
    }
  };

  const filterOptions = [
    {
      key: "category",
      label: "Category",
      type: "text"
    },
    {
      key: "isActive", 
      label: "Status",
      type: "select",
      options: [
        { value: "true", label: "Active" },
        { value: "false", label: "Hidden" }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Product Management
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Manage your product catalog and inventory
          </p>
        </div>
        <button
          onClick={handleCreateProduct}
          className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Search and Filters */}
      <SearchBar
        onSearch={setSearchTerm}
        onFilter={setFilters}
        filters={filterOptions}
        placeholder="Search products by name or description..."
      />

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={productsData.products}
        loading={loading}
        searchable={false}
        actions={actions}
      />

      {/* Pagination */}
      {productsData.totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={productsData.totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Product Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedProduct ? "Edit Product" : "Create Product"}
        size="lg"
      >
        <ProductForm
          product={selectedProduct}
          onSubmit={handleSubmitProduct}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default Products;