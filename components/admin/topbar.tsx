'use client';

import { useRouter } from 'next/navigation';
import { LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { SidebarToggle } from './sidebar-toggle';

interface AdminTopbarProps {
  userEmail?: string;
}

export default function AdminTopbar({ userEmail }: AdminTopbarProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const response = await fetch('/auth/signout', {
        method: 'POST',
      });

      if (response.ok) {
        router.push('/login');
        router.refresh();
      } else {
        console.error('Logout failed');
        setIsLoggingOut(false);
      }
    } catch (error) {
      console.error('Logout error:', error);
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="h-16 border-b border-blue-100 bg-white flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-10 w-full shadow-sm">
      <div className="flex items-center">
        <SidebarToggle />
        <h2 className="text-lg font-semibold text-gray-900">Dashboard</h2>
      </div>

      <div className="flex items-center gap-4">
        {/* User Info */}
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-700">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-blue-700" />
          </div>
          <span className="font-medium">{userEmail || 'Admin'}</span>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <LogOut className="h-3 w-3" />
          {isLoggingOut ? 'Signing out...' : 'Logout'}
        </button>
      </div>
    </header>
  );
}

