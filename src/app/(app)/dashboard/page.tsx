
'use client';

import { useState, useContext } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { DollarSign, Percent, Calendar } from 'lucide-react';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

export default function DashboardPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const loans = [
    { id: 'L001', name: t.homeLoan, principal: '₹50,00,000', nextEmi: '₹45,000', date: '05 Jul, 2024' },
    { id: 'L002', name: t.carLoan, principal: '₹8,00,000', nextEmi: '₹15,000', date: '10 Jul, 2024' },
    { id: 'L003', name: t.personalLoan, principal: '₹2,50,000', nextEmi: '₹8,500', date: '15 Jul, 2024' },
  ];

  const [loanAmount, setLoanAmount] = useState('500000');
  const [interestRate, setInterestRate] = useState('8.5');
  const [loanTenure, setLoanTenure] = useState('5');
  const [emi, setEmi] = useState<string | null>('10255.65');

  const calculateEmi = () => {
    const p = parseFloat(loanAmount);
    const r = parseFloat(interestRate) / 100 / 12;
    const n = parseFloat(loanTenure) * 12;

    if (p > 0 && r > 0 && n > 0) {
      const emiValue = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setEmi(emiValue.toFixed(2));
    } else {
      setEmi(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <Card className="relative w-full h-56 overflow-hidden rounded-lg">
        <Image 
            src="https://placehold.co/1200x300.png" 
            alt="Promotional banner" 
            layout="fill" 
            objectFit="cover"
            data-ai-hint="financial planning"
            className="rounded-lg"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center items-start p-12">
            <h1 className="text-4xl font-bold font-headline text-white shadow-lg">Welcome to your Financial Dashboard</h1>
            <p className="text-lg text-white/90 mt-2 shadow-md">All your financial needs, in one place.</p>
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

      <div className="grid gap-6 md:grid-cols-2">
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
            <CardTitle>{t.emiCalculator}</CardTitle>
            <CardDescription>{t.emiCalculatorDesc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="loan-amount">{t.loanAmount} (₹)</Label>
              <Input id="loan-amount" type="number" placeholder="e.g., 500000" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="interest-rate">{t.interestRate} (%)</Label>
              <Input id="interest-rate" type="number" placeholder="e.g., 8.5" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="loan-tenure">{t.loanTenure} (Years)</Label>
              <Input id="loan-tenure" type="number" placeholder="e.g., 5" value={loanTenure} onChange={(e) => setLoanTenure(e.target.value)} />
            </div>
            <div className="flex items-center justify-between">
              <Button onClick={calculateEmi}>{t.calculateEMI}</Button>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">{t.yourEMI}</p>
                <p className="text-2xl font-bold">
                  {emi ? `₹${Number(emi).toLocaleString('en-IN')}` : '₹0'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
