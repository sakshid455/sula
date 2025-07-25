
'use client';

import { type PropsWithChildren, useContext, Suspense, lazy } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/main-sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LanguageProvider, LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { AiAssistantProvider } from '@/context/ai-assistant-provider';

const AiAssistant = lazy(() => import('@/components/ai-assistant').then(m => ({ default: m.AiAssistant })));

function AppLayoutContent({ children }: PropsWithChildren) {
    const { language } = useContext(LanguageContext);
    const t = translations[language];
    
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
                            <AvatarImage src="https://placehold.co/40x40" alt="User Avatar" />
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <span className="sr-only">Toggle user menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t.myAccount}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <Link href="/settings">
                          <DropdownMenuItem>{t.settings}</DropdownMenuItem>
                        </Link>
                        <DropdownMenuItem>{t.support}</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <Link href="/login">
                          <DropdownMenuItem>{t.logout}</DropdownMenuItem>
                        </Link>
                      </DropdownMenuContent>
                    </DropdownMenu>
                </header>
                <main className="flex-1 overflow-auto p-4 sm:p-6">{children}</main>
                 <Suspense fallback={null}>
                    <AiAssistant />
                </Suspense>
            </div>
        </SidebarProvider>
    );
}

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <LanguageProvider>
      <AiAssistantProvider>
        <AppLayoutContent>{children}</AppLayoutContent>
      </AiAssistantProvider>
    </LanguageProvider>
  );
}
