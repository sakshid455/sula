
'use client';

import { useContext } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { EmiCalculatorCard } from '@/components/emi-calculator-card';

export default function ProfilePage() {
  const { language, setLanguage } = useContext(LanguageContext);
  const t = translations[language];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">{t.profile_title}</h1>
        <p className="text-muted-foreground">{t.profile_description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
            <EmiCalculatorCard />
        </div>
        <div className="lg:col-span-2 flex flex-col gap-6">
            <Card>
                <CardHeader>
                <CardTitle>{t.profile_picture}</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                    <AvatarImage src={"https://placehold.co/80x80"} alt="User Avatar" />
                    <AvatarFallback>{'U'}</AvatarFallback>
                </Avatar>
                <div className="flex gap-2">
                    <Button>{t.profile_uploadNew}</Button>
                    <Button variant="outline">{t.profile_remove}</Button>
                </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>{t.profile_userProfile}</CardTitle>
                <CardDescription>{t.profile_userProfileDesc}</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="grid gap-2">
                    <Label htmlFor="name">{t.profile_fullName}</Label>
                    <Input id="name" placeholder={t.profile_fullName} />
                    </div>
                    <div className="grid gap-2">
                    <Label htmlFor="email">{t.profile_email}</Label>
                    <Input id="email" type="email" placeholder="m@example.com" />
                    </div>
                    <div className="grid gap-2">
                    <Label htmlFor="phone">{t.profile_phone}</Label>
                    <Input id="phone" type="tel" placeholder={t.profile_phone} />
                    </div>
                    <div className="grid gap-2">
                    <Label htmlFor="age">{t.profile_age}</Label>
                    <Input id="age" type="number" placeholder="e.g., 30" />
                    </div>
                    <div className="grid gap-2">
                    <Label htmlFor="income">{t.profile_annualIncome}</Label>
                    <Input id="income" type="number" placeholder="e.g., 500000" />
                    </div>
                    <div className="grid gap-2">
                    <Label htmlFor="profession">{t.profile_profession}</Label>
                    <Select>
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
                    <Input id="location" placeholder="e.g., New York" />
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
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button>{t.saveChanges}</Button>
            </div>
        </div>
      </div>
    </div>
  )
}
