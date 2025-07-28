
'use client';

import { useAuth } from '@/lib/auth/hooks';
import { redirect, usePathname } from 'next/navigation';
import { type PropsWithChildren, useEffect } from 'react';

const AUTH_ROUTES = ['/login', '/signup'];
const APP_ROUTES_PREFIX = '/';

export function AuthWrapper({ children }: PropsWithChildren) {
  const { user, loading } = useAuth();
  const pathname = usePathname();

  const isAuthRoute = AUTH_ROUTES.includes(pathname);
  const isAppRoute = !isAuthRoute;

  useEffect(() => {
    if (!loading) {
      if (user && isAuthRoute) {
        redirect('/dashboard');
      }
      if (!user && isAppRoute) {
        redirect('/login');
      }
    }
  }, [user, loading, isAuthRoute, isAppRoute]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (user && isAuthRoute) {
    return null; 
  }

  if (!user && isAppRoute) {
    return null;
  }
  
  return <>{children}</>;
}
