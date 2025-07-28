
'use client';

import { useAuth } from '@/lib/auth/provider';
import { redirect, usePathname } from 'next/navigation';
import { type PropsWithChildren } from 'react';

export function AuthWrapper({ children }: PropsWithChildren) {
  const { user, loading } = useAuth();
  const pathname = usePathname();

  const isAuthPage = pathname === '/login' || pathname === '/signup';
  const isAppPage = !isAuthPage;

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user && isAppPage) {
    return redirect('/login');
  }

  if (user && isAuthPage) {
    return redirect('/dashboard');
  }

  return <>{children}</>;
}
