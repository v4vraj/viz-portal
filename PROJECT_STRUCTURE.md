# Project Structure Overview

## Complete File Organization

```
v0-project/
├── app/
│   ├── context/
│   │   └── AuthContext.tsx              ✨ Core authentication & RBAC logic
│   │                                       - User interface definition
│   │                                       - Login/logout functions
│   │                                       - LOB selection
│   │                                       - useAuth hook
│   │
│   ├── login/
│   │   └── page.tsx                     🔐 Login page
│   │                                       - Email/password input
│   │                                       - LOB dropdown selector
│   │                                       - Demo credentials info
│   │                                       - Decorative globe imagery
│   │
│   ├── dashboard/
│   │   ├── layout.tsx                   🎨 Dashboard main shell
│   │   │                                   - Sidebar navigation
│   │   │                                   - Top header
│   │   │                                   - LOB selector dropdown
│   │   │                                   - User profile section
│   │   │                                   - Route protection
│   │   │
│   │   ├── gallery/
│   │   │   └── page.tsx                 🖼️ Visualization gallery
│   │   │                                   - 3-column grid layout
│   │   │                                   - Date range filter (mandatory)
│   │   │                                   - Pincode filter (optional)
│   │   │                                   - Product color swatches
│   │   │                                   - SKU information
│   │   │                                   - Download PDF buttons
│   │   │                                   - Pagination
│   │   │
│   │   ├── analytics/
│   │   │   └── page.tsx                 📊 Analytics dashboard
│   │   │                                   - Interiors/Exteriors tabs
│   │   │                                   - Color swatches display
│   │   │                                   - Texture samples grid
│   │   │                                   - Wallpaper preview
│   │   │                                   - Line chart (visualizations trend)
│   │   │                                   - Customer prompts list
│   │   │                                   - Pincode analytics table
│   │   │
│   │   ├── team/
│   │   │   └── page.tsx                 👥 Team management
│   │   │                                   - ⚠️ LOB Manager only
│   │   │                                   - Team member cards
│   │   │                                   - Add/Edit/Remove members
│   │   │                                   - Team statistics
│   │   │                                   - Status indicators
│   │   │
│   │   └── settings/
│   │       └── page.tsx                 ⚙️ User settings
│   │                                       - Account information
│   │                                       - Password change
│   │                                       - Notification preferences
│   │                                       - Display user role/LOBs
│   │
│   ├── layout.tsx                       📄 Root layout
│   │                                       - AuthProvider wrapper
│   │                                       - Metadata
│   │                                       - Global styles
│   │                                       - Analytics setup
│   │
│   ├── page.tsx                         🚀 Home page redirect
│   │                                       - Routes to /login if not auth
│   │                                       - Routes to /dashboard if auth
│   │
│   └── globals.css                      🎨 Global styles
│                                           - Design tokens
│                                           - Tailwind directives
│                                           - Color variables
│
├── components/
│   └── ui/                              🧩 Pre-built shadcn components
│       ├── button.tsx
│       ├── input.tsx
│       ├── select.tsx
│       ├── card.tsx
│       ├── tabs.tsx
│       └── ... (other UI components)
│
├── hooks/
│   ├── use-mobile.tsx
│   └── use-toast.ts
│
├── lib/
│   └── utils.ts                         🔧 Utility functions (cn for Tailwind)
│
├── public/                              📸 Static assets
│   ├── icon.svg
│   ├── icon-light-32x32.png
│   ├── icon-dark-32x32.png
│   └── apple-icon.png
│
├── styles/                              🎨 Additional styles
│
├── node_modules/                        📦 Dependencies (auto-generated)
│
├── .gitignore
├── .next/                               (Build output)
│
├── package.json                         📋 Project configuration
│   ├── Scripts: dev, build, start, lint
│   ├── Dependencies: React, Next.js, Tailwind, Radix UI, shadcn, etc.
│
├── tsconfig.json                        📘 TypeScript configuration
├── tailwind.config.ts                   🎨 Tailwind CSS config
├── postcss.config.mjs                   ⚙️ PostCSS config
├── next.config.mjs                      ⚙️ Next.js config
├── components.json                      🧩 shadcn components config
│
├── README.md                            📖 Project documentation
├── IMPLEMENTATION_GUIDE.md              🛠️ Technical implementation guide
└── PROJECT_STRUCTURE.md                 📁 This file


```

## Key Files by Purpose

### Authentication & Authorization
- `app/context/AuthContext.tsx` - Central auth state and role management

### Pages
- `app/login/page.tsx` - Entry point for users
- `app/dashboard/gallery/page.tsx` - Main feature page
- `app/dashboard/analytics/page.tsx` - Reports and statistics
- `app/dashboard/team/page.tsx` - Admin-only team management
- `app/dashboard/settings/page.tsx` - User preferences

