
'use client';

import { type PropsWithChildren, useContext, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/main-sidebar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { LanguageProvider, LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { Calculator, LogOut, User } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { EmiCalculatorCard } from '@/components/emi-calculator-card';
import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';

function AppLayoutContent({ children }: PropsWithChildren) {
    const { language } = useContext(LanguageContext);
    const t = translations[language];
    const { user, loading, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!loading && !user && !pathname.startsWith('/login') && !pathname.startsWith('/signup')) {
            router.push('/login');
        }
    }, [user, loading, pathname, router]);

    if (loading || !user) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Skeleton className="h-screen w-screen" />
            </div>
        );
    }
    
    const getInitials = (name: string) => {
        const names = name.split(' ');
        if (names.length > 1) {
            return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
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
                      {/* Search bar can be added here */}
                    </div>
                     <Dialog>
                        <DialogTrigger asChild>
                            <Button className="font-bold emi-button" size="sm">
                                <Calculator className="size-4 mr-2" />
                                {t.emiCalculator}
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle>{t.emiCalculator}</DialogTitle>
                                <DialogDescription>
                                    {t.emiCalculatorDesc}
                                </DialogDescription>
                            </DialogHeader>
                            <EmiCalculatorCard />
                        </DialogContent>
                    </Dialog>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="secondary" size="icon" className="rounded-full">
                                <Avatar>
                                    <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                                    <AvatarFallback>{user.displayName ? getInitials(user.displayName) : <User />}</AvatarFallback>
                                </Avatar>
                                <span className="sr-only">Toggle user menu</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>
                                {user.displayName || user.email}
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => router.push('/personal-details')}>
                                <User className="mr-2 h-4 w-4" />
                                <span>{t.profile_title}</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => router.push('/settings')}>
                                <span>{t.settings}</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <span>{t.support}</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={logout}>
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>{t.logout}</span>
                            </DropdownMenuItem>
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
        <AuthProvider>
            <LanguageProvider>
                <AppLayoutContent>{children}</AppLayoutContent>
            </LanguageProvider>
        </AuthProvider>
  );
}
