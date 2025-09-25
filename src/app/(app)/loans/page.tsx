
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
import { getLoanOptionsAction, getCreditDecisionAction } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { ExternalLink, Loader2, CheckCircle2, XCircle, FileQuestion } from 'lucide-react';
import { TextToSpeechButton } from '@/components/text-to-speech-button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { format, isValid } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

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

const applicationFormSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().regex(/^\d{10}$/, { message: "Please enter a valid 10-digit phone number." }),
  dob: z.date({ required_error: "A date of birth is required.", invalid_type_error: "Please enter a valid date." }),
  employmentType: z.enum(['salaried', 'self_employed'], {required_error: "Please select an employment type."}),
  monthlyIncome: z.coerce.number().min(1, { message: "Please enter your monthly income." }),
});

type ApplicationFormValues = z.infer<typeof applicationFormSchema>;

type DialogView = 'details' | 'form' | 'loading' | 'eligible' | 'ineligible' | 'needs_review';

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

const DobInput = ({ day, setDay, month, setMonth, year, setYear }: { 
    day: string, setDay: (d: string) => void, 
    month: string, setMonth: (m: string) => void, 
    year: string, setYear: (y: string) => void 
}) => {
    return (
        <div className="flex gap-2 items-center">
            <Select value={day} onValueChange={setDay}>
                <SelectTrigger id="day" aria-label="Day">
                    <SelectValue placeholder="Day" />
                </SelectTrigger>
                <SelectContent>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map(d => <SelectItem key={d} value={String(d)}>{d}</SelectItem>)}
                </SelectContent>
            </Select>
            <Select value={month} onValueChange={setMonth}>
                <SelectTrigger id="month" aria-label="Month">
                    <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map(m => <SelectItem key={m} value={String(m)}>{format(new Date(2000, m - 1, 1), 'MMMM')}</SelectItem>)}
                </SelectContent>
            </Select>
            <Input
                id="year"
                type="number"
                placeholder="Year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                maxLength={4}
            />
        </div>
    );
};