### Layouts
- `app/layout.tsx` - Root layout with AuthProvider
- `app/dashboard/layout.tsx` - Dashboard shell with sidebar

### Styling
- `app/globals.css` - Global styles and design tokens
- `tailwind.config.ts` - Tailwind customization
- `postcss.config.mjs` - CSS processing

### Configuration
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript settings
- `next.config.mjs` - Next.js settings
- `components.json` - shadcn/ui configuration

## Technology Stack Location

### React & Next.js
- Entry point: `app/layout.tsx`
- Router config: `next.config.mjs`
- App Router setup: `app/` directory structure

### Authentication
- Context: `app/context/AuthContext.tsx`
- Login page: `app/login/page.tsx`
- Protected routes: `app/dashboard/layout.tsx`

### UI Components
- shadcn/ui: `components/ui/`
- Radix UI: Via shadcn (installed in dependencies)
- Lucide icons: Used throughout pages

### Styling
- Tailwind CSS: `globals.css` + class usage
- Design system: CSS variables in `globals.css`

### State Management
- Context API: `AuthContext.tsx`
- React Hooks: Throughout component files

### Charts & Data Visualization
- Recharts: Used in `analytics/page.tsx`

## File Size Overview

| File | Lines | Purpose |
|------|-------|---------|
| AuthContext.tsx | ~65 | Auth logic |
| login/page.tsx | ~140 | Login UI |
| dashboard/layout.tsx | ~160 | Dashboard shell |
| gallery/page.tsx | ~195 | Gallery UI |
| analytics/page.tsx | ~235 | Analytics UI |
| team/page.tsx | ~140 | Team management |
| settings/page.tsx | ~190 | Settings UI |
| layout.tsx | ~30 | Root layout |
| page.tsx | ~20 | Home redirect |

## Import Structure

### Context Usage
```typescript
import { useAuth } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'
```

### Components
```typescript
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
```

### Icons
```typescript
import { LogOut, User, Settings } from 'lucide-react'
```

### Charts
```typescript
import { LineChart, Line, ... } from 'recharts'
```

## URL Routes

```
/ (root)                    → Redirect to /login or /dashboard
/login                      → Login page
/dashboard                  → Redirect to gallery
/dashboard/gallery          → Visualization gallery
/dashboard/analytics        → Analytics dashboard
/dashboard/team             → Team management (LOB Manager only)
/dashboard/settings         → Settings page
```

## Environment & Dependencies

### Key Dependencies
- `next`: ^16.2.6
- `react`: ^19
- `tailwindcss`: ^4.2.0
- `@radix-ui/*`: UI primitives
- `recharts`: Data visualization
- `lucide-react`: Icons
- `zod`: Schema validation (ready to use)

### Dev Dependencies
- `typescript`: Type checking
- `postcss`: CSS processing
- `autoprefixer`: CSS compatibility

## Data Flow

```
User visits /
    ↓
AuthContext checks if user exists
    ↓
If yes → /dashboard/gallery
If no  → /login
    ↓
User enters credentials + LOB
    ↓
AuthContext.login() updates state
    ↓
Redirect to /dashboard/gallery
    ↓
Dashboard layout provides sidebar + header
    ↓
Page content displayed
```

## Component Hierarchy

```
RootLayout (layout.tsx)
└── AuthProvider
    ├── LoginPage (on /login)
    └── DashboardLayout (on /dashboard/*)
        ├── Sidebar
        │   └── Navigation Icons
        ├── Header
        │   ├── Title
        │   ├── LOB Selector
        │   └── User Profile
        └── Main Content
            ├── GalleryPage
            ├── AnalyticsPage
            ├── TeamPage (protected)
            └── SettingsPage
```

## Best Practices Implemented

✅ **Modular Structure**: Pages, components, context separated
✅ **Type Safety**: TypeScript throughout
✅ **Authentication**: Context-based RBAC
✅ **Protected Routes**: Role-based access control
✅ **Responsive Design**: Mobile-first Tailwind
✅ **Component Reusability**: shadcn/ui components
✅ **Accessibility**: Semantic HTML, ARIA where needed
✅ **Performance**: Lazy loading ready, optimized components
✅ **Maintainability**: Clear naming, documented structure
✅ **Scalability**: Ready for API integration

## Extension Points

### To Add New Features
1. Create new page in `app/dashboard/feature/page.tsx`
2. Add route protection if needed
3. Add navigation icon in `dashboard/layout.tsx`
4. Use existing components and patterns

### To Connect Real API
1. Update `AuthContext.tsx` login method
2. Create API route handlers in `app/api/`
3. Update mock data with real API calls
4. Add error handling and loading states

### To Add More Roles
1. Extend `UserRole` type in `AuthContext.tsx`
2. Update login logic for new role detection
3. Create role-specific components
4. Add route protection for new roles
