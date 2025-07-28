
'use client';

import { type PropsWithChildren } from 'react';
import { AuthWrapper } from '@/lib/auth/wrapper';

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <AuthWrapper>
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            {children}
        </div>
    </AuthWrapper>
  );
}
