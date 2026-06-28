# User Management Dashboard

A premium, minimalist black-and-white User Management Dashboard built with modern web technologies, featuring full CRUD functionality, pagination, search, sorting, and filters—integrated with JSONPlaceholder API.

## Key Features

- **Full CRUD Operations**: Create, Read, Update, Delete users with local state synchronization for a seamless experience
- **Responsive Pagination**: Navigate through user lists with configurable items per page (10, 25, 50, 100)
- **Multi-field Search & Filtering**: Search by name/email and filter by first name, last name, email, or department
- **Sorting**: Sort users by first name, last name, email, or department in ascending/descending order
- **Form Validation**: Robust client-side validation (required fields, email format regex)
- **Error Handling & Notifications**: Global Axios error handling and elegant toast notifications for user feedback
- **Premium Minimalist UI**: Sleek, professional black-and-white design theme

## Tech Stack

- **React 19**: Modern component-based architecture
- **TypeScript**: Type-safe code with no `any` types
- **Vite**: Lightning-fast development and build tooling
- **Tailwind CSS v4**: Utility-first CSS for rapid, consistent styling
- **Axios**: HTTP client for API communication
- **JSONPlaceholder**: Mock REST API for user data

## Architectural & Design Decisions

### Field Mapping from JSONPlaceholder
JSONPlaceholder's default user schema was mapped to our requirements as follows:
- `id`: Directly preserved as user ID
- `name`: Split into `firstName` (first word) and `lastName` (remaining words)
- `email`: Directly preserved
- `company.name`: Mapped to `department`

### Clean Code Principles
- **DRY (Don't Repeat Yourself)**: Centralized business logic in custom `useUserManagement` hook
- **Custom State Hooks**: Encapsulated all user management state and side effects in a reusable hook
- **TypeScript Abstractions**: Explicit, well-defined interfaces for all data shapes
- **Service Layer**: Separated API concerns into dedicated `userService`

## Setup & Run Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user_management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Visit the local URL provided in your terminal (typically `http://localhost:5174`)

### Available Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run linter

## Development Reflections & Future Improvements

### Challenges Faced
1. **Mock API Limitations**: JSONPlaceholder doesn't persist POST/PUT/DELETE changes across requests. We solved this by implementing optimistic local state updates to keep the UI consistent.
2. **Field Mapping Complexity**: Translating JSONPlaceholder's flat structure to our required fields required careful processing logic to handle edge cases (e.g., names with multiple words).

### Future Scalability
Given more time, we'd implement:
- **Unit & Integration Tests**: Comprehensive test coverage using Jest and React Testing Library
- **Server-Side Pagination**: Replace client-side pagination with true server-side pagination for handling large datasets
- **State Management Library**: Integrate Zustand or Jotai for more scalable state management as the app grows
- **Advanced Filtering**: Add date range filters, multi-select options, and saved filter presets
- **Accessibility Improvements**: Enhance keyboard navigation and screen reader support
- **Dark Mode Toggle**: Add user-configurable dark/light mode with persistent preferences

## Project Structure

```
user_management/
├── src/
│   ├── components/         # Reusable UI components
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API service layer
│   ├── types/             # TypeScript type definitions
│   ├── App.tsx            # Root component
│   └── main.tsx           # Application entry point
├── public/                # Static assets
├── index.html             # HTML template
├── package.json           # Dependencies & scripts
├── tsconfig.json          # TypeScript config
└── vite.config.ts         # Vite configuration
```
