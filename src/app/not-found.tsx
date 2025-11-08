
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <div className="flex max-w-md flex-col items-center space-y-6">
        <FileQuestion className="h-24 w-24 text-primary" />
        <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Page Not Found
            </h1>
            <p className="text-muted-foreground">
            Oops! The page you are looking for does not exist. It might have been
            moved or deleted.
            </p>
        </div>
        <Button asChild>
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
