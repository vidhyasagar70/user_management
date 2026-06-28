import { useState, useEffect } from 'react';
import type { ProcessedUser } from '../types/user';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    firstName: string;
    lastName: string;
    email: string;
    department: string;
  }) => Promise<boolean>;
  editUser?: ProcessedUser | null;
}

export const UserModal = ({ isOpen, onClose, onSubmit, editUser }: UserModalProps) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editUser) {
      setFormData({
        firstName: editUser.firstName,
        lastName: editUser.lastName,
        email: editUser.email,
        department: editUser.department,
      });
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        department: '',
      });
    }
    setErrors({});
  }, [editUser]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const success = await onSubmit(formData);
    setIsSubmitting(false);

    if (success) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 p-4">
      <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-neutral-200">
        <div className="p-6 border-b border-neutral-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-neutral-900">
            {editUser ? 'Edit User' : 'Add New User'}
          </h2>
          <button
            onClick={onClose}
            className="text-neutral-500 hover:text-neutral-900 text-2xl"
            disabled={isSubmitting}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-2">
              First Name *
            </label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all ${
                errors.firstName ? 'border-neutral-900' : 'border-neutral-200'
              }`}
              disabled={isSubmitting}
            />
            {errors.firstName && (
              <p className="text-neutral-500 text-sm mt-2">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-2">
              Last Name *
            </label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all ${
                errors.lastName ? 'border-neutral-900' : 'border-neutral-200'
              }`}
              disabled={isSubmitting}
            />
            {errors.lastName && (
              <p className="text-neutral-500 text-sm mt-2">{errors.lastName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-2">
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all ${
                errors.email ? 'border-neutral-900' : 'border-neutral-200'
              }`}
              disabled={isSubmitting}
            />
            {errors.email && (
              <p className="text-neutral-500 text-sm mt-2">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-2">
              Department *
            </label>
            <input
              type="text"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all ${
                errors.department ? 'border-neutral-900' : 'border-neutral-200'
              }`}
              disabled={isSubmitting}
            />
            {errors.department && (
              <p className="text-neutral-500 text-sm mt-2">{errors.department}</p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-neutral-50 hover:bg-neutral-100 text-neutral-900 rounded-lg font-medium transition-colors border border-neutral-200"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-black hover:bg-neutral-800 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Saving...'
                : editUser
                ? 'Update User'
                : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
