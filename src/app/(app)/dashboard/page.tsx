
'use client';

import { useState, useContext, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DollarSign, Percent, Calendar, User } from 'lucide-react';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { getUserProfileAction } from '@/lib/actions';
import type { UserProfile } from '@/services/user.service';
import { getAuth } from 'firebase/auth';
import { firebaseApp } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';

const loansData = [
    { id: 'L001', name: 'homeLoan', principal: '₹50,00,000', nextEmi: '₹45,000', date: '05 Jul, 2024' },
    { id: 'L002', name: 'carLoan', principal: '₹8,00,000', nextEmi: '₹15,000', date: '10 Jul, 2024' },
    { id: 'L003', name: 'personalLoan', principal: '₹2,50,000', nextEmi: '₹8,500', date: '15 Jul, 2024' },
];

export default function DashboardPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth(firebaseApp);
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
        if (user) {
            setIsLoading(true);
            const result = await getUserProfileAction({ userId: user.uid });
            if (result.success && result.data) {
                setUserProfile(result.data);
            }
            setIsLoading(false);
        } else {
            setIsLoading(false);
        }
    });

    return () => unsubscribe();
  }, []);

  const loans = loansData.map(loan => ({
      ...loan,
      name: t[loan.name as keyof typeof t] as string
  }));

  const getGreeting = () => {
    if (isLoading) {
      return <Skeleton className="h-10 w-64" />;
    }
    if (userProfile?.name) {
      return `${t.dashboard_greeting}, ${userProfile.name}!`;
    }
    return t.appName;
  }

  return (
    <div className="flex flex-col gap-6">
      <Card className="relative w-full h-56 overflow-hidden rounded-lg">
        <Image 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSScjsBTww2ODKTkg6YLDrlBsL8gOMXQ6M3WA&s" 
            alt="Promotional banner" 
            fill
            objectFit="cover"
            className="rounded-lg"
            data-ai-hint="finance abstract"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex flex-col justify-center items-start p-12">
            <h1 className="text-4xl font-bold font-headline text-white shadow-lg">{getGreeting()}</h1>
        </div>
      </Card>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.totalLoanValue}</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹60,50,000</div>
            <p className="text-xs text-muted-foreground">{t.acrossActiveLoans(3)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.monthlyEMI}</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹68,500</div>
            <p className="text-xs text-muted-foreground">{t.totalForThisMonth}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.remainingPrincipal}</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹47,72,000</div>
            <p className="text-xs text-muted-foreground">{t.totalOutstandingAmount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t.interestPaidRemaining}</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹12.78L / ₹25.4L</div>
            <p className="text-xs text-muted-foreground">{t.acrossAllLoans}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{t.myLoanPortfolio}</CardTitle>
              <CardDescription>{t.myLoanPortfolioDesc}</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t.loanName}</TableHead>
                  <TableHead>{t.principal}</TableHead>
                  <TableHead>{t.nextEMI}</TableHead>
                  <TableHead>{t.dueDate}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loans.map((loan) => (
                  <TableRow key={loan.id}>
                    <TableCell className="font-medium">{loan.name}</TableCell>
                    <TableCell>{loan.principal}</TableCell>
                    <TableCell>{loan.nextEmi}</TableCell>
                    <TableCell>{loan.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

