
'use client';

import { useState, useContext } from 'react';
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import { useRouter } from 'next/navigation';
import { LanguageProvider, LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { Award } from 'lucide-react';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { firebaseApp } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

function RegisterPageContent() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const router = useRouter();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const auth = getAuth(firebaseApp);
      await createUserWithEmailAndPassword(auth, email, password);
      toast({
        title: "Account Created",
        description: "Please enter your details to complete signup.",
      });
      router.push('/signup/details'); // Redirect to the new details page
    } catch (err: any) {
      setError(err.message);
      toast({
        title: "Signup Failed",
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
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold">{t.signup_welcome}</h2>
            <p className="text-muted-foreground">{t.signup_createAccount}</p>
          </div>
          <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email">{t.signup_withEmail}</TabsTrigger>
              <TabsTrigger value="phone">{t.signup_withPhone}</TabsTrigger>
            </TabsList>
            <TabsContent value="email" className="pt-6">
               <form onSubmit={handleSignup} className="grid gap-4">
                  <div className="grid gap-2">
                      <Label htmlFor="email-signup">{t.signup_email}</Label>
                      <Input id="email-signup" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="password-signup">{t.signup_password}</Label>
                      <Input id="password-signup" type="password" placeholder={t.signup_password} required value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                  {error && <p className="text-sm text-destructive">{error}</p>}
                  <Button type="submit" className="w-full h-12 text-base" disabled={isLoading}>
                      {isLoading ? 'Creating Account...' : 'Create Account'}
                  </Button>
              </form>
            </TabsContent>
            <TabsContent value="phone" className="pt-6">
              <form onSubmit={(e) => {e.preventDefault(); alert("Phone signup not implemented yet.")}} className="space-y-4">
                  <div className="grid gap-2">
                      <Label htmlFor="phone-signup">{t.signup_phoneNumber}</Label>
                      <Input id="phone-signup" type="tel" placeholder="919876543210" required />
                  </div>
                  <Button type="submit" className="w-full h-12 text-base">
                      {t.login_sendOTP}
                  </Button>
              </form>
            </TabsContent>
          </Tabs>
          <div className="mt-6 text-center text-sm text-muted-foreground">
              {t.signup_alreadyHaveAccount}{' '}
              <Link href="/login" className="text-primary hover:underline">
                  {t.signup_login}
              </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
    return (
        <LanguageProvider>
            <RegisterPageContent />
        </LanguageProvider>
    );
}
