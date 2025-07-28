
'use client';

import { useState, useContext, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';
import { LanguageProvider, LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { Award, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getAuth } from 'firebase/auth';
import { firebaseApp } from '@/lib/firebase';
import { saveUserProfileAction } from '@/lib/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

function SignupDetailsPageContent() {
  const { language, setLanguage } = useContext(LanguageContext);
  const t = translations[language];
  const router = useRouter();
  const { toast } = useToast();
  const auth = getAuth(firebaseApp);
  const user = auth.currentUser;

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [income, setIncome] = useState('');
  const [profession, setProfession] = useState('');
  const [location, setLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Redirect to login if no user is found
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({ title: 'Error', description: 'No user is signed in.', variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    const result = await saveUserProfileAction({
      userId: user.uid,
      email: user.email || '',
      name,
      age: parseInt(age, 10),
      annualIncome: parseInt(income, 10),
      profession,
      location,
      preferredLanguage: language,
    });

    if (result.success) {
      toast({ title: 'Success', description: 'Your profile has been saved.' });
      router.push('/dashboard');
    } else {
      toast({ title: 'Error', description: result.error, variant: 'destructive' });
    }
    setIsLoading(false);
  };

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
       <header className="flex items-center justify-between whitespace-nowrap border-b bg-card px-10 py-3">
        <div className="flex items-center gap-4">
          <Award className="h-6 w-6 text-primary" />
          <h2 className="text-lg font-bold">{t.appName}</h2>
        </div>
      </header>
      <div className="flex flex-1 items-center justify-center py-5">
        <Card className="w-full max-w-lg p-2">
            <CardHeader>
                <CardTitle>Tell us more about yourself</CardTitle>
                <CardDescription>This will help us personalize your experience.</CardDescription>
            </CardHeader>
            <CardContent>
              <form id="details-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">{t.profile_fullName}</Label>
                    <Input id="name" placeholder={t.profile_fullName} required value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                   <div className="grid gap-2">
                    <Label htmlFor="age">{t.profile_age}</Label>
                    <Input id="age" type="number" placeholder="e.g., 30" required value={age} onChange={(e) => setAge(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="income">{t.profile_annualIncome}</Label>
                    <Input id="income" type="number" placeholder="e.g., 500000" required value={income} onChange={(e) => setIncome(e.target.value)}/>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="profession">{t.profile_profession}</Label>
                    <Select required onValueChange={setProfession} value={profession}>
                        <SelectTrigger id="profession">
                        <SelectValue placeholder={t.profile_selectProfession} />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="salaried">{t.signup_salaried}</SelectItem>
                        <SelectItem value="business">{t.signup_business}</SelectItem>
                        <SelectItem value="student">{t.signup_student}</SelectItem>
                        <SelectItem value="other">{t.signup_other}</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>
                   <div className="grid gap-2">
                    <Label htmlFor="location">{t.profile_location}</Label>
                    <Input id="location" placeholder="e.g., Mumbai" required value={location} onChange={(e) => setLocation(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="language">{t.profile_language}</Label>
                    <Select value={language} onValueChange={(value) => setLanguage(value as any)}>
                        <SelectTrigger id="language">
                        <SelectValue placeholder={t.profile_selectLanguage} />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="hi">हिंदी</SelectItem>
                        <SelectItem value="ta">தமிழ்</SelectItem>
                        <SelectItem value="mr">मराठी</SelectItem>
                        </SelectContent>
                    </Select>
                  </div>
              </form>
            </CardContent>
            <CardFooter>
                 <Button type="submit" form="details-form" className="w-full h-12 text-base" disabled={isLoading}>
                    {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : 'Save & Continue'}
                 </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}


export default function SignupDetailsPage() {
    return (
        <LanguageProvider>
            <SignupDetailsPageContent />
        </LanguageProvider>
    );
}

