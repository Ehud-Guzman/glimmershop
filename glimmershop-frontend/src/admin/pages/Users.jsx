import React, { useState, useEffect } from "react";
import { Edit, Trash2, UserPlus, Shield } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { SearchBar } from "../components/ui/SearchBar";
import { Pagination } from "../components/ui/Pagination";
import { Modal } from "../components/ui/Modal";
import { UserForm } from "../components/forms/UserForm";
import { useApi } from "../hooks/useApi";
import { adminApi } from "../services/adminApi";

const Users = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  // Map frontend filters to backend query
  const mappedFilters = {};
  if (filters.isActive === "true") mappedFilters.isDeleted = false;
  if (filters.isActive === "false") mappedFilters.isDeleted = true;
  if (filters.role) mappedFilters.role = filters.role;

  // Fetch users
  const { data: usersData, loading, error, execute: refetchUsers } = useApi(
    () =>
      adminApi.getUsers({
        page: currentPage,
        limit: 10, // optional, backend default
        search: searchTerm,
        ...mappedFilters,
      }),
    { users: [], total: 0, totalPages: 1 }
  );

  useEffect(() => {
    refetchUsers();
  }, [currentPage, searchTerm, filters]);

  const columns = [
    {
      key: "name",
      title: "User",
      render: (value, user) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
            {user.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <div className="font-medium text-neutral-900 dark:text-white">{user.name}</div>
            <div className="text-sm text-neutral-500 dark:text-neutral-400">{user.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      title: "Role",
      render: (value) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            value === "admin"
              ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
              : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
          }`}
        >
          {value === "admin" && <Shield className="w-3 h-3 mr-1" />}
          {value}
        </span>
      ),
    },
    {
      key: "isDeleted",
      title: "Status",
      render: (value) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            !value
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
          }`}
        >
          {!value ? "Active" : "Deleted"}
        </span>
      ),
    },
    {
      key: "createdAt",
      title: "Joined",
      render: (value) => new Date(value).toLocaleDateString(),
    },
  ];

  const actions = [
    {
      label: "Edit User",
      icon: Edit,
      onClick: (user) => {
        setSelectedUser(user);
        setIsModalOpen(true);
      },
    },
    {
      label: "Delete User",
      icon: Trash2,
      onClick: async (user) => {
        if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
          setActionLoading(user._id);
          try {
            await adminApi.deleteUser(user._id);
            await refetchUsers();
          } catch (error) {
            alert("Failed to delete user.");
          } finally {
            setActionLoading(null);
          }
        }
      },
    },
  ];

  const handleCreateUser = () => {
    setSelectedUser(null);
    setIsModalOpen(true);
  };

  const handleSubmitUser = async (userData) => {
    try {
      if (selectedUser) {
        await adminApi.updateUser(selectedUser._id, userData);
      } else {
        await adminApi.createUser(userData);
      }
      setIsModalOpen(false);
      await refetchUsers();
    } catch (error) {
      alert("Failed to save user.");
    }
  };

  const filterOptions = [
    {
      key: "role",
      label: "Role",
      type: "select",
      options: [
        { value: "user", label: "User" },
        { value: "admin", label: "Admin" },
      ],
    },
    {
      key: "isActive",
      label: "Status",
      type: "select",
      options: [
        { value: "true", label: "Active" },
        { value: "false", label: "Deleted" },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">User Management</h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Manage users, roles, and permissions
          </p>
        </div>
        <button
          onClick={handleCreateUser}
          className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center space-x-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add User</span>
        </button>
      </div>

      {/* Search & Filters */}
      <SearchBar
        onSearch={setSearchTerm}
        onFilter={setFilters}
        filters={filterOptions}
        placeholder="Search users by name or email..."
      />

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={usersData.users}
        loading={loading}
        searchable={false}
        actions={actions}
        selectable={true}
      />

      {/* Pagination */}
      {usersData.totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={usersData.totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* User Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedUser ? "Edit User" : "Create User"}
        size="md"
      >
        <UserForm user={selectedUser} onSubmit={handleSubmitUser} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default Users;
