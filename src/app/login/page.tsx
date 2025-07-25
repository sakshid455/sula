
'use client';

import { useState, useContext } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LanguageProvider, LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

function LoginPageContent() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // This is a mock login, it will just redirect to the dashboard.
    router.push('/dashboard');
  };
  
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between whitespace-nowrap border-b bg-card px-10 py-3">
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path></svg>
          <h2 className="text-lg font-bold">{t.appName}</h2>
        </div>
      </header>
      <div className="flex flex-1 items-center justify-center py-5">
        <div className="w-full max-w-md p-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold">{t.login_welcomeBack}</h2>
            <p className="text-muted-foreground">{t.login_signInToContinue}</p>
          </div>
          <Tabs defaultValue="email" className="w-full mt-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email">{t.login_withEmail}</TabsTrigger>
              <TabsTrigger value="phone">{t.login_withPhone}</TabsTrigger>
            </TabsList>
            <TabsContent value="email" className="pt-6">
               <form onSubmit={handleLogin} className="grid gap-4">
                  <div className="grid gap-2">
                      <Label htmlFor="email">{t.login_email}</Label>
                      <Input id="email" type="email" placeholder="m@example.com" required />
                  </div>
                  <div className="grid gap-2">
                       <Label htmlFor="password">{t.login_password}</Label>
                      <Input id="password" type="password" placeholder={t.login_password} required />
                  </div>
                  <Button type="submit" className="w-full h-12 text-base">
                      {t.login_login}
                  </Button>
              </form>
            </TabsContent>
            <TabsContent value="phone" className="pt-6">
              <form onSubmit={handleLogin} className="space-y-4">
                  <div className="grid gap-2">
                      <Label htmlFor="phone">{t.login_phoneNumber}</Label>
                      <Input id="phone" type="tel" placeholder="919876543210" required />
                  </div>
                  <Button type="submit" className="w-full h-12 text-base">
                      {t.login_sendOTP}
                  </Button>
              </form>
            </TabsContent>
          </Tabs>
          <div className="mt-6 text-center text-sm text-muted-foreground">
              {t.login_dontHaveAccount}{' '}
              <Link href="/signup" className="text-primary hover:underline">
                  {t.login_signUp}
              </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
    return (
        <LanguageProvider>
            <LoginPageContent />
        </LanguageProvider>
    )
}
