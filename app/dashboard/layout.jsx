'use client';

import { useAuth } from '@/app/context/AuthContext.jsx';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LayoutGrid, BarChart3, Users, Settings, LogOut } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function DashboardLayout({ children }) {
  const { user, logout, selectLob } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const navigationItems = [
    {
      icon: LayoutGrid,
      label: 'Home',
      href: '/dashboard',
    },
    {
      icon: LayoutGrid,
      label: 'Gallery',
      href: '/dashboard/gallery',
    },
    {
      icon: BarChart3,
      label: 'Analytics',
      href: '/dashboard/analytics',
    },
    ...(user.role === 'LOB_MANAGER'
      ? [
          {
            icon: Users,
            label: 'Team',
            href: '/dashboard/team',
          },
        ]
      : []),
    {
      icon: Settings,
      label: 'Settings',
      href: '/dashboard/settings',
    },
  ];

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-20 bg-white border-r border-slate-200 flex flex-col items-center py-6 gap-8 shadow-sm">
        {/* Logo */}
        <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-teal-700 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">AP</span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-4 flex-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                className="w-12 h-12 flex items-center justify-center rounded-lg text-slate-400 hover:text-teal-600 hover:bg-teal-50 transition-colors"
                title={item.label}
              >
                <Icon size={24} />
              </a>
            );
          })}
        </nav>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-12 h-12 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
          title="Logout"
        >
          <LogOut size={24} />
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between shadow-sm">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              {user.role === 'LOB_MANAGER' ? 'LOB Manager Dashboard' : 'Employee Portal'}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {user.role === 'LOB_MANAGER'
                ? 'Manage visualizations across multiple lines of business'
                : 'View visualization gallery and analytics'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* LOB Selector */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-600">Current LOB</label>
              <Select value={user.selectedLob} onValueChange={selectLob}>
                <SelectTrigger className="w-48 h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {user.lobs.map((lob) => (
                    <SelectItem key={lob} value={lob}>
                      {lob}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-medium text-slate-900">{user.email}</p>
                <p className="text-xs text-slate-600 capitalize">
                  {user.role === 'LOB_MANAGER' ? 'Manager' : 'User'}
                </p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-teal-700">
                  {user.email.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
