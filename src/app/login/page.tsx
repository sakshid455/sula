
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
import { Award } from 'lucide-react';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { firebaseApp } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

function LoginPageContent() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const router = useRouter();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const auth = getAuth(firebaseApp);
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Login Successful",
        description: "Welcome back!",
      });
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
       toast({
        title: "Login Failed",
        description: err.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between whitespace-nowrap border-b bg-card px-10 py-3">
        <div className="flex items-center gap-4">
          <Award className="h-6 w-6 text-primary" />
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
                      <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                       <Label htmlFor="password">{t.login_password}</Label>
                      <Input id="password" type="password" placeholder={t.login_password} required value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                  {error && <p className="text-sm text-destructive">{error}</p>}
                  <Button type="submit" className="w-full h-12 text-base" disabled={isLoading}>
                      {isLoading ? 'Logging in...' : t.login_login}
                  </Button>
              </form>
            </TabsContent>
            <TabsContent value="phone" className="pt-6">
              <form onSubmit={(e) => {e.preventDefault(); alert("Phone login not implemented yet.")}} className="space-y-4">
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
