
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
import { ExternalLink } from 'lucide-react';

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
    provider_pnb: 'https://www.india.com/wp-content/uploads/2018/02/pnb-logo.jpg',
    provider_axis: 'https://images.seeklogo.com/logo-png/1/1/axis-bank-logo-png_seeklogo-14775.png',
    provider_bob: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBiBkDnKwaGRjh6dTFoCnMY_jwXWjqRAthtg&s',
    provider_canara: 'https://i.pinimg.com/736x/0e/17/ea/0e17eaf90cfd6de3c7aa52437a2b7ee4.jpg',
    provider_kotak: 'https://zerocreativity0.wordpress.com/wp-content/uploads/2016/05/kotak-logo.jpg?w=736',
    provider_bandhan: 'https://seeklogo.com/images/B/bandhan-bank-logo-9819D682B2-seeklogo.com.png',
    provider_bajaj: 'https://i.pinimg.com/736x/a7/16/03/a716035b5477863555b43e8071191184.jpg',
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
    const logoUrl = bankLogos[bankKey] || 'https://placehold.co/60x60.png';
    const hint = `${bankKey.replace('provider_', '')} logo`;
    const isSbi = bankKey === 'provider_sbi';
    const size = isSbi ? 40 : 60;
    return (
        <img
            src={logoUrl}
            alt={`${bankName} Logo`}
            width={size}
            height={size}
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
        const matchesLoanType = loanType === 'all' || loan.titleKey === loanType;

        const getNumericValue = (str: string) => {
            const cleaned = str.replace(/[^0-9.]/g, '');
            return parseFloat(cleaned);
        }

        const maxLoanAmount = getNumericValue(loan.maxAmount) * (loan.maxAmount.toLowerCase().includes('crore') || loan.maxAmount.toLowerCase().includes('cr') ? 10000000 : (loan.maxAmount.toLowerCase().includes('lakh') ? 100000 : 1));
        const requestedAmount = parseFloat(loanAmount);
        const matchesAmount = !loanAmount || isNaN(requestedAmount) || maxLoanAmount >= requestedAmount;

        const maxTenureYears = getNumericValue(loan.tenure);
        const requestedTenure = parseFloat(tenure);
        const matchesTenure = !tenure || isNaN(requestedTenure) || maxTenureYears >= requestedTenure;

        return matchesLoanType && matchesAmount && matchesTenure;
    });
}, [allLoanOptions, loanType, loanAmount, tenure]);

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
              <Input id="amount" type="number" placeholder="e.g., 500000" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tenure">{t.loans_tenure}</Label>
              <Input id="tenure" type="number" placeholder="e.g., 5" value={tenure} onChange={(e) => setTenure(e.target.value)} />
            </div>
            <div className="flex items-end">
              <Button className="w-full">{t.loans_searchLoans}</Button>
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
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className='flex-grow'>
                  <CardTitle>{t[loan.providerKey as keyof typeof t]}</CardTitle>
                  <CardDescription>{t[loan.titleKey as keyof typeof t]}</CardDescription>
                </div>
                 <div className="flex-shrink-0">
                    <BankLogo bankKey={loan.providerKey} bankName={t[loan.providerKey as keyof typeof t] as string} />
                  </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow grid grid-cols-3 gap-4 text-center">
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
            <CardFooter className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => handleDetailsClick(loan)}>{t.loans_details}</Button>
              <Button asChild>
                <a href={loan.applicationUrl} target="_blank" rel="noopener noreferrer">{t.loans_applyNow} <ExternalLink className='ml-2 h-4 w-4'/></a>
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
                <a href={selectedLoan.applicationUrl} target="_blank" rel="noopener noreferrer">{t.loans_applyNow} <ExternalLink className='ml-2 h-4 w-4'/></a>
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
