'use client';
import { AuthWrapper } from '@/lib/auth/wrapper';
import { type PropsWithChildren } from 'react';

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <AuthWrapper protectedRoute={false}>
      <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </AuthWrapper>
  );
}
