# Implementation Guide - RBAC Portal

## Overview
This document provides a detailed guide for understanding and extending the RBAC portal implementation.

## Architecture

### 1. Authentication Flow

```
User Login Page
    ↓
Enter credentials + select LOB
    ↓
AuthContext.login() called
    ↓
User object created with role & LOBs
    ↓
Redirect to /dashboard/gallery
```

### 2. Role-Based Access Control

#### LOB Manager
- Has access to multiple LOBs
- Can switch between LOBs
- Access to Team Management page
- See additional team management features

#### End User
- Access to single LOB
- Can only view Gallery and Analytics
- No access to Team Management
- Limited to assigned LOB only

### 3. Context Management

The `AuthContext` provides:
```typescript
{
  user: User | null,
  login: (email, password, lob) => void,
  logout: () => void,
  selectLob: (lob) => void
}
```

### Route Protection Pattern

```typescript
useEffect(() => {
  if (!user) {
    router.push('/login')
  }
  if (user?.role !== 'lob_manager') {
    router.push('/dashboard/gallery')  // Redirect non-managers
  }
}, [user, router])
```

## Component Structure

### Page Components

#### `/login`
- **Purpose**: User authentication
- **Features**:
  - Email/Password input
  - LOB dropdown selector
  - Form validation
  - Demo mode info
- **Connects to**: AuthContext.login()

#### `/dashboard/gallery`
- **Purpose**: Browse visualizations
- **Features**:
  - Date range filter (mandatory)
  - Pincode filter (optional)
  - Product color swatches
  - Download PDF button
  - Pagination
- **Data**: mockVisualizations array

#### `/dashboard/analytics`
- **Purpose**: View analytics and reports
- **Features**:
  - Tabs for Interiors/Exteriors
  - Color/texture statistics
  - Line chart (total visualizations)
  - Customer prompts list
  - Pincode analytics table
- **Data**: chartData, prompts, pincodeData arrays

#### `/dashboard/team`
- **Purpose**: Manage team members (LOB Manager only)
- **Features**:
  - Team member cards
  - Edit/remove options
  - Team statistics
  - Add member button
- **Protection**: Role check enforces LOB Manager only
- **Data**: mockTeamMembers array

#### `/dashboard/settings`
- **Purpose**: User preferences
- **Features**:
  - View account info
  - Change password
  - Notification preferences
  - Display user role/LOBs

### Layout Components

#### `/dashboard/layout.tsx`
- **Purpose**: Main dashboard shell
- **Contains**:
  - Sidebar with navigation
  - Top header with LOB selector
  - User profile section
  - Logout button
- **Route Protection**: Redirects to login if no user
- **Role-Aware**: Shows/hides Team menu based on role

## Styling System

### Design Tokens
```css
/* Primary Colors */
--primary: teal-600 (#0d9488)
--primary-light: teal-100
--primary-dark: teal-700

/* Neutrals */
--slate-50, --slate-100, ..., --slate-900

/* Semantic */
--success: green-600
--warning: yellow-600
--danger: red-600
```

### Tailwind Utility Classes
- **Spacing**: `p-4`, `gap-6`, `mb-2`
- **Typography**: `text-sm`, `font-semibold`, `leading-relaxed`
- **Layout**: `flex`, `grid`, `grid-cols-3`
- **Colors**: `bg-teal-600`, `text-slate-900`
- **Effects**: `shadow-sm`, `rounded-lg`, `border`

## State Management

### Local Component State
```typescript
const [currentPage, setCurrentPage] = useState(1)
const [dateRange, setDateRange] = useState('oct-2023')
```

### Global Context State
```typescript
const { user, login, logout, selectLob } = useAuth()
```

### Pattern
- **Local**: Form inputs, UI state, pagination
- **Global**: User info, authentication, permissions

## Adding New Features

### Add a New Page

