
'use client';

import { useContext } from 'react';
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Link from 'next/link'
import { LanguageProvider, LanguageContext, Language } from '@/context/language-context';
import { translations } from '@/lib/translations';

function RegisterPageContent() {
  const { language, setLanguage } = useContext(LanguageContext);
  const t = translations[language];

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
               <div className="grid gap-4">
                  <div className="grid gap-2">
                      <Label htmlFor="email">{t.signup_email}</Label>
                      <Input id="email" type="email" placeholder="m@example.com" required />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="password">{t.signup_password}</Label>
                      <Input id="password" type="password" placeholder={t.signup_password} required />
                  </div>
                   <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="age-email">{t.signup_age}</Label>
                        <Input id="age-email" type="number" placeholder="e.g., 30" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="income-email">{t.signup_annualIncome}</Label>
                        <Input id="income-email" type="number" placeholder="e.g., 500000" />
                    </div>
                   </div>
                   <div className="grid gap-2">
                        <Label htmlFor="profession-email">{t.signup_profession}</Label>
                        <Select>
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
                        <Input id="location-email" placeholder="e.g., New York" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="language-email">{t.signup_language}</Label>
                        <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                            <SelectTrigger id="language-email">
                                <SelectValue placeholder={t.signup_selectLanguage} />
                            </SelectTrigger>
                            <SelectContent>
                                  <SelectItem value="en">{t.signup_english}</SelectItem>
                                  <SelectItem value="hi">{t.signup_hindi}</SelectItem>
                                  <SelectItem value="ta">{t.signup_tamil}</SelectItem>
                                  <SelectItem value="mr">{t.signup_marathi}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                  <Button type="submit" className="w-full h-12 text-base asChild">
                      <Link href="/dashboard">{t.signup_signUp}</Link>
                  </Button>
              </div>
            </TabsContent>
            <TabsContent value="phone" className="pt-6">
              <div className="space-y-4">
                  <div className="grid gap-2">
                      <Label htmlFor="phone">{t.signup_phoneNumber}</Label>
                      <Input id="phone" type="tel" placeholder={t.signup_phoneNumber} required />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="otp">{t.signup_otp}</Label>
                      <Input id="otp" placeholder={t.signup_otp} required />
                  </div>
                   <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="age-phone">{t.signup_age}</Label>
                        <Input id="age-phone" type="number" placeholder="e.g., 30" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="income-phone">{t.signup_annualIncome}</Label>
                        <Input id="income-phone" type="number" placeholder="e.g., 500000" />
                    </div>
                   </div>
                   <div className="grid gap-2">
                        <Label htmlFor="profession-phone">{t.signup_profession}</Label>
                        <Select>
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
                        <Input id="location-phone" placeholder="e.g., New York" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="language-phone">{t.signup_language}</Label>
                        <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                            <SelectTrigger id="language-phone">
                                <SelectValue placeholder={t.signup_selectLanguage} />
                            </SelectTrigger>
                            <SelectContent>
                                  <SelectItem value="en">{t.signup_english}</SelectItem>
                                  <SelectItem value="hi">{t.signup_hindi}</SelectItem>
                                  <SelectItem value="ta">{t.signup_tamil}</SelectItem>
                                  <SelectItem value="mr">{t.signup_marathi}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                  <Button type="submit" className="w-full h-12 text-base asChild">
                      <Link href="/dashboard">{t.signup_verifyOtp}</Link>
                  </Button>
              </div>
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

    