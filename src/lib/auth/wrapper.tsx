'use client';

import { useAuth } from './provider';
import { redirect, usePathname } from 'next/navigation';
import { type PropsWithChildren } from 'react';

export function AuthWrapper({
  children,
  protectedRoute,
}: PropsWithChildren & { protectedRoute: boolean }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (protectedRoute && !user) {
    redirect(`/login?redirect=${pathname}`);
  }

  if (!protectedRoute && user) {
    redirect('/dashboard');
  }

  return <>{children}</>;
}
