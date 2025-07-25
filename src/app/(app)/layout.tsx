
'use client';

import { type PropsWithChildren, useContext, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/main-sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LanguageProvider, LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { useAuth } from '@/context/auth-context';
import { Skeleton } from '@/components/ui/skeleton';

function AppLayoutContent({ children }: PropsWithChildren) {
    const { language } = useContext(LanguageContext);
    const t = translations[language];
    const { user, loading, logout } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);
    
    if (loading || !user) {
        return (
          <div className="flex h-screen w-screen items-center justify-center">
            <div className="flex flex-col items-center gap-4">
               <div className="flex items-center gap-2">
                 <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path></svg>
                 <span className="text-2xl font-bold font-headline">{t.appName}</span>
               </div>
               <Skeleton className="h-6 w-48" />
            </div>
          </div>
        );
    }
    
    return (
        <SidebarProvider>
            <MainSidebar />
            <div className="flex flex-1 flex-col">
                <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
                    <div className="md:hidden">
                        <SidebarTrigger />
                    </div>
                    <div className="w-full flex-1">
                        {/* Can be used for a global search bar in the future */}
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="secondary" size="icon" className="rounded-full">
                          <Avatar>
                            <AvatarImage src={user.photoURL || "https://placehold.co/40x40"} alt="User Avatar" />
                            <AvatarFallback>{user.email?.[0].toUpperCase() || 'U'}</AvatarFallback>
                          </Avatar>
                          <span className="sr-only">Toggle user menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t.myAccount}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <Link href="/settings/profile">
                          <DropdownMenuItem>{t.settings}</DropdownMenuItem>
                        </Link>
                        <DropdownMenuItem>{t.support}</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={logout}>{t.logout}</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                </header>
                <main className="flex-1 overflow-auto p-4 sm:p-6">{children}</main>
            </div>
        </SidebarProvider>
    );
}

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <LanguageProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </LanguageProvider>
  );
}
