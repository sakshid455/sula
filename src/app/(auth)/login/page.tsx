
'use client';

import { useState, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { signInAction } from '@/lib/auth/actions';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { signInWithPopup, RecaptchaVerifier, signInWithPhoneNumber, type ConfirmationResult } from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';

const emailFormSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const phoneFormSchema = z.object({
    phone: z.string().min(10, 'Phone number must be at least 10 digits'),
});

const otpFormSchema = z.object({
    otp: z.string().length(6, 'OTP must be 6 digits'),
});

type EmailFormValues = z.infer<typeof emailFormSchema>;
type PhoneFormValues = z.infer<typeof phoneFormSchema>;
type OtpFormValues = z.infer<typeof otpFormSchema>;

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
      <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
      <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
      <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.021,35.591,44,30.138,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
    </svg>
  );

export default function LoginPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

  const emailForm = useForm<EmailFormValues>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: { email: '', password: '' },
  });

  const phoneForm = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneFormSchema),
    defaultValues: { phone: '' },
  });

  const otpForm = useForm<OtpFormValues>({
    resolver: zodResolver(otpFormSchema),
    defaultValues: { otp: '' },
  });

  const onEmailSubmit = async (values: EmailFormValues) => {
    setIsLoading(true);
    const result = await signInAction(values);
    if (result?.error) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: result.error,
      });
    }
    // On success, the layout's useEffect will handle the redirect.
    setIsLoading(false);
  };
  
  const setupRecaptcha = () => {
    if (!(window as any).recaptchaVerifier) {
      (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
        }
      });
    }
    return (window as any).recaptchaVerifier;
  };
  

  const onPhoneSubmit = async (values: PhoneFormValues) => {
    setIsLoading(true);
    const appVerifier = setupRecaptcha();
    const phoneNumber = `+91${values.phone}`;

    try {
        const result = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
        setConfirmationResult(result);
        setShowOtpForm(true);
        toast({
            title: 'OTP Sent',
            description: `An OTP has been sent to ${phoneNumber}.`,
        });
    } catch (error: any) {
        toast({
            variant: 'destructive',
            title: 'Failed to send OTP',
            description: error.message,
        });
        // Reset reCAPTCHA
        if ((window as any).recaptchaVerifier) {
            (window as any).recaptchaVerifier.render().then((widgetId: any) => {
                grecaptcha.reset(widgetId);
            });
        }
    }
    setIsLoading(false);
  };
  
  const onOtpSubmit = async (values: OtpFormValues) => {
    setIsLoading(true);
    if (!confirmationResult) {
        toast({ variant: 'destructive', title: 'Something went wrong. Please try again.' });
        setIsLoading(false);
        return;
    }
    try {
        await confirmationResult.confirm(values.otp);
        // On success, redirect is handled by AuthProvider
    } catch(error: any) {
        toast({
            variant: 'destructive',
            title: 'Invalid OTP',
            description: 'The OTP you entered is incorrect. Please try again.',
        });
    }
    setIsLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      // On success, redirect is handled by AuthProvider
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Google Sign-In Failed',
        description: error.message,
      });
    }
    setIsLoading(false);
  };

  return (
    <>
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">{t.login_welcomeBack}</CardTitle>
        <CardDescription>{t.login_signInToContinue}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs defaultValue="email">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="email">{t.login_withEmail}</TabsTrigger>
                <TabsTrigger value="phone">{t.login_withPhone}</TabsTrigger>
            </TabsList>
            <TabsContent value="email">
                <Form {...emailForm}>
                    <form onSubmit={emailForm.handleSubmit(onEmailSubmit)} className="space-y-4 pt-4">
                         <FormField
                            control={emailForm.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem className="space-y-2">
                                <Label htmlFor="email">{t.login_email}</Label>
                                <FormControl>
                                    <Input id="email" type="email" placeholder="m@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        <FormField
                            control={emailForm.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem className="space-y-2">
                                <Label htmlFor="password">{t.login_password}</Label>
                                <FormControl>
                                    <Input id="password" type="password" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading ? 'Logging in...' : t.login_login}
                        </Button>
                    </form>
                </Form>
            </TabsContent>
            <TabsContent value="phone">
               {!showOtpForm ? (
                 <Form {...phoneForm}>
                    <form onSubmit={phoneForm.handleSubmit(onPhoneSubmit)} className="space-y-4 pt-4">
                        <FormField
                            control={phoneForm.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem className="space-y-2">
                                    <Label htmlFor="phone">{t.login_phoneNumber}</Label>
                                    <FormControl>
                                        <div className="flex items-center">
                                            <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-background text-sm text-muted-foreground h-10">+91</span>
                                            <Input id="phone" type="tel" placeholder="9876543210" {...field} className="rounded-l-none"/>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading ? 'Sending OTP...' : t.login_sendOTP}
                        </Button>
                    </form>
                 </Form>
               ) : (
                <Form {...otpForm}>
                    <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-4 pt-4">
                        <FormField
                            control={otpForm.control}
                            name="otp"
                            render={({ field }) => (
                                <FormItem className="space-y-2">
                                    <Label htmlFor="otp">{t.signup_otp}</Label>
                                    <FormControl>
                                        <Input id="otp" type="text" placeholder="123456" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading ? 'Verifying...' : t.signup_verifyOtp}
                        </Button>
                    </form>
                </Form>
               )}
            </TabsContent>
        </Tabs>

         <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
        </div>

        <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isLoading}>
            <GoogleIcon />
            Sign in with Google
        </Button>
      </CardContent>
      <CardFooter>
        <div className="text-center text-sm w-full">
            {t.login_dontHaveAccount}{' '}
            <Link href="/signup" className="underline">
            {t.login_signUp}
            </Link>
        </div>
      </CardFooter>
    </Card>
    <div id="recaptcha-container"></div>
    </>
  );
}
