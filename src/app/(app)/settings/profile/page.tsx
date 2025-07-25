
'use client';

import { useContext, useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { useAuth } from '@/context/auth-context';
import { useToast } from '@/hooks/use-toast';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function ProfilePage() {
  const { language, setLanguage } = useContext(LanguageContext);
  const t = translations[language];
  const { user, loading } = useAuth();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [income, setIncome] = useState('');
  const [profession, setProfession] = useState('');
  const [location, setLocation] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      const fetchUserData = async () => {
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const data = userDoc.data();
          setName(data.name || user.displayName || '');
          setPhone(data.phone || user.phoneNumber || '');
          setAge(data.age || '');
          setIncome(data.income || '');
          setProfession(data.profession || '');
          setLocation(data.location || '');
          if (data.language) {
            setLanguage(data.language);
          }
        }
      };
      fetchUserData();
    }
  }, [user, setLanguage]);

  const handleSaveChanges = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await setDoc(userDocRef, {
        name,
        phone,
        age,
        income,
        profession,
        location,
        language
      }, { merge: true });

      toast({
        title: 'Profile Updated',
        description: 'Your changes have been saved successfully.',
      });
    } catch (error: any) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save changes. Please try again.',
      });
    }
    setIsSaving(false);
  };


  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">{t.profile_title}</h1>
        <p className="text-muted-foreground">{t.profile_description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.profile_picture}</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={user?.photoURL || "https://placehold.co/80x80"} alt="User Avatar" />
            <AvatarFallback>{user?.email?.[0].toUpperCase() || 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex gap-2">
            <Button disabled>{t.profile_uploadNew}</Button>
            <Button variant="outline" disabled>{t.profile_remove}</Button>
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
              <Input id="name" placeholder={t.profile_fullName} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">{t.profile_email}</Label>
              <Input id="email" type="email" placeholder="m@example.com" value={user?.email || ''} disabled />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">{t.profile_phone}</Label>
              <Input id="phone" type="tel" placeholder={t.profile_phone} value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="age">{t.profile_age}</Label>
              <Input id="age" type="number" placeholder="e.g., 30" value={age} onChange={(e) => setAge(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="income">{t.profile_annualIncome}</Label>
              <Input id="income" type="number" placeholder="e.g., 500000" value={income} onChange={(e) => setIncome(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="profession">{t.profile_profession}</Label>
              <Select value={profession} onValueChange={setProfession}>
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
              <Input id="location" placeholder="e.g., New York" value={location} onChange={(e) => setLocation(e.target.value)} />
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
        <Button onClick={handleSaveChanges} disabled={isSaving}>{isSaving ? 'Saving...' : t.saveChanges}</Button>
      </div>
    </div>
  )
}
