
'use client';

import { useContext, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Landmark, Car, User, BookOpen, Briefcase, Building, Tractor, University, Home } from 'lucide-react';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

const LoanIcon = ({ type, className }: { type: string; className: string }) => {
  switch (type) {
    case 'home': return <Home className={className} />;
    case 'vehicle': return <Car className={className} />;
    case 'personal': return <User className={className} />;
    case 'education': return <University className={className} />;
    case 'business': return <Briefcase className={className} />;
    case 'property': return <Building className={className} />;
    case 'agriculture': return <Tractor className={className} />;
    case 'gold':
    default:
      return <Landmark className={className} />;
  }
};

const allLoanOptions = [
    { 
      bankKey: 'provider_sbi', 
      interest: '8.50% - 9.85%', 
      tenure: 'Up to 30 Years', 
      processingFee: '0.35%', 
      typeKey: 'loanType_home', 
      logo: 'home',
      applicationUrl: 'https://homeloans.sbi/apply-now',
      eligibility: 'Resident Indian, minimum age 18, good credit score.',
      documents: 'ID, Address proof, Income proof, Property documents.'
    },
    { 
      bankKey: 'provider_hdfc', 
      interest: '9.40% - 9.95%', 
      tenure: 'Up to 7 Years', 
      processingFee: 'Up to 1.5%', 
      typeKey: 'loanType_vehicle', 
      logo: 'vehicle',
      applicationUrl: 'https://www.hdfcbank.com/personal/borrow/popular-loans/new-car-loan/apply-online',
      eligibility: 'Salaried or self-employed, minimum age 21, stable income.',
      documents: 'ID, Address proof, Income proof, Vehicle quotation.'
    },
    { 
      bankKey: 'provider_icici', 
      interest: '10.75% onwards', 
      tenure: '1 - 6 Years', 
      processingFee: 'Up to 2.50%', 
      typeKey: 'loanType_personal', 
      logo: 'personal',
      applicationUrl: 'https://www.icicibank.com/personal-banking/loans/personal-loan',
      eligibility: 'Salaried individuals, minimum age 23, good credit history.',
      documents: 'KYC documents, Salary slips, Bank statements.'
    },
    { 
      bankKey: 'provider_pnb', 
      interest: '8.55% onwards', 
      tenure: 'Up to 15 Years', 
      processingFee: '1.00%', 
      typeKey: 'loanType_education', 
      logo: 'education',
      applicationUrl: 'https://www.pnbindia.in/education-loan.html',
      eligibility: 'Indian national, secured admission in a recognized institution.',
      documents: 'Admission letter, Fee structure, KYC of applicant and co-applicant.'
    },
    { 
      bankKey: 'provider_axis', 
      interest: '11.00% onwards', 
      tenure: 'Up to 5 Years', 
      processingFee: 'Up to 2.00%', 
      typeKey: 'loanType_business', 
      logo: 'business',
      applicationUrl: 'https://www.axisbank.com/business-banking/loans/business-loan/features-benefits',
      eligibility: 'Businesses with a minimum operational history, good financial standing.',
      documents: 'Business registration, Financial statements, Tax returns.'
    },
    { 
      bankKey: 'provider_bob', 
      interest: '8.85% - 10.60%', 
      tenure: 'Up to 30 Years', 
      processingFee: 'Nil (for a limited time)', 
      typeKey: 'loanType_home', 
      logo: 'home',
      applicationUrl: 'https://www.bankofbaroda.in/personal-banking/loans/home-loan',
      eligibility: 'Resident/NRI, minimum age 21, regular income source.',
      documents: 'Application form, KYC, Income proof, Property papers.'
    },
    { 
      bankKey: 'provider_union', 
      interest: '7.00% onwards', 
      tenure: 'Up to 10 Years', 
      processingFee: 'Varies', 
      typeKey: 'loanType_agriculture', 
      logo: 'agriculture',
      applicationUrl: 'https://www.unionbankofindia.co.in/english/agri-loan.aspx',
      eligibility: 'Farmers, individuals engaged in allied agricultural activities.',
      documents: 'Land records, KYC, Proof of farming activity.'
    },
    { 
      bankKey: 'provider_kotak', 
      interest: '10.99% onwards', 
      tenure: 'Up to 6 Years', 
      processingFee: 'Up to 2.99%', 
      typeKey: 'loanType_personal', 
      logo: 'personal',
      applicationUrl: 'https://www.kotak.com/en/personal-banking/loans/personal-loan.html',
      eligibility: 'Salaried employee at MNC, public or private company, age 21-60.',
      documents: 'ID proof, Address proof, Salary slips, Bank statements.'
    },
];

