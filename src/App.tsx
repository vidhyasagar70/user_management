import { useState } from 'react';
import { useUserManagement } from './hooks/useUserManagement';
import { Notification } from './components/Notification';
import { ActionBar } from './components/ActionBar';
import { UserTable } from './components/UserTable';
import { UserModal } from './components/UserModal';
import type { ProcessedUser } from './types/user';
import './App.css';

function App() {
  const {
    users,
    loading,
    error,
    currentPage,
    totalPages,
    itemsPerPage,
    searchQuery,
    filters,
    sortConfig,
    notification,
    setCurrentPage,
    setItemsPerPage,
    setSearchQuery,
    setFilters,
    handleSort,
    handleAddUser,
    handleEditUser,
    handleDeleteUser,
    clearNotification,
  } = useUserManagement();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editUser, setEditUser] = useState<ProcessedUser | null>(null);

  const openAddModal = () => {
    setEditUser(null);
    setIsModalOpen(true);
  };

  const openEditModal = (user: ProcessedUser) => {
    setEditUser(user);
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (data: {
    firstName: string;
    lastName: string;
    email: string;
    department: string;
  }) => {
    if (editUser) {
      return await handleEditUser(editUser.id, data);
    }
    return await handleAddUser(data);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      await handleDeleteUser(id);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">User Management Dashboard</h1>
          <p className="text-neutral-500 mt-2">Manage your users with ease</p>
        </div>

        {error && (
          <div className="bg-neutral-50 border border-neutral-200 text-neutral-900 px-6 py-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl border border-neutral-200">
          <div className="p-6">
            <ActionBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filters={filters}
              onFiltersChange={setFilters}
              onAddClick={openAddModal}
            />
            <UserTable
              users={users}
              loading={loading}
              sortConfig={sortConfig}
              onSort={handleSort}
              onEdit={openEditModal}
              onDelete={handleDelete}
              currentPage={currentPage}
              totalPages={totalPages}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={(count) => {
                setItemsPerPage(count);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>
      </div>

      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        editUser={editUser}
      />

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={clearNotification}
        />
      )}
    </div>
  );
}

export default App;