export default function LoansPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const { toast } = useToast();

  const [allLoanOptions, setAllLoanOptions] = useState<LoanOption[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [loanType, setLoanType] = useState('all');
  const [loanAmount, setLoanAmount] = useState('');
  const [tenure, setTenure] = useState('');
  
  const [selectedLoan, setSelectedLoan] = useState<LoanOption | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogView, setDialogView] = useState<DialogView>('details');
  const [aiMessage, setAiMessage] = useState('');

  const form = useForm<ApplicationFormValues>({
      resolver: zodResolver(applicationFormSchema),
      defaultValues: {
          fullName: "",
          email: "",
          phone: "",
          monthlyIncome: '' as unknown as number,
          dob: undefined,
      },
  });

  const dobValue = form.watch('dob');
  const [day, setDay] = useState(() => dobValue ? String(dobValue.getDate()) : '');
  const [month, setMonth] = useState(() => dobValue ? String(dobValue.getMonth() + 1) : '');
  const [year, setYear] = useState(() => dobValue ? String(dobValue.getFullYear()) : '');

  useEffect(() => {
    const d = parseInt(day, 10);
    const m = parseInt(month, 10) - 1;
    const y = parseInt(year, 10);
    
    if (!isNaN(d) && !isNaN(m) && !isNaN(y) && String(year).length === 4) {
        const date = new Date(y, m, d);
          if (isValid(date) && date.getFullYear() === y && date.getMonth() === m && date.getDate() === d) {
            form.setValue('dob', date, { shouldValidate: true });
        } else {
            form.setValue('dob', undefined as any, { shouldValidate: true });
        }
    } else if (day || month || year) {
          form.setValue('dob', undefined as any, { shouldValidate: true });
    }
  }, [day, month, year, form]);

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
    setDialogView('details');
  };
  
  const handleApplyClick = (loan: LoanOption) => {
    setSelectedLoan(loan);
    setIsDialogOpen(true);
    form.reset();
    setDay('');
    setMonth('');
    setYear('');
    setDialogView('form');
    setAiMessage('');
  };

  const handleApplicationSubmit = async (values: ApplicationFormValues) => {
    if (!selectedLoan) return;
    setDialogView('loading');
    const result = await getCreditDecisionAction({
        application: { ...values, dob: values.dob.toISOString().split('T')[0] },
        loan: {
            title: t[selectedLoan.titleKey as keyof typeof t] as string,
            provider: t[selectedLoan.providerKey as keyof typeof t] as string,
            interestRate: selectedLoan.interestRate,
            eligibility: selectedLoan.eligibility,
        }
    });

    if (result.success && result.data) {
        setDialogView(result.data.decision as DialogView);
        setAiMessage(result.data.reason);
    } else {
        setDialogView('ineligible');
        setAiMessage(result.error || 'An unexpected error occurred during eligibility check.');
    }
  };

  const handleProceedToBank = () => {
    setIsDialogOpen(false);
    toast({
        title: 'Redirecting to Bank',
        description: "You will now be redirected to the bank's official website to complete your application.",
    });

    if (selectedLoan?.applicationUrl) {
        window.open(selectedLoan.applicationUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const textToSpeakForLoan = useMemo(() => {
    if (!selectedLoan) return '';
    return `
        Details for ${t[selectedLoan.providerKey as keyof typeof t]}: ${t[selectedLoan.titleKey as keyof typeof t]}.
        Interest Rate: ${selectedLoan.interestRate}.
        Maximum Amount: ${selectedLoan.maxAmount}.
        Tenure: ${selectedLoan.tenure}.
        Eligibility: ${selectedLoan.eligibility}.
        Documents Required: ${selectedLoan.documents}.
    `;
  }, [selectedLoan, t]);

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
      
      <div className="grid gap-6 md:grid-cols-2">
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
                        <Skeleton className="h-10 w-24" />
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
              <Button variant="outline" onClick={() => handleDetailsClick(loan)}>
                {t.loans_details}
              </Button>
              <Button onClick={() => handleApplyClick(loan)}>{t.loans_applyNow}</Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
            {selectedLoan && (
                <>
                    {dialogView === 'details' && (
                        <>
                            <DialogHeader>
                                <DialogTitle>{t[selectedLoan.providerKey as keyof typeof t]} - {t[selectedLoan.titleKey as keyof typeof t]}</DialogTitle>
                                <DialogDescription>{t.loans_detailsDesc}</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4 text-sm">
                                <div className="grid grid-cols-[120px_1fr] items-center gap-4"><Label className="text-right text-muted-foreground">{t.compareLoans_interestRate}</Label><span>{selectedLoan.interestRate}</span></div>
                                <div className="grid grid-cols-[120px_1fr] items-center gap-4"><Label className="text-right text-muted-foreground">{t.loans_maxTenure}</Label><span>{selectedLoan.tenure}</span></div>
                                <div className="grid grid-cols-[120px_1fr] items-center gap-4"><Label className="text-right text-muted-foreground">{t.compareLoans_maxAmount}</Label><span>{selectedLoan.maxAmount}</span></div>
                                <div className="grid grid-cols-[120px_1fr] items-start gap-4"><Label className="text-right text-muted-foreground">{t.compareLoans_eligibility}</Label><span className="break-words">{selectedLoan.eligibility}</span></div>
                                <div className="grid grid-cols-[120px_1fr] items-start gap-4"><Label className="text-right text-muted-foreground">{t.compareLoans_documents}</Label><span className="break-words">{selectedLoan.documents}</span></div>
                            </div>
                            <DialogFooter className='sm:justify-between gap-2 items-center'>
                                <TextToSpeechButton textToSpeak={textToSpeakForLoan} />
                                <div className='flex gap-2'>
                                    <Button type="button" variant="secondary" onClick={() => setIsDialogOpen(false)}>{t.close}</Button>
                                    <Button onClick={() => setDialogView('form')}>{t.loans_proceedToApply}</Button>
                                </div>
                            </DialogFooter>
                        </>
                    )}

                    {dialogView === 'form' && (
                       <>
                        <DialogHeader>
                            <DialogTitle>{t.loans_applyFor} {t[selectedLoan.titleKey as keyof typeof t]}</DialogTitle>
                            <DialogDescription>{t.loans_eligibilityCheckDesc}</DialogDescription>
                        </DialogHeader>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleApplicationSubmit)} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Enter your full name" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="Enter your email" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" placeholder="Enter your phone number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="dob" render={({ field }) => (<FormItem><FormLabel>Date of Birth</FormLabel><FormControl><DobInput day={day} setDay={setDay} month={month} setMonth={setMonth} year={year} setYear={setYear} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="employmentType" render={({ field }) => (<FormItem className="md:col-span-2"><FormLabel>Employment Type</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select employment type" /></SelectTrigger></FormControl><SelectContent><SelectItem value="salaried">Salaried</SelectItem><SelectItem value="self_employed">Self-Employed</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="monthlyIncome" render={({ field }) => (<FormItem className="md:col-span-2"><FormLabel>Monthly Income (₹)</FormLabel><FormControl><Input type="number" placeholder="Enter your monthly income" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                </div>
                                <DialogFooter>
                                    <Button type="button" variant="ghost" onClick={() => setDialogView('details')}>{t.back}</Button>
                                    <Button type="submit">Check Eligibility</Button>
                                </DialogFooter>
                            </form>
                        </Form>
                       </>
                    )}

                    {dialogView === 'loading' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 min-h-[300px]">
                            <Loader2 className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg font-medium">Checking your eligibility...</p>
                        </div>
                    )}

                    {dialogView === 'eligible' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 min-h-[300px] text-center">
                            <CheckCircle2 className="h-16 w-16 text-green-500" />
                            <h3 className="text-2xl font-bold">Congratulations!</h3>
                            <p className="text-muted-foreground">{aiMessage || `You are likely eligible for the ${t[selectedLoan.titleKey as keyof typeof t]}.`}</p>
                            <DialogFooter className="w-full flex-row !justify-center pt-4"><Button onClick={handleProceedToBank}>Proceed to Bank</Button></DialogFooter>
                        </div>
                    )}
                    
                    {dialogView === 'ineligible' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 min-h-[300px] text-center">
                            <XCircle className="h-16 w-16 text-destructive" />
                            <h3 className="text-2xl font-bold">Eligibility Check</h3>
                             <p className="text-muted-foreground">{aiMessage || "Based on the information provided, you may not meet the eligibility criteria for this loan."}</p>
                            <DialogFooter className="w-full flex-row !justify-center pt-4 gap-4">
                                <Button variant="secondary" onClick={() => setIsDialogOpen(false)}>{t.close}</Button>
                                <Button onClick={handleProceedToBank}>Visit Bank's Website</Button>
                            </DialogFooter>
                        </div>
                    )}

                    {dialogView === 'needs_review' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 min-h-[300px] text-center">
                            <FileQuestion className="h-16 w-16 text-amber-500" />
                            <h3 className="text-2xl font-bold">Application Needs Review</h3>
                             <p className="text-muted-foreground">{aiMessage || "Your application requires further review. You can proceed to the bank's website to provide additional details."}</p>
                            <DialogFooter className="w-full flex-row !justify-center pt-4"><Button onClick={handleProceedToBank}>Proceed to Bank</Button></DialogFooter>
                        </div>
                    )}
                </>
            )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
