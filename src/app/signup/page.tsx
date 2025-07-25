
'use client';

import { useState, useContext, useEffect } from 'react';
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import { useRouter } from 'next/navigation';
import { LanguageProvider, LanguageContext, Language } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { useAuth } from '@/context/auth-context';
import { useToast } from '@/hooks/use-toast';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Toaster } from '@/components/ui/toaster';


function RegisterPageContent() {
  const { language, setLanguage } = useContext(LanguageContext);
  const t = translations[language];
  const { signupWithEmail, signupWithOtp } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);
  const [otpSent, setOtpSent] = useState(false);

  // Shared state for additional user details
  const [age, setAge] = useState('');
  const [income, setIncome] = useState('');
  const [profession, setProfession] = useState('');
  const [location, setLocation] = useState('');

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signupWithEmail(email, password, { age, income, profession, location, language });
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: error.message,
      });
    }
  };

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {
          // reCAPTCHA solved
        },
      });
    }
  };
  
  useEffect(() => {
    setupRecaptcha();
  }, []);

  const handlePhoneSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const appVerifier = window.recaptchaVerifier;
      const result = await signInWithPhoneNumber(auth, `+${phone}`, appVerifier);
      setConfirmationResult(result);
      setOtpSent(true);
      toast({
        title: 'OTP Sent',
        description: 'An OTP has been sent to your phone number.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Failed to send OTP',
        description: error.message,
      });
    }
  };

  const handleOtpVerifyAndSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signupWithOtp(confirmationResult, otp, { age, income, profession, location, language });
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: error.message,
      });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div id="recaptcha-container"></div>
      <header className="flex items-center justify-between whitespace-nowrap border-b bg-card px-10 py-3">
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary"><path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path></svg>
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
               <form onSubmit={handleEmailSignup} className="grid gap-4">
                  <div className="grid gap-2">
                      <Label htmlFor="email-signup">{t.signup_email}</Label>
                      <Input id="email-signup" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="password-signup">{t.signup_password}</Label>
                      <Input id="password-signup" type="password" placeholder={t.signup_password} required value={password} onChange={(e) => setPassword(e.target.value)} />
                  </div>
                   <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="age-email">{t.signup_age}</Label>
                        <Input id="age-email" type="number" placeholder="e.g., 30" value={age} onChange={(e) => setAge(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="income-email">{t.signup_annualIncome}</Label>
                        <Input id="income-email" type="number" placeholder="e.g., 500000" value={income} onChange={(e) => setIncome(e.target.value)} />
                    </div>
                   </div>
                   <div className="grid gap-2">
                        <Label htmlFor="profession-email">{t.signup_profession}</Label>
                        <Select value={profession} onValueChange={setProfession}>
                            <SelectTrigger id="profession-email">
                                <SelectValue placeholder={t.signup_selectProfession} />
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
                        <Label htmlFor="location-email">{t.signup_location}</Label>
                        <Input id="location-email" placeholder="e.g., New York" value={location} onChange={(e) => setLocation(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="language-email">{t.signup_language}</Label>
                        <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                            <SelectTrigger id="language-email">
                                <SelectValue placeholder={t.signup_selectLanguage} />
                            </SelectTrigger>
                            <SelectContent>
                                  <SelectItem value="en">English</SelectItem>
                                  <SelectItem value="hi">हिंदी</SelectItem>
                                  <SelectItem value="ta">தமிழ்</SelectItem>
                                  <SelectItem value="mr">मराठी</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                  <Button type="submit" className="w-full h-12 text-base">
                      {t.signup_signUp}
                  </Button>
              </form>
            </TabsContent>
            <TabsContent value="phone" className="pt-6">
              <form onSubmit={otpSent ? handleOtpVerifyAndSignup : handlePhoneSignup} className="space-y-4">
                  {!otpSent ? (
                    <div className="grid gap-2">
                        <Label htmlFor="phone-signup">{t.signup_phoneNumber}</Label>
                        <Input id="phone-signup" type="tel" placeholder="919876543210" required value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                  ) : (
                    <div className="grid gap-2">
                        <Label htmlFor="otp-signup">{t.signup_otp}</Label>
                        <Input id="otp-signup" placeholder={t.signup_otp} required value={otp} onChange={(e) => setOtp(e.target.value)} />
                    </div>
                  )}
                   <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="age-phone">{t.signup_age}</Label>
                        <Input id="age-phone" type="number" placeholder="e.g., 30" value={age} onChange={(e) => setAge(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="income-phone">{t.signup_annualIncome}</Label>
                        <Input id="income-phone" type="number" placeholder="e.g., 500000" value={income} onChange={(e) => setIncome(e.target.value)} />
                    </div>
                   </div>
                   <div className="grid gap-2">
                        <Label htmlFor="profession-phone">{t.signup_profession}</Label>
                        <Select value={profession} onValueChange={setProfession}>
                            <SelectTrigger id="profession-phone">
                                <SelectValue placeholder={t.signup_selectProfession} />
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
                        <Label htmlFor="location-phone">{t.signup_location}</Label>
                        <Input id="location-phone" placeholder="e.g., New York" value={location} onChange={(e) => setLocation(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="language-phone">{t.signup_language}</Label>
                        <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                            <SelectTrigger id="language-phone">
                                <SelectValue placeholder={t.signup_selectLanguage} />
                            </SelectTrigger>
                            <SelectContent>
                                  <SelectItem value="en">English</SelectItem>
                                  <SelectItem value="hi">हिंदी</SelectItem>
                                  <SelectItem value="ta">தமிழ்</SelectItem>
                                  <SelectItem value="mr">मराठी</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                  <Button type="submit" className="w-full h-12 text-base">
                      {otpSent ? t.signup_verifyOtp : t.login_sendOTP}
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
      <Toaster />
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
