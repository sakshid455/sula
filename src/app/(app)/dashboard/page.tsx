
'use client';

import { useState, useContext, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { DollarSign, Percent, Calendar, User, TrendingUp, ShieldAlert, Bot } from 'lucide-react';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

const loansData = [
    { id: 'L001', name: 'homeLoan', principal: '₹50,00,000', nextEmi: '₹45,000', date: '05 Jul, 2024' },
    { id: 'L002', name: 'carLoan', principal: '₹8,00,000', nextEmi: '₹15,000', date: '10 Jul, 2024' },
    { id: 'L003', name: 'personalLoan', principal: '₹2,50,000', nextEmi: '₹8,500', date: '15 Jul, 2024' },
];

const emiPredictionData = [
  { month: 'Jul', emi: 68500 },
  { month: 'Aug', emi: 68500 },
  { month: 'Sep', emi: 68500 },
  { month: 'Oct', emi: 72000 },
  { month: 'Nov', emi: 72000 },
  { month: 'Dec', emi: 72000 },
  { month: 'Jan', emi: 60000 },
  { month: 'Feb', emi: 60000 },
  { month: 'Mar', emi: 60000 },
  { month: 'Apr', emi: 55000 },
  { month: 'May', emi: 55000 },
  { month: 'Jun', emi: 55000 },
];

export default function DashboardPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
 
  const loans = loansData.map(loan => ({
      ...loan,
      name: t[loan.name as keyof typeof t] as string
  }));

  const getGreeting = () => {
    return `${t.dashboard_greeting} User!`;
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t.myLoanPortfolio}</CardTitle>
            <CardDescription>{t.myLoanPortfolioDesc}</CardDescription>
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

        <Card>
            <CardHeader>
                <CardTitle>{t.dashboard_predictiveAnalytics}</CardTitle>
                <CardDescription>{t.dashboard_predictiveAnalyticsDesc}</CardDescription>
            </CardHeader>
            <CardContent>
                 <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={emiPredictionData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${Number(value)/1000}k`} />
                        <Tooltip
                            contentStyle={{
                            backgroundColor: "hsl(var(--background))",
                            borderColor: "hsl(var(--border))"
                            }}
                        />
                        <Line type="monotone" dataKey="emi" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="EMI" />
                    </LineChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-3">
                    <h4 className="font-semibold text-sm">{t.dashboard_keyInsights}</h4>
                     <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                        <TrendingUp className="size-5 text-amber-500 mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-medium text-sm">{t.dashboard_emiIncrease_title}</p>
                            <p className="text-xs text-muted-foreground">{t.dashboard_emiIncrease_desc}</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                        <ShieldAlert className="size-5 text-green-500 mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-medium text-sm">{t.dashboard_stressIndicator_title}</p>
                            <p className="text-xs text-muted-foreground">{t.dashboard_stressIndicator_desc}</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                        <Bot className="size-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-medium text-sm">{t.dashboard_earlyWarning_title}</p>
                            <p className="text-xs text-muted-foreground">{t.dashboard_earlyWarning_desc}</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
