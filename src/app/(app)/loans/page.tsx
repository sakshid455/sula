
'use client';

import { useContext } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Landmark, Car, User, BookOpen, Briefcase } from 'lucide-react';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

const LoanIcon = ({ type, className }: { type: string; className: string }) => {
  switch (type) {
    case 'car':
      return <Car className={className} />;
    case 'user':
      return <User className={className} />;
    case 'book-open':
      return <BookOpen className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'landmark':
    default:
      return <Landmark className={className} />;
  }
};


export default function LoansPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const loanOptions = [
    { bankKey: 'provider_sbi', interest: '8.5%', tenure: '20 Years', processingFee: '0.5%', typeKey: 'loanType_home', logo: 'landmark' },
    { bankKey: 'provider_hdfc', interest: '10.2%', tenure: '7 Years', processingFee: '1.0%', typeKey: 'loanType_vehicle', logo: 'car' },
    { bankKey: 'provider_icici', interest: '12.5%', tenure: '5 Years', processingFee: '2.0%', typeKey: 'loanType_personal', logo: 'user' },
    { bankKey: 'provider_pnb', interest: '9.1%', tenure: '10 Years', processingFee: '0.25%', typeKey: 'loanType_education', logo: 'book-open' },
    { bankKey: 'provider_axis', interest: '11.8%', tenure: '5 Years', processingFee: '1.5%', typeKey: 'loanType_business', logo: 'briefcase' },
    { bankKey: 'provider_bob', interest: '11.5%', tenure: '3 Years', processingFee: '1.75%', typeKey: 'loanType_personal', logo: 'landmark' },
    { bankKey: 'provider_union', interest: '8.7%', tenure: '25 Years', processingFee: '0.45%', typeKey: 'loanType_home', logo: 'landmark' },
    { bankKey: 'provider_kotak', interest: '10.99%', tenure: '5 Years', processingFee: '1.25%', typeKey: 'loanType_personal', logo: 'user' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">{t.loans_title}</h1>
        <p className="text-muted-foreground">{t.loans_description}</p>
      </div>
      
      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="grid gap-2">
              <Label htmlFor="loan-type">{t.loans_loanType}</Label>
              <Select>
                <SelectTrigger id="loan-type">
                  <SelectValue placeholder={t.loans_selectLoanType} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gold">{t.loanType_gold}</SelectItem>
                  <SelectItem value="home">{t.loanType_home}</SelectItem>
                  <SelectItem value="education">{t.loanType_education}</SelectItem>
                  <SelectItem value="personal">{t.loanType_personal}</SelectItem>
                  <SelectItem value="business">{t.loanType_business}</SelectItem>
                  <SelectItem value="vehicle">{t.loanType_vehicle}</SelectItem>
                  <SelectItem value="agriculture">{t.loanType_agriculture}</SelectItem>
                  <SelectItem value="loan-against-property">{t.loanType_loanAgainstProperty}</SelectItem>
                  <SelectItem value="microfinance">{t.loanType_microfinance}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="amount">{t.loans_loanAmount}</Label>
              <Input id="amount" placeholder="e.g., 500000" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tenure">{t.loans_tenure}</Label>
              <Input id="tenure" placeholder="e.g., 5" />
            </div>
            <div className="flex items-end">
              <Button className="w-full">{t.loans_searchLoans}</Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loanOptions.map((loan, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{t[loan.bankKey as keyof typeof t]}</CardTitle>
                  <CardDescription>{t[loan.typeKey as keyof typeof t]}</CardDescription>
                </div>
                 <div className="p-2 bg-muted rounded-full">
                    <LoanIcon type={loan.logo} className="size-6 text-muted-foreground" />
                  </div>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-muted-foreground">{t.loans_interestRate}</p>
                <p className="font-semibold">{loan.interest}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t.loans_maxTenure}</p>
                <p className="font-semibold">{loan.tenure}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t.loans_fee}</p>
                <p className="font-semibold">{loan.processingFee}</p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="outline">{t.loans_details}</Button>
              <Button>{t.loans_applyNow}</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
