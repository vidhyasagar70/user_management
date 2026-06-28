import type { ProcessedUser, SortConfig } from '../types/user';

interface UserTableProps {
  users: ProcessedUser[];
  loading: boolean;
  sortConfig: SortConfig;
  onSort: (key: 'firstName' | 'lastName' | 'email' | 'department') => void;
  onEdit: (user: ProcessedUser) => void;
  onDelete: (id: number) => Promise<void>;
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (count: number) => void;
}

const SortIcon = ({ column, sortConfig }: { column: 'firstName' | 'lastName' | 'email' | 'department'; sortConfig: SortConfig }) => {
  if (sortConfig.key !== column) return <span className="ml-1 opacity-30">↕</span>;
  return <span className="ml-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>;
};

export const UserTable = ({
  users,
  loading,
  sortConfig,
  onSort,
  onEdit,
  onDelete,
  currentPage,
  totalPages,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}: UserTableProps) => {
  const pageOptions = [10, 25, 50, 100];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-neutral-900 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="hidden md:block overflow-x-auto rounded-xl border border-neutral-200">
        <table className="w-full">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500">
                ID
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500 cursor-pointer hover:bg-neutral-100 select-none transition-colors"
                onClick={() => onSort('firstName')}
              >
                First Name <SortIcon column="firstName" sortConfig={sortConfig} />
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500 cursor-pointer hover:bg-neutral-100 select-none transition-colors"
                onClick={() => onSort('lastName')}
              >
                Last Name <SortIcon column="lastName" sortConfig={sortConfig} />
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Email
              </th>
              <th
                className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500 cursor-pointer hover:bg-neutral-100 select-none transition-colors"
                onClick={() => onSort('department')}
              >
                Department <SortIcon column="department" sortConfig={sortConfig} />
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-neutral-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                  {user.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900 font-medium">
                  {user.firstName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                  {user.lastName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                  {user.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                  {user.department}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                  <button
                    onClick={() => onEdit(user)}
                    className="text-neutral-900 hover:underline mr-4 font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(user.id)}
                    className="text-neutral-500 hover:text-neutral-900 font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden grid grid-cols-1 gap-4">
        {users.map((user) => (
          <div key={user.id} className="bg-white border border-neutral-200 rounded-xl p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="text-lg font-semibold text-neutral-900">
                  {user.firstName} {user.lastName}
                </div>
                <div className="text-sm text-neutral-500">ID: {user.id}</div>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="text-sm">
                <span className="text-neutral-500">Email:</span>
                <span className="ml-2 text-neutral-900">{user.email}</span>
              </div>
              <div className="text-sm">
                <span className="text-neutral-500">Department:</span>
                <span className="ml-2 text-neutral-900">{user.department}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => onEdit(user)}
                className="flex-1 px-3 py-2 bg-neutral-50 hover:bg-neutral-100 text-neutral-900 rounded-lg font-medium text-sm transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(user.id)}
                className="flex-1 px-3 py-2 border border-neutral-200 hover:border-neutral-900 hover:text-neutral-900 text-neutral-500 rounded-lg font-medium text-sm transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-neutral-50 rounded-xl p-4 border border-neutral-200">
        <div className="flex items-center gap-2">
          <span className="text-sm text-neutral-500">Show</span>
          <select
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            className="px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-black focus:border-black"
          >
            {pageOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <span className="text-sm text-neutral-500">per page</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-white border border-neutral-200 rounded-lg text-sm font-medium hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <span className="text-sm text-neutral-500">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-4 py-2 bg-white border border-neutral-200 rounded-lg text-sm font-medium hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
