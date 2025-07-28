
'use client';

import { type PropsWithChildren, useContext, useEffect } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/main-sidebar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LanguageProvider, LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { User, Calculator } from 'lucide-react';
import { getMessaging, getToken } from 'firebase/messaging';
import { firebaseApp } from '@/lib/firebase';
import { useToast } from "@/hooks/use-toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { EmiCalculatorCard } from '@/components/emi-calculator-card';


function AppLayoutContent({ children }: PropsWithChildren) {
    const { language } = useContext(LanguageContext);
    const t = translations[language];
    const { toast } = useToast()


    useEffect(() => {
        if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
            const requestPermission = async () => {
                try {
                    const messaging = getMessaging(firebaseApp);
                    const permission = await Notification.requestPermission();
                    if (permission === 'granted') {
                        const token = await getToken(messaging, { vapidKey: 'YOUR_VAPID_KEY_HERE' });
                        console.log('FCM Token:', token);
                        // You would typically send this token to your server to store it.
                         toast({
                          title: "Notifications Enabled",
                          description: "You will now receive alerts and reminders.",
                        })
                    } else {
                       console.warn('Notification permission denied.');
                       toast({
                          title: "Notifications Disabled",
                          description: "You will not receive alerts. You can enable them in your browser settings.",
                          variant: "destructive",
                        })
                    }
                } catch (error) {
                    console.error('Error getting notification permission:', error);
                     toast({
                          title: "Notification Setup Error",
                          description: "Could not initialize push notifications. Please ensure you have a secure connection (HTTPS).",
                          variant: "destructive",
                        })
                }
            };
            requestPermission();
        }
    }, [toast]);

    return (
        <SidebarProvider>
            <MainSidebar />
            <div className="flex flex-1 flex-col">
                <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
                    <div className="md:hidden">
                        <SidebarTrigger />
                    </div>
                    <div className="w-full flex-1">
                      {/* Search bar was here */}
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
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="secondary" size="icon" className="rounded-full">
                          <User className="h-5 w-5" />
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
                        <Link href="/login">
                          <DropdownMenuItem>{t.logout}</DropdownMenuItem>
                        </Link>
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