1. **Create file** at `/app/dashboard/[feature]/page.tsx`
2. **Add to navigation** in `/app/dashboard/layout.tsx`
3. **Protect if needed**:
```typescript
useEffect(() => {
  if (user?.role !== 'required_role') {
    router.push('/dashboard/gallery')
  }
}, [user, router])
```

### Add New LOB

Edit `/app/login/page.tsx`:
```typescript
const lobs = ['BHPS', 'APPS', '4 PICS', 'NEW_LOB']
```

### Extend User Model

Edit `/app/context/AuthContext.tsx`:
```typescript
export interface User {
  id: string
  email: string
  role: UserRole
  lobs: string[]
  selectedLob: string
  // Add new fields
  department?: string
  permissions?: string[]
}
```

### Connect to Real API

In `AuthContext.login()`:
```typescript
const login = async (email: string, password: string, lob: string) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, lob })
  })
  const user = await response.json()
  setUser(user)
}
```

## Mock Data Structure

### VisualizationCard
```typescript
{
  id: string
  inputImage: string
  outputImage: string
  productsUsed: Array<{
    sku: string
    name: string
    type: string
    color: string
  }>
}
```

### Team Member
```typescript
{
  id: string
  name: string
  email: string
  role: string
  lob: string
  status: 'Active' | 'Inactive'
}
```

## Common Patterns

### Protected Component
```typescript
'use client'
import { useAuth } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'

export default function ProtectedPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user || user.role !== 'required_role') {
      router.push('/login')
    }
  }, [user, router])

  return <div>{/* content */}</div>
}
```

### Form with Validation
```typescript
const [formData, setFormData] = useState({...})

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  if (validate(formData)) {
    // Submit
  }
}

<form onSubmit={handleSubmit}>
  {/* inputs */}
</form>
```

### Responsive Grid
```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {items.map((item) => (/* card */))}
</div>
```

## Testing the Application

### Test Login
1. Go to `/login`
2. Enter email: `manager@example.com`
3. Password: any value
4. Select LOB
5. Click Login

### Verify LOB Manager Features
- Should see "Team" in sidebar
- Can access `/dashboard/team`

### Verify End User Features
- Enter email: `user@example.com`
- Should NOT see "Team" in sidebar
- Accessing `/dashboard/team` redirects to gallery

### Test Gallery
- Filter by date range
- Optionally enter pincode
- Verify pagination works
- Click "Download PDF" (demo only)

### Test Analytics
- Switch between Interiors/Exteriors tabs
- View various charts and statistics
- Scroll through tables

## Performance Considerations

1. **Image Loading**: Gallery uses placeholder images, optimize with Next.js Image
2. **Data Fetching**: Mock data should be replaced with API calls
3. **Pagination**: Implements client-side, consider server-side for large datasets
4. **Charts**: Recharts is lightweight, monitor performance with many data points

## Security Notes

⚠️ **Important**: This is a UI-only prototype. For production:

1. **Never store passwords in state**
2. **Use secure authentication** (OAuth, JWT, etc.)
3. **Implement proper authorization** on backend
4. **Validate all user input** on server
5. **Use HTTPS** for all communications
6. **Implement CSRF protection**
7. **Add rate limiting** for login attempts
8. **Encrypt sensitive data** in transit

## Troubleshooting

### Page not loading after login
- Check browser console for errors
- Verify AuthProvider wraps app in layout.tsx
- Check route path is correct

### LOB selector not working
- Verify Select component from shadcn/ui is imported
- Check selectLob function in AuthContext

### Sidebar icons not showing
- Verify lucide-react is installed
- Check icon imports are correct
- Inspect console for missing icon warnings

## Next Steps

1. **API Integration**: Connect to real backend
2. **Database**: Implement persistent storage
3. **Authentication**: Use proper auth system
4. **Real Data**: Replace mock data with actual data
5. **Testing**: Add unit and integration tests
6. **Deployment**: Deploy to production environment
