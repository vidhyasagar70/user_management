import { useState } from 'react';
import type { UserFilters } from '../types/user';

interface ActionBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: UserFilters;
  onFiltersChange: (filters: UserFilters) => void;
  onAddClick: () => void;
}

export const ActionBar = ({
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
  onAddClick,
}: ActionBarProps) => {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex-1 w-full sm:w-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full sm:w-80 px-4 py-3 pl-10 border border-neutral-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
            />
            
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-3 bg-neutral-50 hover:bg-neutral-100 text-neutral-900 rounded-xl font-medium transition-colors border border-neutral-200"
          >
            Filters
          </button>
          <button
            onClick={onAddClick}
            className="px-4 py-3 bg-black hover:bg-neutral-800 text-white rounded-xl font-medium transition-colors"
          >
            + Add User
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="mt-4 p-6 bg-neutral-50 rounded-xl border border-neutral-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                First Name
              </label>
              <input
                type="text"
                value={filters.firstName || ''}
                onChange={(e) =>
                  onFiltersChange({ ...filters, firstName: e.target.value || undefined })
                }
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Last Name
              </label>
              <input
                type="text"
                value={filters.lastName || ''}
                onChange={(e) =>
                  onFiltersChange({ ...filters, lastName: e.target.value || undefined })
                }
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Email
              </label>
              <input
                type="text"
                value={filters.email || ''}
                onChange={(e) =>
                  onFiltersChange({ ...filters, email: e.target.value || undefined })
                }
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">
                Department
              </label>
              <input
                type="text"
                value={filters.department || ''}
                onChange={(e) =>
                  onFiltersChange({ ...filters, department: e.target.value || undefined })
                }
                className="w-full px-3 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-all"
              />
            </div>
          </div>
          <button
            onClick={() => onFiltersChange({})}
            className="mt-4 text-sm text-neutral-500 hover:text-neutral-900 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};
