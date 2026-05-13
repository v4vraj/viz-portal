# AsianPaints Reporting Portal - RBAC Application

A comprehensive Role-Based Access Control (RBAC) web application built with Next.js and React for managing visualization galleries and analytics dashboards.

## Features

### 🔐 Authentication & Authorization
- **Login System**: Secure authentication with Line of Business (LOB) selection
- **Two User Roles**:
  - **LOB Manager**: Can manage multiple lines of business with team management capabilities
  - **End User**: Access to visualization galleries and analytics for assigned LOB
- **Dynamic Dashboard**: Content and features adapt based on user role

### 📊 Core Features

#### 1. **Visualization Gallery** (`/dashboard/gallery`)
- Browse visualization cards with input/output images
- View products used (shades, textures, wallpapers) with color swatches
- Filter by date range (mandatory, max 1 month)
- Optional pincode filtering
- Download PDF functionality
- Pagination with custom styling

#### 2. **Analytics Dashboard** (`/dashboard/analytics`)
- **Interiors & Exteriors Tabs**: Separate analytics for each category
- **Top Statistics**:
  - Top 10 Shades used in visualizations
  - Top 10 Textures used
  - Top 10 Wallpapers used
- **Charts & Metrics**:
  - Total visualizations timeline (line chart)
  - Latest 10 customer prompts
  - Top 10 pincodes with visualization counts
- Interactive tabs and responsive design

#### 3. **Team Management** (`/dashboard/team`) - LOB Manager Only
- Manage team members across lines of business
- View team member roles and assigned LOBs
- Add/remove/edit team members
- Team statistics overview
- Role-based access control enforced

#### 4. **Settings** (`/dashboard/settings`)
- Account information view
- Password change functionality
- Notification preferences
- Display user role and assigned LOBs

### 🎨 UI/UX Design
- **Clean, Professional Layout**: Inspired by the provided design mockups
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Sidebar Navigation**: Icon-based navigation with hover states
- **Color Scheme**: Teal/cyan primary colors with neutral grays
- **Accessibility**: Semantic HTML and proper ARIA attributes

## Project Structure

```
app/
├── context/
│   └── AuthContext.tsx          # Authentication & role management
├── login/
│   └── page.tsx                 # Login page with LOB selector
├── dashboard/
│   ├── layout.tsx               # Dashboard layout with sidebar
│   ├── gallery/
│   │   └── page.tsx             # Visualization gallery
│   ├── analytics/
│   │   └── page.tsx             # Analytics dashboard
│   ├── team/
│   │   └── page.tsx             # Team management (LOB Manager only)
│   └── settings/
│       └── page.tsx             # User settings
├── layout.tsx                   # Root layout with provider
└── page.tsx                     # Root redirect page
```

## Getting Started

### Installation
```bash
npm install
# or
pnpm install
```

### Running the Development Server
```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials
- **LOB Manager**: Use email containing "manager" (e.g., `manager@example.com`)
- **End User**: Use any other email format
- **Password**: Any value (demo authentication)
- **LOB**: Select from dropdown

## Technical Stack

### Frontend Framework
- **Next.js 16.2.6**: React framework with App Router
- **React 19**: Latest React version
- **TypeScript**: Type-safe development

### UI Components & Styling
- **Tailwind CSS 4.2**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives
- **Shadcn/ui**: Pre-built component library
- **Lucide React**: Icon library
- **Recharts**: Chart visualization library

### State Management
- **React Context API**: For authentication and user state
- **React Hooks**: For component state management

## Key Components

### AuthContext
Manages:
- User authentication state
- Role-based access control
- Line of Business (LOB) selection
- Login/logout functionality

```typescript
interface User {
  id: string
  email: string
  role: 'lob_manager' | 'end_user'
  lobs: string[]           // Lines of Business
  selectedLob: string      // Currently selected LOB
}
```

### Protected Routes
- Dashboard routes redirect to login if not authenticated
- Team management page accessible only to LOB Managers
- Role-based UI elements render conditionally

## Features in Detail

### Login Page
- Professional design with decorative globe imagery
- Three form fields: Email, Password, LOB Selector
- Real-time validation
- Demo mode for testing

### Dashboard Layout
- **Sidebar Navigation**:
  - Gallery
  - Analytics
  - Team (LOB Manager only)
  - Settings
- **Top Header**:
  - Current dashboard title
  - LOB selector
  - User profile card
  - Logout button

### Visualization Gallery
- 3-column responsive grid
- Each card contains:
  - Input/output image previews
  - Product color swatches
  - SKU codes and product details
  - Download PDF button
- Filters: Date range (mandatory), Pincode (optional)
- Pagination with numbered pages

### Analytics Dashboard
- Tab-based interface (Interiors/Exteriors)
- Visual grid showing product colors/textures
- Line chart for visualization trends
- List of latest customer prompts
- Table of top pincodes with statistics

## Customization

### Adding New LOBs
Edit the LOB list in `/app/login/page.tsx`:
```typescript
const lobs = ['BHPS', 'APPS', '4 PICS', 'End Consumer Data']
```

### Theming
Colors are defined in `/app/globals.css` using CSS variables:
- Primary: Teal (#0d9488)
- Secondary: Slate grays
- Accents: Cyan

### API Integration (Future)
The authentication context can be extended to:
- Call actual authentication APIs
- Fetch real user data
- Connect to backend services
- Implement actual RBAC with permissions

## Future Enhancements

1. **Backend Integration**
   - Connect to REST API or GraphQL
   - Implement actual user authentication
   - Store user roles and permissions in database

2. **Advanced Features**
   - Real-time notifications
   - Export data to Excel/CSV
   - Advanced filtering and search
   - User activity logs
   - Custom report generation

3. **Performance**
   - Image optimization
   - Lazy loading for gallery
   - Caching strategies
   - SEO optimization

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License
Internal use only - AsianPaints

## Support
For questions or issues, contact the development team.
