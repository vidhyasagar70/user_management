import { useState, useEffect, useMemo, useCallback } from 'react';
import { userService } from '../services/userService';
import type { User, ProcessedUser, UserFilters, SortConfig } from '../types/user';

const processUser = (user: User): ProcessedUser => {
  const [firstName, ...lastNameParts] = user.name.split(' ');
  return {
    id: user.id,
    firstName: firstName || '',
    lastName: lastNameParts.join(' ') || '',
    email: user.email,
    department: user.company.name,
    originalUser: user,
  };
};

export const useUserManagement = () => {
  const [users, setUsers] = useState<ProcessedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<UserFilters>({});
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'firstName', direction: 'asc' });
  const [notification, setNotification] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const rawUsers = await userService.getAllUsers();
      const processedUsers = rawUsers.map(processUser);
      setUsers(processedUsers);
    } catch (err) {
      setError('Failed to fetch users. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (user) =>
          `${user.firstName} ${user.lastName}`.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query)
      );
    }

    if (filters.firstName) {
      result = result.filter((user) =>
        user.firstName.toLowerCase().includes(filters.firstName!.toLowerCase())
      );
    }
    if (filters.lastName) {
      result = result.filter((user) =>
        user.lastName.toLowerCase().includes(filters.lastName!.toLowerCase())
      );
    }
    if (filters.email) {
      result = result.filter((user) =>
        user.email.toLowerCase().includes(filters.email!.toLowerCase())
      );
    }
    if (filters.department) {
      result = result.filter((user) =>
        user.department.toLowerCase().includes(filters.department!.toLowerCase())
      );
    }

    result.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      let comparison = 0;
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        comparison = aValue.toLowerCase().localeCompare(bValue.toLowerCase());
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        comparison = aValue - bValue;
      }
      
      return sortConfig.direction === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [users, searchQuery, filters, sortConfig]);

  const totalPages = Math.ceil(filteredAndSortedUsers.length / itemsPerPage);
  const currentUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedUsers.slice(start, start + itemsPerPage);
  }, [filteredAndSortedUsers, currentPage, itemsPerPage]);

  const handleSort = (key: 'firstName' | 'lastName' | 'email' | 'department') => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleAddUser = async (userData: {
    firstName: string;
    lastName: string;
    email: string;
    department: string;
  }) => {
    try {
      const newUser = await userService.createUser({
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        company: { name: userData.department },
      });
      const processedNewUser = processUser({
        ...newUser,
        id: Date.now(),
        address: {
          street: '',
          suite: '',
          city: '',
          zipcode: '',
          geo: { lat: '', lng: '' },
        },
        phone: '',
        website: '',
        username: '',
      });
      setUsers((prev) => [...prev, processedNewUser]);
      setNotification({ message: 'User added successfully!', type: 'success' });
      return true;
    } catch (err) {
      setNotification({ message: 'Failed to add user. Please try again.', type: 'error' });
      return false;
    }
  };

  const handleEditUser = async (
    id: number,
    userData: {
      firstName: string;
      lastName: string;
      email: string;
      department: string;
    }
  ) => {
    try {
      await userService.updateUser(id, {
        name: `${userData.firstName} ${userData.lastName}`,
        email: userData.email,
        company: { name: userData.department },
      });
      setUsers((prev) =>
        prev.map((user) =>
          user.id === id
            ? {
                ...user,
                firstName: userData.firstName,
                lastName: userData.lastName,
                email: userData.email,
                department: userData.department,
              }
            : user
        )
      );
      setNotification({ message: 'User updated successfully!', type: 'success' });
      return true;
    } catch (err) {
      setNotification({ message: 'Failed to update user. Please try again.', type: 'error' });
      return false;
    }
  };

  const handleDeleteUser = async (id: number) => {
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
      setNotification({ message: 'User deleted successfully!', type: 'success' });
      return true;
    } catch (err) {
      setNotification({ message: 'Failed to delete user. Please try again.', type: 'error' });
      return false;
    }
  };

  const clearNotification = () => setNotification(null);

  return {
    users: currentUsers,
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
    fetchUsers,
  };
};
