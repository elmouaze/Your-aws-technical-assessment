# Frontend - React User Management UI

A modern, responsive Single Page Application (SPA) for user management built with React, TypeScript, and Vite. Features a clean UI with shadcn/ui components and seamless backend integration.

## 🏗️ Architecture

```
React SPA
├── Components (Presentational)
│   ├── Layout Components (Header, Layout)
│   ├── UI Components (shadcn/ui library)
│   └── User Components (UserCard, Modals, Dialogs)
├── Pages (Route-based views)
│   ├── UserList (Homepage)
│   └── UserDetails (Individual user view)
├── Services (API layer)
│   └── userService.ts (HTTP requests)
└── Types (TypeScript definitions)
    └── User.ts (Interfaces)
```

## 🚀 Tech Stack

- **React** (v18) - UI library for building interactive interfaces
- **TypeScript** (v5) - Static typing for JavaScript
- **Vite** (v5) - Next-generation frontend build tool
- **React Router** (v6) - Client-side routing
- **Tailwind CSS** (v3) - Utility-first CSS framework
- **shadcn/ui** - High-quality, accessible React components
- **Sonner** - Toast notifications
- **Lucide React** - Beautiful & consistent icons

## 📁 Directory Structure

```
frontend/
├── public/                    # Static assets
├── src/
│   ├── components/           # React components
│   │   ├── layout/          # Layout components
│   │   │   ├── Header.tsx   # App header with navigation
│   │   │   └── Layout.tsx   # Main layout wrapper
│   │   ├── ui/              # Reusable UI components (shadcn/ui)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── alert-dialog.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── toast.tsx
│   │   │   ├── toaster.tsx
│   │   │   ├── tooltip.tsx
│   │   │   ├── sonner.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   └── users/           # User-specific components
│   │       ├── UserCard.tsx         # User display card
│   │       ├── CreateUserModal.tsx  # New user form
│   │       └── DeleteUserDialog.tsx # Delete confirmation
│   ├── pages/               # Page components (routes)
│   │   ├── Index.tsx        # Homepage (redirects to UserList)
│   │   ├── UserList.tsx     # List all users with create
│   │   ├── UserDetails.tsx  # View/edit/delete single user
│   │   └── NotFound.tsx     # 404 error page
│   ├── services/            # API communication
│   │   └── userService.ts   # User CRUD operations
│   ├── types/               # TypeScript definitions
│   │   └── User.ts          # User interfaces
│   ├── hooks/               # Custom React hooks
│   │   ├── use-toast.ts     # Toast notification hook
│   │   └── use-mobile.tsx   # Mobile detection hook
│   ├── lib/                 # Utility functions
│   │   └── utils.ts         # Helper functions (cn, etc.)
│   ├── App.tsx              # Root component with router
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles (Tailwind)
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite config with API proxy
├── tailwind.config.ts       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
└── README.md                # This file
```

## 📦 Key Files Explained

### `src/services/userService.ts`
**Purpose**: Abstraction layer for backend API calls

**Functions**:
- `getAllUsers()` - Fetch all users
- `getUserById(id)` - Fetch single user
- `createUser(data)` - Create new user
- `updateUser(id, data)` - Update user
- `deleteUser(id)` - Delete user

**Example**:
```typescript
import { getAllUsers, createUser } from '@/services/userService';

// Fetch users
const users = await getAllUsers();

// Create user
const newUser = await createUser({
  firstname: 'Ahmed',
  lastname: 'Bennani',
  email: 'ahmed@example.com'
});
```

### `src/types/User.ts`
**Purpose**: TypeScript type definitions for type safety

**Interfaces**:
```typescript
interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  phone_number?: string;
  title?: string;
  bio?: string;
  createdAt?: string;
}

interface CreateUserPayload {
  firstname: string;
  lastname: string;
  email: string;
  phone_number?: string;
  title?: string;
  bio?: string;
}

interface UpdateUserPayload {
  firstname?: string;
  lastname?: string;
  email?: string;
  phone_number?: string;
  title?: string;
  bio?: string;
}
```

### `src/pages/UserList.tsx`
**Purpose**: Main page showing all users in a grid

**Features**:
- Responsive card grid layout
- "Create User" button with modal
- Click cards to navigate to details
- Loading and error states
- Empty state when no users

### `src/pages/UserDetails.tsx`
**Purpose**: Individual user view with edit/delete

**Features**:
- Inline editing of all fields
- Real-time validation
- Delete confirmation dialog
- Navigation back to list
- 404 handling for invalid IDs

### `src/components/users/UserCard.tsx`
**Purpose**: Reusable user display card

**Props**:
```typescript
interface UserCardProps {
  user: User;
  onClick?: () => void;
}
```

