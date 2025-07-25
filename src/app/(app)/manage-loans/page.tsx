
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';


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
      totalInterestPayable: '',
      totalInterestRemaining: ''
  });


  const handleCalculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(interestRate) / 100 / 12;
    const n = parseFloat(tenure) * 12; // Tenure in months

    if (isNaN(p) || isNaN(r) || isNaN(n) || p <= 0 || r < 0 || n <= 0) {
      setCalculatedEmi('Invalid input');
      setRepaymentSchedule([]);
      return;
    }

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setCalculatedEmi(emi.toFixed(2));

    let balance = p;
    if (outstandingBalance && !isNaN(parseFloat(outstandingBalance))) {
        balance = parseFloat(outstandingBalance);
    }
    
    const schedule: RepaymentScheduleItem[] = [];
    let totalInterestPayable = 0;
    
    let tempBalance = p;
    for (let i = 0; i < n; i++) {
        const interest = tempBalance * r;
        totalInterestPayable += interest;
        const principalPayment = emi - interest;
        tempBalance -= principalPayment;
    }
    
    let currentBalance = balance;
    let remainingMonths = n;
    // If start date is provided, adjust schedule
    if (startDate) {
        const start = new Date(startDate);
        const now = new Date();
        const monthsElapsed = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
        remainingMonths = n - monthsElapsed;

        if (monthsElapsed > 0) {
            let pastBalance = p;
            for(let i=0; i < monthsElapsed; i++){
                const interestPaid = pastBalance * r;
                const principalPaid = emi - interestPaid;
                pastBalance -= principalPaid;
            }
            currentBalance = pastBalance;
        }
    }


    for (let i = 1; i <= remainingMonths; i++) {
      const interestPaid = currentBalance * r;
      const principalPaid = emi - interestPaid;
      currentBalance -= principalPaid;
      
      schedule.push({
          month: i + (n - remainingMonths),
          principalPaid: principalPaid.toFixed(2),
          interestPaid: interestPaid.toFixed(2),
          outstandingBalance: currentBalance > 0 ? currentBalance.toFixed(2) : '0.00',
      });
    }
     setRepaymentSchedule(schedule);

     const interestPaidToDate = totalInterestPayable - schedule.reduce((acc, item) => acc + parseFloat(item.interestPaid), 0);

     setLoanSummary({
        totalLoanValue: p.toFixed(2),
        monthlyEmi: emi.toFixed(2),
        remainingPrincipal: schedule.length > 0 ? schedule[schedule.length-1].outstandingBalance : '0.00',
        totalInterestPayable: totalInterestPayable.toFixed(2),
        totalInterestRemaining: (totalInterestPayable - interestPaidToDate).toFixed(2),
     });
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">Manage Your Loans</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Add & Track Your Loan</CardTitle>
            <CardDescription>Enter your loan details to calculate EMI and see your repayment schedule.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="loan-type">Loan Type</Label>
              <Input id="loan-type" placeholder="e.g., Personal Loan, Home Loan" value={loanType} onChange={(e) => setLoanType(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="principal">Original Principal Amount (₹)</Label>
              <Input id="principal" type="number" placeholder="e.g., 50000" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="interest-rate">Annual Interest Rate (%)</Label>
              <Input id="interest-rate" type="number" placeholder="e.g., 12.5" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tenure">Original Tenure (Years)</Label>
              <Input id="tenure" type="number" placeholder="e.g., 5" value={tenure} onChange={(e) => setTenure(e.target.value)} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="start-date">Loan Start Date</Label>
              <Input id="start-date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="outstanding-balance">Current Outstanding Balance (₹) (Optional)</Label>
              <Input id="outstanding-balance" type="number" placeholder="Leave blank to calculate from start" value={outstandingBalance} onChange={(e) => setOutstandingBalance(e.target.value)} />
            </div>
            <div className="flex justify-end">
              <Button onClick={handleCalculate}>Calculate & Track</Button>
            </div>
          </CardContent>
        </Card>

        <div className='space-y-6'>
            <Card>
                <CardHeader>
                    <CardTitle>Loan Summary</CardTitle>
                    <CardDescription>A summary of your entered loan details.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Monthly EMI</p>
                        <p className="text-xl font-bold">₹{loanSummary.monthlyEmi || '0.00'}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Total Interest Payable</p>
                        <p className="text-xl font-bold">₹{loanSummary.totalInterestPayable || '0.00'}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Remaining Principal</p>
                        <p className="text-xl font-bold">₹{loanSummary.remainingPrincipal || '0.00'}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Remaining Interest</p>
                        <p className="text-xl font-bold">₹{loanSummary.totalInterestRemaining || '0.00'}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>

        <Card>
            <CardHeader>
                <CardTitle>Amortization Schedule</CardTitle>
                <CardDescription>A detailed breakdown of your repayment plan.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ScrollArea className="h-96">
                    <Table>
                        <TableHeader className="sticky top-0 bg-background">
                            <TableRow>
                            <TableHead>Month</TableHead>
                            <TableHead>Principal Paid (₹)</TableHead>
                            <TableHead>Interest Paid (₹)</TableHead>
                            <TableHead>Outstanding Balance (₹)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {repaymentSchedule.length > 0 ? (
                                repaymentSchedule.map((item) => (
                                    <TableRow key={item.month}>
                                        <TableCell>{item.month}</TableCell>
                                        <TableCell>₹{item.principalPaid}</TableCell>
                                        <TableCell>₹{item.interestPaid}</TableCell>
                                        <TableCell>₹{item.outstandingBalance}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center h-24">
                                        Enter loan details and click "Calculate & Track" to see the repayment schedule.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                 </ScrollArea>
            </CardContent>
        </Card>
    </div>
  );
}
