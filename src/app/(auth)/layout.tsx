
import { type PropsWithChildren } from 'react';

export default function AuthLayout({ children }: PropsWithChildren) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
            {children}
        </div>
    );
}
