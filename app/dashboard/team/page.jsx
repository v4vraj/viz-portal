'use client';

import { useAuth } from '@/app/context/AuthContext.jsx';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserPlus, Users } from 'lucide-react';

export default function TeamPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user?.role !== 'LOB_MANAGER') {
      router.push('/dashboard/gallery');
    }
  }, [user, router]);

  const mockTeamMembers = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@company.com',
      role: 'Visualization Manager',
      lob: 'BHPS',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@company.com',
      role: 'Content Creator',
      lob: 'APPS',
      status: 'Active',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike.johnson@company.com',
      role: 'Data Analyst',
      lob: 'BHPS',
      status: 'Inactive',
    },
    {
      id: '4',
      name: 'Sarah Williams',
      email: 'sarah.williams@company.com',
      role: 'Visualization Manager',
      lob: '4 PICS',
      status: 'Active',
    },
  ];

  return (
    <div className="h-full overflow-auto">
      <div className="space-y-6">
        {/* Header with Action */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Team Management</h2>
            <p className="text-slate-600 mt-1">Manage team members across your lines of business</p>
          </div>
          <Button className="bg-teal-600 hover:bg-teal-700">
            <UserPlus size={18} className="mr-2" />
            Add Team Member
          </Button>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockTeamMembers.map((member) => (
            <Card key={member.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <CardDescription>{member.email}</CardDescription>
                  </div>
                  <div
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      member.status === 'Active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {member.status}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-slate-600 font-medium">Role</p>
                    <p className="text-slate-900">{member.role}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 font-medium">Line of Business</p>
                    <p className="text-slate-900">{member.lob}</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 text-red-600">
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics Card */}
        <Card className="bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="text-teal-600" />
              Team Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-slate-600">Total Members</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">4</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Active</p>
                <p className="text-3xl font-bold text-green-600 mt-2">3</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Lines of Business</p>
                <p className="text-3xl font-bold text-teal-600 mt-2">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
