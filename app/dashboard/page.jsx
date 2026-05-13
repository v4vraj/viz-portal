'use client';

import { useAuth } from '@/app/context/AuthContext.jsx';
import { BarChart3, TrendingUp, Users, Settings } from 'lucide-react';
import Link from 'next/link';

export default function DashboardHome() {
  const { user } = useAuth();

  const isManager = user?.role === 'LOB_MANAGER';

  const quickLinks = [
    {
      title: 'Visualizations',
      description: 'Browse and manage room visualizations',
      icon: BarChart3,
      href: '/dashboard/gallery',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Analytics',
      description: 'View visualization statistics and trends',
      icon: TrendingUp,
      href: '/dashboard/analytics',
      color: 'from-emerald-500 to-emerald-600',
    },
    ...(isManager
      ? [
          {
            title: 'Team',
            description: 'Manage your team members',
            icon: Users,
            href: '/dashboard/team',
            color: 'from-purple-500 to-purple-600',
          },
        ]
      : []),
    {
      title: 'Settings',
      description: 'Account settings and preferences',
      icon: Settings,
      href: '/dashboard/settings',
      color: 'from-slate-500 to-slate-600',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 p-8 text-white">
        <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="mt-2 text-teal-100">
          {user?.role === 'LOB_MANAGER'
            ? 'You have manager access to manage visualizations and team members'
            : 'Explore visualizations and analytics for your selected LOB'}
        </p>
        <p className="mt-2 text-sm text-teal-100">
          Current LOB: <span className="font-semibold">{user?.selectedLob}</span>
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-600">Total Visualizations</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">39,831</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-600">This Month</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">2,847</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-600">Active Users</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{isManager ? 24 : 1}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <p className="text-sm font-medium text-slate-600">Top Pincode</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">900311</p>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="mb-6 text-2xl font-bold text-slate-900">Quick Access</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link key={link.href} href={link.href}>
                <div className="group cursor-pointer rounded-lg border border-slate-200 bg-white p-6 transition-all hover:border-teal-300 hover:shadow-lg">
                  <div
                    className={`inline-flex rounded-lg bg-gradient-to-br ${link.color} p-3 text-white transition-transform group-hover:scale-110`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-semibold text-slate-900">{link.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{link.description}</p>
                  <p className="mt-4 text-sm font-medium text-teal-600">View →</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
            <div className="h-2 w-2 rounded-full bg-teal-500"></div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900">
                {isManager
                  ? 'Team member John added 15 visualizations'
                  : 'You created a new visualization'}
              </p>
              <p className="text-xs text-slate-500">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
            <div className="h-2 w-2 rounded-full bg-blue-500"></div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900">
                {isManager ? 'Sarah updated team settings' : 'Analytics updated for your LOB'}
              </p>
              <p className="text-xs text-slate-500">4 hours ago</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900">Monthly report generated</p>
              <p className="text-xs text-slate-500">1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
