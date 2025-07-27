
'use client';

import { useState, useContext } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

export function EmiCalculatorCard() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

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
    <Card className="shadow-none border-none">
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
        <div className="flex items-center justify-between pt-2">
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
  );
}
