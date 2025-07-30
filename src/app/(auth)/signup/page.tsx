
'use client';

import { useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createUserWithEmailAndPassword, updateProfile, RecaptchaVerifier, signInWithPhoneNumber, type ConfirmationResult } from 'firebase/auth';
import { auth } from '@/lib/firebase';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { LanguageContext, Language } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

const baseSchema = z.object({
  fullName: z.string().min(2, { message: "Full name is required." }),
  age: z.coerce.number().min(18, { message: "You must be at least 18." }),
  annualIncome: z.coerce.number().min(0, { message: "Annual income is required." }),
  profession: z.string({ required_error: "Please select a profession." }),
  location: z.string().min(2, { message: "Location is required." }),
  language: z.string({ required_error: "Please select a language." }),
});

const emailSchema = baseSchema.extend({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

const phoneSchema = baseSchema.extend({
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, { message: 'Please enter a valid phone number with country code.' }),
});

const otpSchema = z.object({
  otp: z.string().length(6, { message: 'OTP must be 6 digits.' }),
});

type EmailFormValues = z.infer<typeof emailSchema>;
type PhoneFormValues = z.infer<typeof phoneSchema>;
type OtpFormValues = z.infer<typeof otpSchema>;

export default function SignupPage() {
  const { language, setLanguage } = useContext(LanguageContext);
  const t = translations[language];
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

  const emailForm = useForm<EmailFormValues>({ resolver: zodResolver(emailSchema) });
  const phoneForm = useForm<PhoneFormValues>({ resolver: zodResolver(phoneSchema) });
  const otpForm = useForm<OtpFormValues>({ resolver: zodResolver(otpSchema) });

  const handleProfileUpdate = async (fullName: string) => {
    if (auth.currentUser) {
      await updateProfile(auth.currentUser, { displayName: fullName });
    }
  };

  const onEmailSubmit = async (data: EmailFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      await handleProfileUpdate(data.fullName);
      // Here you would typically save other profile data (age, income etc.) to a database like Firestore
      console.log('Profile data to save:', data);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {},
      });
    }
  };

  const onPhoneSubmit = async (data: PhoneFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      setupRecaptcha();
      const appVerifier = window.recaptchaVerifier;
      const result = await signInWithPhoneNumber(auth, data.phone, appVerifier);
      setConfirmationResult(result);
      setStep('otp');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const onOtpSubmit = async (data: OtpFormValues) => {
    setIsLoading(true);
    setError(null);
    if (!confirmationResult) {
      setError('Confirmation result not found. Please try again.');
      setIsLoading(false);
      return;
    }
    try {
      await confirmationResult.confirm(data.otp);
      const phoneFormData = phoneForm.getValues();
      await handleProfileUpdate(phoneFormData.fullName);
      // Here you would typically save other profile data (age, income etc.) to a database like Firestore
      console.log('Profile data to save:', phoneFormData);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const ProfileFields = ({ form }: { form: any }) => (
    <>
      <FormField name="fullName" control={form.control} render={({ field }) => (<FormItem><FormLabel>{t.profile_fullName}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
      <div className="grid grid-cols-2 gap-4">
        <FormField name="age" control={form.control} render={({ field }) => (<FormItem><FormLabel>{t.profile_age}</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField name="annualIncome" control={form.control} render={({ field }) => (<FormItem><FormLabel>{t.profile_annualIncome}</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
      </div>
      <FormField name="profession" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>{t.profile_profession}</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl><SelectTrigger><SelectValue placeholder={t.profile_selectProfession} /></SelectTrigger></FormControl>
                <SelectContent><SelectItem value="salaried">{t.signup_salaried}</SelectItem><SelectItem value="business">{t.signup_business}</SelectItem><SelectItem value="student">{t.signup_student}</SelectItem><SelectItem value="other">{t.signup_other}</SelectItem></SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
        <FormField name="location" control={form.control} render={({ field }) => (<FormItem><FormLabel>{t.profile_location}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField name="language" control={form.control} render={({ field }) => (
          <FormItem>
            <FormLabel>{t.profile_language}</FormLabel>
            <Select onValueChange={(value) => { field.onChange(value); setLanguage(value as Language); }} defaultValue={field.value}>
                <FormControl><SelectTrigger><SelectValue placeholder={t.profile_selectLanguage} /></SelectTrigger></FormControl>
                <SelectContent><SelectItem value="en">{t.signup_english}</SelectItem><SelectItem value="hi">{t.signup_hindi}</SelectItem><SelectItem value="ta">{t.signup_tamil}</SelectItem><SelectItem value="mr">{t.signup_marathi}</SelectItem></SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
    </>
  );

  return (
    <>
      <div id="recaptcha-container"></div>
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{t.signup_welcome}</CardTitle>
          <CardDescription>{t.signup_createAccount}</CardDescription>
        </CardHeader>
        <CardContent>
          {error && <Alert variant="destructive" className="mb-4"><AlertTitle>Signup Failed</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
          <Tabs defaultValue="email">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email">{t.signup_withEmail}</TabsTrigger>
              <TabsTrigger value="phone">{t.signup_withPhone}</TabsTrigger>
            </TabsList>
            <TabsContent value="email">
              <Form {...emailForm}>
                <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4 pt-4">
                  <FormField name="email" control={emailForm.control} render={({ field }) => (<FormItem><FormLabel>{t.signup_email}</FormLabel><FormControl><Input placeholder="name@example.com" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField name="password" control={emailForm.control} render={({ field }) => (<FormItem><FormLabel>{t.signup_password}</FormLabel><FormControl><Input type="password" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <ProfileFields form={emailForm} />
                  <Button type="submit" className="w-full" disabled={isLoading}>{isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{t.signup_signUp}</Button>
                </form>
              </Form>
            </TabsContent>
            <TabsContent value="phone">
              {step === 'details' && (
                <Form {...phoneForm}>
                  <form onSubmit={phoneForm.handleSubmit(onPhoneSubmit)} className="space-y-4 pt-4">
                    <FormField name="phone" control={phoneForm.control} render={({ field }) => (<FormItem><FormLabel>{t.signup_phoneNumber}</FormLabel><FormControl><Input placeholder="+91 98765 43210" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <ProfileFields form={phoneForm} />
                    <Button type="submit" className="w-full" disabled={isLoading}>{isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{t.login_sendOTP}</Button>
                  </form>
                </Form>
              )}
              {step === 'otp' && (
                <Form {...otpForm}>
                  <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-4 pt-4">
                    <FormField name="otp" control={otpForm.control} render={({ field }) => (<FormItem><FormLabel>{t.signup_otp}</FormLabel><FormControl><Input placeholder="123456" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <Button type="submit" className="w-full" disabled={isLoading}>{isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{t.signup_verifyOtp}</Button>
                  </form>
                </Form>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-center text-sm">
          <p>{t.signup_alreadyHaveAccount} <Link href="/login" className="underline">{t.signup_login}</Link></p>
        </CardFooter>
      </Card>
    </>
  );
}

declare global {
  interface Window {
    recaptchaVerifier: RecaptchaVerifier;
  }
}
