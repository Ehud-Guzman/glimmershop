import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, User, Settings, Package, ShoppingCart } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { SearchBar } from "../components/ui/SearchBar";
import { Pagination } from "../components/ui/Pagination";
import { useApi } from "../hooks/useApi";
import { adminApi } from "../services/adminApi";

const Logs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  const { data: logsData, loading } = useApi(
    () => adminApi.getLogs({ 
      page: currentPage,
      search: searchTerm,
      ...filters 
    }),
    { logs: [], total: 0, totalPages: 1 }
  );

  const getActionIcon = (action) => {
    const icons = {
      "CREATED_ORDER": ShoppingCart,
      "UPDATED_ORDER_STATUS": ShoppingCart,
      "UPDATED_PROFILE": User,
      "UPDATED_USER": User,
      "DELETED_USER": User,
      "CREATED_PRODUCT": Package,
      "UPDATED_PRODUCT": Package,
      "DELETED_PRODUCT": Package,
      "ADDED_ITEM_TO_CART": ShoppingCart
    };
    return icons[action] || Settings;
  };

  const getActionColor = (action) => {
    const colors = {
      "CREATED_ORDER": "text-green-500",
      "UPDATED_ORDER_STATUS": "text-blue-500", 
      "UPDATED_PROFILE": "text-purple-500",
      "UPDATED_USER": "text-orange-500",
      "DELETED_USER": "text-red-500",
      "CREATED_PRODUCT": "text-green-500",
      "UPDATED_PRODUCT": "text-blue-500",
      "DELETED_PRODUCT": "text-red-500"
    };
    return colors[action] || "text-neutral-500";
  };

  const formatAction = (action) => {
    return action.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  const columns = [
    {
      key: "action",
      title: "Action",
      sortable: true,
      render: (value) => {
        const Icon = getActionIcon(value);
        return (
          <div className="flex items-center space-x-2">
            <Icon className={`w-4 h-4 ${getActionColor(value)}`} />
            <span className="font-medium text-neutral-900 dark:text-white">
              {formatAction(value)}
            </span>
          </div>
        );
      }
    },
    {
      key: "actor",
      title: "User",
      sortable: true,
      render: (value) => (
        <div>
          <div className="font-medium text-neutral-900 dark:text-white">
            {value?.name || "System"}
          </div>
          <div className="text-sm text-neutral-500 dark:text-neutral-400">
            {value?.email || "system"}
          </div>
        </div>
      )
    },
    {
      key: "target",
      title: "Target",
      sortable: true,
      render: (value) => value?.name || value?.email || "N/A"
    },
    {
      key: "metadata",
      title: "Details",
      render: (value) => (
        <div className="text-sm text-neutral-600 dark:text-neutral-400">
          {value ? JSON.stringify(value) : "No additional details"}
        </div>
      )
    },
    {
      key: "createdAt",
      title: "Time",
      sortable: true,
      render: (value) => new Date(value).toLocaleString()
    }
  ];

  const filterOptions = [
    {
      key: "action",
      label: "Action Type",
      type: "select",
      options: [
        { value: "CREATED_ORDER", label: "Created Order" },
        { value: "UPDATED_ORDER_STATUS", label: "Updated Order" },
        { value: "UPDATED_USER", label: "Updated User" },
        { value: "CREATED_PRODUCT", label: "Created Product" }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Activity Logs
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Monitor all system activities and user actions
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <SearchBar
        onSearch={setSearchTerm}
        onFilter={setFilters}
        filters={filterOptions}
        placeholder="Search logs..."
      />

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={logsData.logs}
        loading={loading}
        searchable={false}
      />

      {/* Pagination */}
      {logsData.totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={logsData.totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default Logs;