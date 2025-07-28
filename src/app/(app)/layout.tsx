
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
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { getAuth, signOut } from 'firebase/auth';
import { firebaseApp } from '@/lib/firebase';
import { useToast } from "@/hooks/use-toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { EmiCalculatorCard } from '@/components/emi-calculator-card';
import { useRouter } from 'next/navigation';


function AppLayoutContent({ children }: PropsWithChildren) {
    const { language } = useContext(LanguageContext);
    const t = translations[language];
    const { toast } = useToast()
    const router = useRouter();


    useEffect(() => {
        if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
            const messaging = getMessaging(firebaseApp);

            // Listener for messages when the app is in the foreground
            onMessage(messaging, (payload) => {
                console.log('Message received. ', payload);
                // Customize notification handling here. For example, show a toast.
                toast({
                  title: payload.notification?.title,
                  description: payload.notification?.body,
                });
            });

            const setupNotifications = async () => {
                try {
                    // 1. Check current permission status
                    if (Notification.permission === 'granted') {
                        const token = await getToken(messaging, { vapidKey: 'YOUR_VAPID_KEY_HERE' });
                        console.log('FCM Token (already granted):', token);
                    } else if (Notification.permission !== 'denied') {
                        // 2. If not granted or denied, request permission
                        const permission = await Notification.requestPermission();
                        if (permission === 'granted') {
                            const token = await getToken(messaging, { vapidKey: 'YOUR_VAPID_KEY_HERE' });
                            console.log('FCM Token (newly granted):', token);
                            toast({
                              title: "Notifications Enabled",
                              description: "You will now receive alerts and reminders.",
                            });
                        } else {
                           console.warn('Notification permission denied.');
                           toast({
                              title: "Notifications Disabled",
                              description: "You will not receive alerts. You can enable them in your browser settings.",
                              variant: "destructive",
                            });
                        }
                    }
                     // If permission is 'denied', we don't bother the user again.
                } catch (error) {
                    console.error('Error setting up notifications:', error);
                     toast({
                          title: "Notification Setup Error",
                          description: "Could not initialize push notifications. Please ensure you have a secure connection (HTTPS).",
                          variant: "destructive",
                        });
                }
            };
            setupNotifications();
        }
    }, [toast]);

    const handleLogout = async () => {
        const auth = getAuth(firebaseApp);
        try {
            await signOut(auth);
            toast({
                title: "Logged Out",
                description: "You have been successfully logged out.",
            });
            router.push('/login');
        } catch (error) {
            console.error("Error signing out: ", error);
            toast({
                title: "Logout Failed",
                description: "An error occurred while logging out.",
                variant: "destructive",
            });
        }
    };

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
                        <DropdownMenuItem onClick={handleLogout}>{t.logout}</DropdownMenuItem>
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
