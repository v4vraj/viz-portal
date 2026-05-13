# Quick Start Guide - AsianPaints RBAC Portal

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
# or
pnpm install
```

### Step 2: Run Development Server
```bash
npm run dev
# or
pnpm dev
```

The app will start at [http://localhost:3000](http://localhost:3000)

### Step 3: Login to Demo
1. You'll be automatically redirected to the login page
2. Enter credentials:
   - **For LOB Manager**: Use an email containing "manager" (e.g., `manager@example.com`)
   - **For End User**: Use any other email (e.g., `user@example.com`)
   - **Password**: Enter any value (demo only)
   - **LOB**: Select from dropdown
3. Click "Login"

---

## 🎯 Testing Different User Roles

### Test as LOB Manager
1. Email: `manager@example.com`
2. Password: `test123`
3. Select LOB: `BHPS`
4. Click Login

**Features available:**
- ✅ Gallery
- ✅ Analytics
- ✅ Team Management
- ✅ Settings

### Test as End User
1. Email: `employee@example.com`
2. Password: `test123`
3. Select LOB: `APPS`
4. Click Login

**Features available:**
- ✅ Gallery
- ✅ Analytics
- ❌ Team Management (not accessible)
- ✅ Settings

---

## 📱 UI Features to Try

### Login Page
- Professional design with decorative globe
- Three input fields with icons
- Real-time validation
- Responsive layout

### Dashboard Sidebar
- Icon-based navigation
- Color-coded active states
- Logout button at bottom
- Role-aware menu items

### Gallery Page
```
📊 Features:
- Date range filter (mandatory)
- Pincode search (optional)
- Product color swatches
- Download PDF button
- Pagination controls
```

**Try:**
1. Change date range
2. Enter a pincode
3. Click pagination
4. Hover over color swatches

### Analytics Page
```
📈 Features:
- Interiors/Exteriors tabs
- Color/texture statistics
- Trend line chart
- Latest prompts list
- Pincode analytics table
```

**Try:**
1. Switch between tabs
2. Scroll the prompts list
3. Browse the data table

### Team Management (LOB Manager Only)
```
👥 Features:
- Team member cards
- Add/Edit/Remove buttons
- Team statistics
- Status indicators
```

**Try:**
1. Click "Add Team Member"
2. Hover over member cards
3. View team stats

### Settings Page
```
⚙️ Features:
- Account information
- Password change form
- Notification preferences
```

**Try:**
1. View your account details
2. Toggle notifications

---

## 🔧 Key Features Walkthrough

### 1. Role-Based Access
- **LOB Manager sees**: All features including Team Management
- **End User sees**: Gallery, Analytics, Settings only
- **Team page protection**: Automatically redirects if not manager

### 2. LOB Selection
- Select different lines of business from header dropdown
- Portal updates to show selected LOB
- Can switch LOBs anytime

### 3. Navigation
- **Sidebar**: Icon-based navigation (compact)
- **Header**: Quick LOB selector and user profile
- **Breadcrumbs**: Show current page
- **Logout**: Red button at bottom of sidebar

### 4. Data Display
- **Gallery**: 3-column responsive grid
- **Analytics**: Charts and tables
- **Team**: Card-based layout
- All fully responsive

---

## 📊 Dashboard Layout

```
┌─────────────────────────────────────────────────┐
│  AsianPaints Reporting Portal      🔔 ❓ 👤     │
├──────┬──────────────────────────────────────────┤
│      │  Current LOB  [BHPS ▼]  Manager@... 👤   │
│  AP  │                                           │
│  ▢   ├──────────────────────────────────────────┤
│  📊  │                                           │
│  👥  │  MAIN CONTENT AREA                        │
│  ⚙️  │  (Gallery, Analytics, Team, Settings)     │
│      │                                           │
│      │                                           │
│  🚪  │                                           │
│      │                                           │
└──────┴──────────────────────────────────────────┘

Legend:
AP   = AsianPaints Logo
▢    = Gallery Icon
📊   = Analytics Icon
👥   = Team Icon
⚙️    = Settings Icon
🚪   = Logout Button
```

---

## 🎨 Color Scheme

- **Primary**: Teal (#0d9488)
- **Secondary**: Slate Grays
- **Accent**: Cyan
- **Background**: Off-white (#f8fafc)
- **Text**: Dark slate (#1e293b)

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| `app/context/AuthContext.tsx` | Authentication logic |
| `app/login/page.tsx` | Login UI |
| `app/dashboard/layout.tsx` | Dashboard shell |
| `app/dashboard/gallery/page.tsx` | Visualization gallery |
| `app/dashboard/analytics/page.tsx` | Analytics dashboard |

---

## 🔍 Common Tasks

### Change Login Credentials
Edit `app/login/page.tsx`:
```typescript
// Add demo info text:
<p>Demo: Use 'manager@example.com' for LOB Manager or any email for End User</p>
```

### Add New LOB Option
Edit `app/login/page.tsx`:
```typescript
const lobs = ['BHPS', 'APPS', '4 PICS', 'YOUR_LOB']
```

### Modify Dashboard Colors
Edit `app/globals.css`:
```css
--primary: #your-color;
--secondary: #your-color;
```

### Change Page Title
Edit `app/layout.tsx`:
```typescript
title: 'Your Custom Title',
description: 'Your Description'
```

---

## ⚡ Performance Tips

- ✅ Uses Next.js Turbopack (fast builds)
- ✅ Tailwind CSS (optimized CSS)
- ✅ React 19 (latest features)
- ✅ Component-based architecture
- ✅ Ready for production deployment

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Styles Not Applying
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server
- Check Tailwind classes are in JSX

### Can't Login
- Make sure you're entering an email in correct format
- Try different password (any value works)
- Select a LOB from dropdown
- Check browser console for errors

---

## 📚 Documentation

- **README.md** - Full project documentation
- **PROJECT_STRUCTURE.md** - File organization guide
- **IMPLEMENTATION_GUIDE.md** - Technical details
- **QUICK_START.md** - This file

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

---

## 🤝 Support

For issues or questions:
1. Check the documentation files
2. Review the code comments
3. Check browser console for errors
4. Verify all dependencies installed correctly

---

## ✅ Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] Can access http://localhost:3000
- [ ] Can login with manager email
- [ ] Can login with regular email
- [ ] Dashboard loads correctly
- [ ] Sidebar navigation works
- [ ] All pages accessible
- [ ] Role-based access working
- [ ] Responsive design tested

---

## 🎓 Next Steps

1. **Understand the code**: Read IMPLEMENTATION_GUIDE.md
2. **Explore components**: Check PROJECT_STRUCTURE.md
3. **Add features**: Create new pages in `/dashboard/`
4. **Connect to API**: Update AuthContext with real backend
5. **Deploy**: Use Vercel deployment

---

**Happy coding! 🚀**
