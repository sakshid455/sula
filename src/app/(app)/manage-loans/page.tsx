
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface RepaymentScheduleItem {
  month: number;
  principalPaid: string;
  interestPaid: string;
  outstandingBalance: string;
}

export default function ManageLoansPage() {
  const [loanType, setLoanType] = useState('');
  const [principal, setPrincipal] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [startDate, setStartDate] = useState('');
  const [outstandingBalance, setOutstandingBalance] = useState('');
  const [calculatedEmi, setCalculatedEmi] = useState('');
  const [repaymentSchedule, setRepaymentSchedule] = useState<RepaymentScheduleItem[]>([]);
  const [loanSummary, setLoanSummary] = useState({
      totalLoanValue: '',
      monthlyEmi: '',
      remainingPrincipal: '',
      totalInterest: '',
      totalInterestRemaining: ''
  });


  const handleCalculateEmi = () => {
    const p = parseFloat(principal);
    const r = parseFloat(interestRate) / 100 / 12;
    const n = parseFloat(tenure);

    if (isNaN(p) || isNaN(r) || isNaN(n) || p <= 0 || r < 0 || n <= 0) {
      setCalculatedEmi('Invalid input');
      setRepaymentSchedule([]);
      return;
    }

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setCalculatedEmi(emi.toFixed(2));

    let balance = parseFloat(outstandingBalance) || p;
    const schedule: RepaymentScheduleItem[] = [];
    let totalInterestPaid = 0;
    
    // Create a temporary balance to calculate total interest without affecting the main balance
    let tempBalance = p;
    let totalInterestCalculated = 0;
    for (let i = 0; i < n; i++) {
        const interest = tempBalance * r;
        const principalPayment = emi - interest;
        totalInterestCalculated += interest;
        tempBalance -= principalPayment;
    }


    for (let i = 1; i <= n; i++) {
      const interestPaid = balance * r;
      const principalPaid = emi - interestPaid;
      totalInterestPaid += interestPaid;
      balance -= principalPaid;
      
      schedule.push({
          month: i,
          principalPaid: principalPaid.toFixed(2),
          interestPaid: interestPaid.toFixed(2),
          outstandingBalance: balance > 0 ? balance.toFixed(2) : '0.00',
      });
    }
     setRepaymentSchedule(schedule);

     const remainingPrincipal = balance > 0 ? balance.toFixed(2) : '0.00';
     const totalInterestPaidSoFar = (p - (parseFloat(outstandingBalance) || p));
     
     // This is a simplified calculation for remaining interest
     const remainingInterest = totalInterestCalculated - totalInterestPaidSoFar;

     setLoanSummary({
        totalLoanValue: p.toFixed(2),
        monthlyEmi: emi.toFixed(2),
        remainingPrincipal: remainingPrincipal,
        totalInterest: totalInterestPaid.toFixed(2),
        totalInterestRemaining: remainingInterest > 0 ? remainingInterest.toFixed(2) : '0.00'
     });
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">Manage Your Loans</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Add a New Loan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="loan-type">Loan Type</Label>
              <Input id="loan-type" placeholder="e.g., Personal Loan, Home Loan" value={loanType} onChange={(e) => setLoanType(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="principal">Principal Amount (₹)</Label>
              <Input id="principal" type="number" placeholder="e.g., 50000" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="interest-rate">Interest Rate (%)</Label>
              <Input id="interest-rate" type="number" placeholder="e.g., 12.5" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tenure">Tenure (Months)</Label>
              <Input id="tenure" type="number" placeholder="e.g., 36" value={tenure} onChange={(e) => setTenure(e.target.value)} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="start-date">Start Date</Label>
              <Input id="start-date" type="date" placeholder="MM/DD/YYYY" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="outstanding-balance">Current Outstanding Balance (₹)</Label>
              <Input id="outstanding-balance" type="number" placeholder="e.g., 35000" value={outstandingBalance} onChange={(e) => setOutstandingBalance(e.target.value)} />
            </div>
            <div className="flex justify-end">
              <Button onClick={handleCalculateEmi}>Calculate EMI</Button>
            </div>
          </CardContent>
        </Card>

        <div className='space-y-6'>
            <Card>
                <CardHeader>
                    <CardTitle>EMI Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="calculated-emi">Calculated EMI (₹)</Label>
                        <Input id="calculated-emi" value={calculatedEmi ? `₹${calculatedEmi}` : ''} readOnly className="font-bold text-lg" />
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Loan Summary</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Total Loan Value</p>
                        <p className="text-xl font-bold">₹{loanSummary.totalLoanValue || '0.00'}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Monthly EMI</p>
                        <p className="text-xl font-bold">₹{loanSummary.monthlyEmi || '0.00'}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Remaining Principal</p>
                        <p className="text-xl font-bold">₹{loanSummary.remainingPrincipal || '0.00'}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Total Interest Paid / Remaining</p>
                        <p className="text-xl font-bold">₹{loanSummary.totalInterest || '0.00'} / ₹{loanSummary.totalInterestRemaining || '0.00'}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>

        <Card>
            <CardHeader>
                <CardTitle>Repayment Schedule</CardTitle>
                <CardDescription>A summary of your repayment plan over the loan tenure.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Month</TableHead>
                        <TableHead>Principal Paid (₹)</TableHead>
                        <TableHead>Interest Paid (₹)</TableHead>
                        <TableHead>Outstanding Balance (₹)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {repaymentSchedule.length > 0 ? (
                            repaymentSchedule.slice(0, 5).map((item) => (
                                <TableRow key={item.month}>
                                    <TableCell>{item.month}</TableCell>
                                    <TableCell>₹{item.principalPaid}</TableCell>
                                    <TableCell>₹{item.interestPaid}</TableCell>
                                    <TableCell>₹{item.outstandingBalance}</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center">
                                    Enter loan details and calculate EMI to see the repayment schedule.
                                </TableCell>
                            </TableRow>
                        )}
                         {repaymentSchedule.length > 5 && (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center font-bold">... and so on ...</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