type LoanOption = typeof allLoanOptions[0];

export default function LoansPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const [loanType, setLoanType] = useState('all');
  const [loanAmount, setLoanAmount] = useState('');
  const [tenure, setTenure] = useState('');
  
  const [filteredLoans, setFilteredLoans] = useState(allLoanOptions);
  const [selectedLoan, setSelectedLoan] = useState<LoanOption | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSearch = () => {
    let loans = allLoanOptions;

    if (loanType !== 'all') {
      loans = loans.filter(loan => loan.typeKey.toLowerCase().includes(loanType.toLowerCase().split('_')[1]));
    }
    // Note: We are not filtering by amount or tenure for now as the loan data is not structured for it.
    // This can be added later if needed.

    setFilteredLoans(loans);
  };

  const handleDetailsClick = (loan: LoanOption) => {
    setSelectedLoan(loan);
    setIsDialogOpen(true);
  };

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
              <Select onValueChange={setLoanType} defaultValue="all">
                <SelectTrigger id="loan-type">
                  <SelectValue placeholder={t.loans_selectLoanType} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.compareLoans_allLoanTypes}</SelectItem>
                  <SelectItem value="loanType_gold">{t.loanType_gold}</SelectItem>
                  <SelectItem value="loanType_home">{t.loanType_home}</SelectItem>
                  <SelectItem value="loanType_education">{t.loanType_education}</SelectItem>
                  <SelectItem value="loanType_personal">{t.loanType_personal}</SelectItem>
                  <SelectItem value="loanType_business">{t.loanType_business}</SelectItem>
                  <SelectItem value="loanType_vehicle">{t.loanType_vehicle}</SelectItem>
                  <SelectItem value="loanType_agriculture">{t.loanType_agriculture}</SelectItem>
                  <SelectItem value="loanType_loanAgainstProperty">{t.loanType_loanAgainstProperty}</SelectItem>
                  <SelectItem value="loanType_microfinance">{t.loanType_microfinance}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="amount">{t.loans_loanAmount}</Label>
              <Input id="amount" placeholder="e.g., 500000" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tenure">{t.loans_tenure}</Label>
              <Input id="tenure" placeholder="e.g., 5" value={tenure} onChange={(e) => setTenure(e.target.value)} />
            </div>
            <div className="flex items-end">
              <Button className="w-full" onClick={handleSearch}>{t.loans_searchLoans}</Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredLoans.map((loan, index) => (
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
              <Button variant="outline" onClick={() => handleDetailsClick(loan)}>{t.loans_details}</Button>
              <Button asChild>
                <a href={loan.applicationUrl} target="_blank" rel="noopener noreferrer">{t.loans_applyNow}</a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedLoan ? `${t[selectedLoan.bankKey as keyof typeof t]} - ${t[selectedLoan.typeKey as keyof typeof t]}` : ''}</DialogTitle>
            <DialogDescription>
              Key details for the selected loan option.
            </DialogDescription>
          </DialogHeader>
          {selectedLoan && (
            <div className="grid gap-4 py-4 text-sm">
              <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <Label className="text-right text-muted-foreground">{t.compareLoans_interestRate}</Label>
                <span>{selectedLoan.interest}</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <Label className="text-right text-muted-foreground">{t.loans_maxTenure}</Label>
                <span>{selectedLoan.tenure}</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <Label className="text-right text-muted-foreground">{t.loans_fee}</Label>
                <span>{selectedLoan.processingFee}</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] items-start gap-4">
                <Label className="text-right text-muted-foreground">{t.compareLoans_eligibility}</Label>
                <span className="break-words">{selectedLoan.eligibility}</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] items-start gap-4">
                <Label className="text-right text-muted-foreground">{t.compareLoans_documents}</Label>
                <span className="break-words">{selectedLoan.documents}</span>
              </div>
            </div>
          )}
          <DialogFooter className='sm:justify-between gap-2'>
            <Button type="button" variant="secondary" onClick={() => setIsDialogOpen(false)}>
              {t.close}
            </Button>
             {selectedLoan && (
              <Button asChild>
                <a href={selectedLoan.applicationUrl} target="_blank" rel="noopener noreferrer">{t.loans_applyNow}</a>
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
