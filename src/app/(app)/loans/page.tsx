
'use client';

import { useContext, useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { getLoanOptionsAction } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

interface LoanOption {
    titleKey: string;
    providerKey: string;
    interestRate: string;
    maxAmount: string;
    tenure: string;
    eligibility: string;
    documents: string;
    applicationUrl: string;
    image: string;
    hint: string;
    locationKey: string;
}

const bankLogos: { [key: string]: string } = {
    provider_sbi: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/SBI-logo.svg',
    provider_hdfc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSquouX3qJzp6uZwleCOtTBppHfDKlN6vDHg&s',
    provider_icici: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp8mXBusladp4eop5YLbiGOpipboZcpsGylw&s',
    provider_pnb: 'data:image/jpeg;base64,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',
    provider_axis: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Axis_Bank_logo.svg',
    provider_bob: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Bank_of_Baroda_logo.svg',
    provider_canara: 'https://upload.wikimedia.org/wikipedia/en/3/31/Canara_Bank_logo.svg',
    provider_kotak: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Kotak_Mahindra_Bank_logo.svg',
    provider_bandhan: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Bandhan_Bank_logo.svg',
    provider_bajaj: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Bajaj_Finserv_Logo.svg',
    provider_indusind: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/IndusInd_Bank_logo.svg',
    provider_yes: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Yes_Bank_logo.svg',
    provider_union: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Union_Bank_of_India_logo.svg',
    provider_boi: 'https://upload.wikimedia.org/wikipedia/commons/8/80/Bank_of_India_logo.svg',
    provider_cbi: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Central_Bank_of_India_logo.svg',
    provider_iob: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Indian_Overseas_Bank_logo.svg',
    provider_uco: 'https://upload.wikimedia.org/wikipedia/commons/8/84/UCO_Bank_logo.svg',
    provider_bom: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Bank_of_Maharashtra_logo.svg'
};

const BankLogo = ({ bankKey, bankName }: { bankKey: string; bankName: string }) => {
    const logoUrl = bankLogos[bankKey] || 'https://placehold.co/40x40.png';
    const hint = `${bankKey.replace('provider_', '')} logo`;
    return (
        <img
            src={logoUrl}
            alt={`${bankName} Logo`}
            width={40}
            height={40}
            className="rounded-full object-contain bg-white p-1"
            data-ai-hint={hint}
        />
    )
};


export default function LoansPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const [allLoanOptions, setAllLoanOptions] = useState<LoanOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [loanType, setLoanType] = useState('all');
  const [loanAmount, setLoanAmount] = useState('');
  const [tenure, setTenure] = useState('');
  
  const [selectedLoan, setSelectedLoan] = useState<LoanOption | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    async function fetchLoanOptions() {
        setIsLoading(true);
        setError(null);
        const result = await getLoanOptionsAction({});
        if (result.success && result.data) {
            setAllLoanOptions(result.data.loans);
        } else {
            setError(result.error || 'Failed to fetch loan options.');
        }
        setIsLoading(false);
    }
    fetchLoanOptions();
  }, []);

  const filteredLoans = useMemo(() => {
      return allLoanOptions.filter(loan => {
          if (loanType === 'all') return true;
          return loan.titleKey === loanType;
      });
  }, [allLoanOptions, loanType]);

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
              <Input id="amount" placeholder="e.g., 500000" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} disabled />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tenure">{t.loans_tenure}</Label>
              <Input id="tenure" placeholder="e.g., 5" value={tenure} onChange={(e) => setTenure(e.target.value)} disabled />
            </div>
            <div className="flex items-end">
              <Button className="w-full" disabled>{t.loans_searchLoans}</Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
             Array.from({ length: 6 }).map((_, index) => (
                <Card key={index}>
                    <CardHeader>
                        <div className="flex items-start justify-between">
                            <div>
                                <Skeleton className="h-5 w-32 mb-2" />
                                <Skeleton className="h-4 w-24" />
                            </div>
                            <Skeleton className="size-10 rounded-full" />
                        </div>
                    </CardHeader>
                    <CardContent className="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <Skeleton className="h-4 w-full mb-2" />
                            <Skeleton className="h-5 w-full" />
                        </div>
                        <div>
                            <Skeleton className="h-4 w-full mb-2" />
                            <Skeleton className="h-5 w-full" />
                        </div>
                        <div>
                            <Skeleton className="h-4 w-full mb-2" />
                            <Skeleton className="h-5 w-full" />
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                        <Skeleton className="h-10 w-20" />
                        <Skeleton className="h-10 w-24" />
                    </CardFooter>
                </Card>
            ))
        ) : error ? (
            <Card className="col-span-full">
               <CardContent className="p-6 text-center text-destructive">
                    <p>{error}</p>
                </CardContent>
            </Card>
        ) : filteredLoans.map((loan, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div className='flex-grow'>
                  <CardTitle>{t[loan.providerKey as keyof typeof t]}</CardTitle>
                  <CardDescription>{t[loan.titleKey as keyof typeof t]}</CardDescription>
                </div>
                 <div className="flex-shrink-0">
                    <BankLogo bankKey={loan.providerKey} bankName={t[loan.providerKey as keyof typeof t] as string} />
                  </div>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-muted-foreground">{t.loans_interestRate}</p>
                <p className="font-semibold">{loan.interestRate}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t.loans_maxTenure}</p>
                <p className="font-semibold">{loan.tenure}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t.compareLoans_maxAmount}</p>
                <p className="font-semibold">{loan.maxAmount}</p>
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
            <DialogTitle>{selectedLoan ? `${t[selectedLoan.providerKey as keyof typeof t]} - ${t[selectedLoan.titleKey as keyof typeof t]}` : ''}</DialogTitle>
            <DialogDescription>
              Key details for the selected loan option.
            </DialogDescription>
          </DialogHeader>
          {selectedLoan && (
            <div className="grid gap-4 py-4 text-sm">
              <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <Label className="text-right text-muted-foreground">{t.compareLoans_interestRate}</Label>
                <span>{selectedLoan.interestRate}</span>
              </div>
              <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <Label className="text-right text-muted-foreground">{t.loans_maxTenure}</Label>
                <span>{selectedLoan.tenure}</span>
              </div>
               <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                <Label className="text-right text-muted-foreground">{t.compareLoans_maxAmount}</Label>
                <span>{selectedLoan.maxAmount}</span>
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
