'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Lock, User, Globe } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedLob, setSelectedLob] = useState('');

  const lobs = ['BHPS', 'APPS', '4 PICS', 'End Consumer Data'];

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password && selectedLob) {
      login(email, password, selectedLob);
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl flex gap-8 items-center">
        {/* Left side - Form */}
        <div className="flex-1 bg-white rounded-lg shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Access the Reporting Portal</h1>
            <p className="text-slate-600">Please enter your credentials to proceed.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Hierarchy ID / Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Hierarchy ID/Email</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-slate-400" size={20} />
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-11"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-11"
                  required
                />
              </div>
            </div>

            {/* Line of Business Dropdown */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Line of Business (LOB) <span className="text-red-500">*</span>
              </label>
              <Select value={selectedLob} onValueChange={setSelectedLob}>
                <SelectTrigger className="h-11 border-teal-200">
                  <SelectValue placeholder="Choose a LOB" />
                </SelectTrigger>
                <SelectContent>
                  {lobs.map((lob) => (
                    <SelectItem key={lob} value={lob}>
                      {lob}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full h-11 bg-teal-600 hover:bg-teal-700 text-white font-medium"
              disabled={!email || !password || !selectedLob}
            >
              Login
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-600">
            <p>Demo: Use &apos;manager@example.com&apos; for LOB Manager or any email for End User</p>
          </div>
        </div>

        {/* Right side - Illustration */}
        <div className="flex-1 hidden lg:flex items-center justify-center">
          <div className="relative w-full h-96">
            {/* Decorative Globe */}
            <div className="relative w-80 h-80 mx-auto">
              {/* Globe background */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-100 to-blue-200 opacity-50 blur-2xl"></div>

              {/* Grid pattern */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 300">
                <circle cx="150" cy="150" r="140" fill="none" stroke="#0ea5e9" strokeWidth="0.5" opacity="0.3" />
                <circle cx="150" cy="150" r="100" fill="none" stroke="#0ea5e9" strokeWidth="0.5" opacity="0.2" />
                <circle cx="150" cy="150" r="60" fill="none" stroke="#0ea5e9" strokeWidth="0.5" opacity="0.2" />

                {/* Meridian lines */}
                <line x1="150" y1="10" x2="150" y2="290" stroke="#0ea5e9" strokeWidth="0.5" opacity="0.2" />
                <line x1="10" y1="150" x2="290" y2="150" stroke="#0ea5e9" strokeWidth="0.5" opacity="0.2" />
              </svg>

              {/* Sample product images */}
              <div className="absolute top-10 left-10 w-20 h-20 bg-slate-200 rounded-lg shadow-lg opacity-60 transform -rotate-12"></div>
              <div className="absolute top-20 right-5 w-24 h-24 bg-slate-200 rounded-lg shadow-lg opacity-50 transform rotate-6"></div>
              <div className="absolute bottom-10 left-5 w-20 h-20 bg-slate-200 rounded-lg shadow-lg opacity-60 transform rotate-12"></div>
              <div className="absolute bottom-5 right-10 w-28 h-24 bg-slate-200 rounded-lg shadow-lg opacity-50 transform -rotate-6"></div>

              {/* Globe icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Globe className="w-24 h-24 text-teal-500 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
