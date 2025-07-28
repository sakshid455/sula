
'use client';

import { useState, useContext } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { signInAction } from '@/lib/auth/actions';
import { useRouter } from 'next/navigation';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import Link from 'next/link';

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required'),
});

type FormValues = z.infer<typeof formSchema>;

export default function LoginPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onEmailSubmit: SubmitHandler<FormValues> = async (values) => {
    setIsLoading(true);
    const result = await signInAction(values);
    if (result?.error) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: result.error,
      });
      setIsLoading(false);
    } else {
      toast({
        title: 'Login Successful',
        description: 'Welcome back!',
      });
      router.push('/dashboard');
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">{t.login_welcomeBack}</CardTitle>
        <CardDescription>{t.login_signInToContinue}</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onEmailSubmit)}>
          <CardContent className="grid gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.login_email}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="name@example.com"
                      required
                      type="email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.login_password}</FormLabel>
                  <FormControl>
                    <Input required type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading ? 'Logging in...' : t.login_login}
            </Button>
          </CardFooter>
        </form>
      </Form>
      <CardFooter className="flex-col gap-4">
        <div className="mt-4 text-center text-sm">
          {t.login_dontHaveAccount}{' '}
          <Link className="underline" href="/signup">
            {t.login_signUp}
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