### `vite.config.ts`
**Purpose**: Vite configuration with API proxy

**Key Configuration**:
```typescript
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
});
```

This proxy forwards all `/api/*` requests to the backend (port 8000), avoiding CORS issues during development.

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Backend API running on port 8000

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Application runs at: **http://localhost:8080**

### 3. Build for Production
```bash
npm run build
```

Production files output to `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```

## 🎯 Features

### User List Page (`/`)
- **Grid Layout**: Responsive card grid (1-3 columns)
- **User Cards**: Display name, email, title, bio preview
- **Create Button**: Opens modal for new user creation
- **Navigation**: Click any card to view details
- **Empty State**: Friendly message when no users exist

### User Details Page (`/users/:id`)
- **View Mode**: Display all user information
- **Edit Mode**: Inline form for updating fields
- **Validation**: Real-time field validation
- **Delete**: Confirmation dialog before deletion
- **Navigation**: Back button to user list

### Create User Modal
- **Form Fields**: 
  - First Name (required)
  - Last Name (required)
  - Email (required, validated)
  - Phone Number (optional)
  - Title (optional)
  - Bio (optional, textarea)
- **Validation**: Client-side + server-side
- **Error Handling**: Toast notifications
- **Success**: Redirects to user list, shows toast

### Delete Confirmation
- **Two-step Process**: Confirm before deletion
- **Safety**: Prevents accidental deletions
- **Feedback**: Toast notification on success

## 🎨 UI Components (shadcn/ui)

All UI components are from shadcn/ui library, providing:
- **Accessibility**: WCAG compliant, keyboard navigation
- **Customization**: Full control via Tailwind classes
- **Type Safety**: TypeScript support
- **Consistency**: Unified design language

**Used Components**:
- `Button` - Primary actions
- `Card` - User display containers
- `Dialog` - Modal overlays
- `Input` - Text fields
- `Label` - Form labels
- `Textarea` - Multi-line input
- `AlertDialog` - Confirmation dialogs
- `Avatar` - User profile images
- `Toast` - Notifications
- `Tooltip` - Helper text

## 🧪 Testing

### Manual Testing
1. **Create User**: Fill form, submit, verify in list
2. **View User**: Click card, check details page
3. **Edit User**: Update fields, save, verify changes
4. **Delete User**: Click delete, confirm, verify removal
5. **Error Handling**: Invalid email, duplicate email, network errors

### Test URLs
- Homepage: http://localhost:8080/
- User List: http://localhost:8080/
- User Details: http://localhost:8080/users/1
- Invalid User: http://localhost:8080/users/999 (404)

## 🐛 Troubleshooting

### API Connection Issues
**Symptom**: "Failed to fetch users" error

**Solution**:
1. Ensure backend is running: `http://localhost:8000`
2. Check proxy in `vite.config.ts`
3. Verify CORS settings in backend

### Port Already in Use
```
Port 8080 is already in use
```

**Solution**:
```bash
lsof -ti:8080 | xargs kill -9
# Or change port in vite.config.ts
```

### Build Errors
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
**Solution**:
```bash
npm run type-check
```

## 🚀 Performance Optimizations

- **Code Splitting**: React Router lazy loading
- **Tree Shaking**: Vite removes unused code
- **Minification**: Production builds are minified
- **Asset Optimization**: Images/fonts optimized
- **Caching**: Service worker ready (PWA)

## 🎨 Styling Approach

### Tailwind CSS
Utility-first approach for rapid UI development:

```tsx
<Card className="hover:shadow-lg transition-shadow cursor-pointer">
  <CardHeader>
    <CardTitle className="text-xl font-semibold">
      {user.firstname} {user.lastname}
    </CardTitle>
  </CardHeader>
</Card>
```

### Component Variants
Using `class-variance-authority` (CVA):

```typescript
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
      },
    },
  }
);
```

## 📱 Responsive Design

**Breakpoints**:
- Mobile: < 640px (1 column)
- Tablet: 640px - 1024px (2 columns)
- Desktop: > 1024px (3 columns)

**Mobile-First Approach**:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Cards */}
</div>
```

## 🔒 Security Considerations

- **XSS Prevention**: React escapes output by default
- **CSRF**: Not needed for stateless JWT auth
- **Input Validation**: Client-side + server-side
- **Environment Variables**: Use `.env` for sensitive data

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [React Router](https://reactrouter.com/)

## 🎓 Learning Resources

**For Beginners**:
1. React basics: Component structure, props, state
2. TypeScript: Interfaces, types, generics
3. Hooks: useState, useEffect, custom hooks
4. Routing: React Router navigation

**Project Structure Best Practices**:
- Separation of concerns (components/pages/services)
- Reusable components
- Type safety with TypeScript
- API abstraction layer
- Error boundaries