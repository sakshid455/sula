
'use client';

import { type PropsWithChildren, useContext } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/main-sidebar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { LanguageProvider, LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { Calculator, LogOut } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { EmiCalculatorCard } from '@/components/emi-calculator-card';
import { signOutAction } from '@/lib/auth/actions';
import { AuthWrapper } from '@/lib/auth/wrapper';

function AppLayoutContent({ children }: PropsWithChildren) {
    const { language } = useContext(LanguageContext);
    const t = translations[language];

    const handleSignOut = async () => {
        await signOutAction();
    };

    return (
        <AuthWrapper>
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
                                <Button className="font-bold emi-button">
                                    <Calculator />
                                    {t.emiCalculator}
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                                <DialogHeader>
                                <DialogTitle>{t.emiCalculator}</DialogTitle>
                                </DialogHeader>
                                <EmiCalculatorCard />
                            </DialogContent>
                        </Dialog>
                        <Button variant="outline" onClick={handleSignOut}>
                            <LogOut className="mr-2 h-4 w-4" />
                            {t.logout}
                        </Button>
                    </header>
                    <main className="flex-1 overflow-auto p-4 sm:p-6">{children}</main>
                </div>
            </SidebarProvider>
        </AuthWrapper>
    );
}

export default function AppLayout({ children }: PropsWithChildren) {
  return (
    <LanguageProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </LanguageProvider>
  );
}
