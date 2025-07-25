
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { DollarSign, Percent, Calendar } from 'lucide-react';

export default function DashboardPage() {
  const loans = [
    { id: 'L001', name: 'Home Loan', principal: '₹50,00,000', nextEmi: '₹45,000', date: '05 Jul, 2024' },
    { id: 'L002', name: 'Car Loan', principal: '₹8,00,000', nextEmi: '₹15,000', date: '10 Jul, 2024' },
    { id: 'L003', name: 'Personal Loan', principal: '₹2,50,000', nextEmi: '₹8,500', date: '15 Jul, 2024' },
  ];

  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [loanTenure, setLoanTenure] = useState('');
  const [emi, setEmi] = useState<string | null>(null);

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
      <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Loan Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹60,50,000</div>
            <p className="text-xs text-muted-foreground">Across 3 active loans</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly EMI</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹68,500</div>
            <p className="text-xs text-muted-foreground">Total for this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining Principal</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹47,72,000</div>
            <p className="text-xs text-muted-foreground">Total outstanding amount</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Interest Paid / Remaining</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹12.78L / ₹25.4L</div>
            <p className="text-xs text-muted-foreground">Across all loans</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>My Loan Portfolio</CardTitle>
            <CardDescription>Overview of your active loans and upcoming EMIs.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Loan Name</TableHead>
                  <TableHead>Principal</TableHead>
                  <TableHead>Next EMI</TableHead>
                  <TableHead>Due Date</TableHead>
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
            <CardTitle>EMI Calculator</CardTitle>
            <CardDescription>Quickly calculate your Equated Monthly Installment.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="loan-amount">Loan Amount (₹)</Label>
              <Input id="loan-amount" type="number" placeholder="e.g., 500000" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="interest-rate">Interest Rate (%)</Label>
              <Input id="interest-rate" type="number" placeholder="e.g., 8.5" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="loan-tenure">Loan Tenure (Years)</Label>
              <Input id="loan-tenure" type="number" placeholder="e.g., 5" value={loanTenure} onChange={(e) => setLoanTenure(e.target.value)} />
            </div>
            <div className="flex items-center justify-between">
              <Button onClick={calculateEmi}>Calculate EMI</Button>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Your EMI</p>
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
