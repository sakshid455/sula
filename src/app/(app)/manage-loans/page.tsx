
'use client';

import { useState, useContext } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash2 } from 'lucide-react';


interface RepaymentScheduleItem {
  month: number;
  principalPaid: string;
  interestPaid: string;
  outstandingBalance: string;
}

export default function ManageLoansPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const [loanType, setLoanType] = useState('');
  const [principal, setPrincipal] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [startDate, setStartDate] = useState('');
  const [outstandingBalance, setOutstandingBalance] = useState('');
  const [calculatedEmi, setCalculatedEmi] = useState('');
  const [repaymentSchedule, setRepaymentSchedule] = useState<RepaymentScheduleItem[]>([]);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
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
     setSelectedRows(new Set());

     const interestPaidToDate = totalInterestPayable - schedule.reduce((acc, item) => acc + parseFloat(item.interestPaid), 0);

     setLoanSummary({
        totalLoanValue: p.toFixed(2),
        monthlyEmi: emi.toFixed(2),
        remainingPrincipal: schedule.length > 0 ? schedule[schedule.length-1].outstandingBalance : '0.00',
        totalInterestPayable: totalInterestPayable.toFixed(2),
        totalInterestRemaining: (totalInterestPayable - interestPaidToDate).toFixed(2),
     });
  };

  const handleSelectRow = (month: number) => {
    setSelectedRows(prev => {
        const newSelected = new Set(prev);
        if (newSelected.has(month)) {
            newSelected.delete(month);
        } else {
            newSelected.add(month);
        }
        return newSelected;
    });
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
        setSelectedRows(new Set(repaymentSchedule.map(item => item.month)));
    } else {
        setSelectedRows(new Set());
    }
  };
  
  const handleDeleteSelected = () => {
    setRepaymentSchedule(prev => prev.filter(item => !selectedRows.has(item.month)));
    setSelectedRows(new Set());
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold font-headline">{t.manageLoans_title}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t.manageLoans_addTrackLoan}</CardTitle>
            <CardDescription>{t.manageLoans_addTrackLoanDesc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="loan-type">{t.manageLoans_loanType}</Label>
              <Input id="loan-type" placeholder="e.g., Personal Loan, Home Loan" value={loanType} onChange={(e) => setLoanType(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="principal">{t.manageLoans_originalPrincipal}</Label>
              <Input id="principal" type="number" placeholder="e.g., 50000" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="interest-rate">{t.manageLoans_annualInterestRate}</Label>
              <Input id="interest-rate" type="number" placeholder="e.g., 12.5" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tenure">{t.manageLoans_originalTenure}</Label>
              <Input id="tenure" type="number" placeholder="e.g., 5" value={tenure} onChange={(e) => setTenure(e.target.value)} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="start-date">{t.manageLoans_startDate}</Label>
              <Input id="start-date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="outstanding-balance">{t.manageLoans_outstandingBalance}</Label>
              <Input id="outstanding-balance" type="number" placeholder={t.manageLoans_outstandingBalancePlaceholder} value={outstandingBalance} onChange={(e) => setOutstandingBalance(e.target.value)} />
            </div>
            <div className="flex justify-end">
              <Button onClick={handleCalculate}>{t.manageLoans_calculateAndTrack}</Button>
            </div>
          </CardContent>
        </Card>

        <div className='space-y-6'>
            <Card>
                <CardHeader>
                    <CardTitle>{t.manageLoans_loanSummary}</CardTitle>
                    <CardDescription>{t.manageLoans_loanSummaryDesc}</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">{t.manageLoans_monthlyEMI}</p>
                        <p className="text-xl font-bold">₹{loanSummary.monthlyEmi || '0.00'}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">{t.manageLoans_totalInterestPayable}</p>
                        <p className="text-xl font-bold">₹{loanSummary.totalInterestPayable || '0.00'}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">{t.manageLoans_remainingPrincipal}</p>
                        <p className="text-xl font-bold">₹{loanSummary.remainingPrincipal || '0.00'}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">{t.manageLoans_remainingInterest}</p>
                        <p className="text-xl font-bold">₹{loanSummary.totalInterestRemaining || '0.00'}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>{t.manageLoans_amortizationSchedule}</CardTitle>
                    <CardDescription>{t.manageLoans_amortizationScheduleDesc}</CardDescription>
                </div>
                {selectedRows.size > 0 && (
                    <Button variant="destructive" size="icon" onClick={handleDeleteSelected}>
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete Selected</span>
                    </Button>
                )}
            </CardHeader>
            <CardContent>
                 <ScrollArea className="h-96">
                    <Table>
                        <TableHeader className="sticky top-0 bg-background">
                            <TableRow>
                            <TableHead className="w-[50px]">
                                <Checkbox
                                    checked={selectedRows.size === repaymentSchedule.length && repaymentSchedule.length > 0}
                                    onCheckedChange={(checked) => handleSelectAll(checked as boolean)}
                                    aria-label="Select all"
                                />
                            </TableHead>
                            <TableHead>{t.manageLoans_month}</TableHead>
                            <TableHead>{t.manageLoans_principalPaid}</TableHead>
                            <TableHead>{t.manageLoans_interestPaid}</TableHead>
                            <TableHead>{t.manageLoans_outstandingBalanceHeader}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {repaymentSchedule.length > 0 ? (
                                repaymentSchedule.map((item) => (
                                    <TableRow key={item.month} data-state={selectedRows.has(item.month) && "selected"}>
                                        <TableCell>
                                            <Checkbox
                                                checked={selectedRows.has(item.month)}
                                                onCheckedChange={() => handleSelectRow(item.month)}
                                                aria-label={`Select row ${item.month}`}
                                            />
                                        </TableCell>
                                        <TableCell>{item.month}</TableCell>
                                        <TableCell>₹{item.principalPaid}</TableCell>
                                        <TableCell>₹{item.interestPaid}</TableCell>
                                        <TableCell>₹{item.outstandingBalance}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center h-24">
                                        {t.manageLoans_enterDetailsPrompt}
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

    
