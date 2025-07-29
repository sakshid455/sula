
'use client';

import { useState, useContext, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import Image from 'next/image';
import { Search, ExternalLink, CalendarIcon, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { getLoanOptionsAction } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { format, isValid } from 'date-fns';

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

type DialogView = 'form' | 'loading' | 'eligible' | 'ineligible';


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
    const size = 60;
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


export default function CompareLoansPage() {
    const { language } = useContext(LanguageContext);
    const t = translations[language];
    const { toast } = useToast();

    const [loanOptions, setLoanOptions] = useState<LoanOption[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    const [selectedLoan, setSelectedLoan] = useState<LoanOption | null>(null);
    const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);
    const [dialogView, setDialogView] = useState<DialogView>('form');

    const [searchTerm, setSearchTerm] = useState('');
    const [loanType, setLoanType] = useState('all');
    const [provider, setProvider] = useState('all');
    const [location, setLocation] = useState('all');
    const [interestRate, setInterestRate] = useState(40);
    const [tenure, setTenure] = useState(30);
    const [loanAmount, setLoanAmount] = useState(10000000);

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
        } else if (day || month || year) { // only set to invalid if user has started typing
             form.setValue('dob', undefined as any, { shouldValidate: true });
        }
    }, [day, month, year, form]);

    useEffect(() => {
        async function fetchLoanOptions() {
            setIsLoading(true);
            setError(null);
            const result = await getLoanOptionsAction({});
            if (result.success && result.data) {
                setLoanOptions(result.data.loans);
            } else {
                setError(result.error || 'Failed to fetch loan options.');
            }
            setIsLoading(false);
        }
        fetchLoanOptions();
    }, []);

    const handleApplyClick = (loan: LoanOption) => {
        setSelectedLoan(loan);
        setIsApplyDialogOpen(true);
        form.reset();
        setDay('');
        setMonth('');
        setYear('');
        setDialogView('form');
    };

    const handleApplicationSubmit = (values: ApplicationFormValues) => {
        console.log("Eligibility check data:", values);
        setDialogView('loading');

        // Simulate API call for eligibility check
        setTimeout(() => {
            // Simple mock logic: eligible if monthly income > 25000
            if (values.monthlyIncome > 25000) {
                setDialogView('eligible');
            } else {
                setDialogView('ineligible');
            }
        }, 1500);
    };

    const handleProceedToBank = () => {
        setIsApplyDialogOpen(false);
        toast({
            title: 'Redirecting to Bank',
            description: "You will now be redirected to the bank's official website to complete your application.",
        });

        if (selectedLoan?.applicationUrl) {
            window.open(selectedLoan.applicationUrl, '_blank', 'noopener,noreferrer');
        }
    };


    const filteredLoans = useMemo(() => {
        return loanOptions.filter(loan => {
            const title = t[loan.titleKey as keyof typeof t] as string;
            const providerName = t[loan.providerKey as keyof typeof t] as string;
            
            const matchesSearch = searchTerm === '' || title.toLowerCase().includes(searchTerm.toLowerCase()) || providerName.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesLoanType = loanType === 'all' || loan.titleKey === loanType;
            const matchesProvider = provider === 'all' || loan.providerKey === provider;
            const matchesLocation = location === 'all' || loan.locationKey === location;
            
            const getNumericValue = (str: string) => {
                const cleaned = str.replace(/[^0-9.]/g, '');
                return parseFloat(cleaned);
            }

            const interestRateParts = loan.interestRate.split('-').map(part => getNumericValue(part.trim()));
            const maxInterest = interestRateParts.length > 1 ? interestRateParts[1] : interestRateParts[0];
            const matchesInterestRate = interestRate === 40 || maxInterest <= interestRate;

            const maxTenureYears = getNumericValue(loan.tenure);
            const matchesTenure = tenure === 30 || maxTenureYears <= tenure;

            const maxLoanAmount = getNumericValue(loan.maxAmount) * (loan.maxAmount.toLowerCase().includes('crore') || loan.maxAmount.toLowerCase().includes('cr') ? 10000000 : (loan.maxAmount.toLowerCase().includes('lakh') ? 100000 : 1));
            const matchesLoanAmount = loanAmount === 10000000 || maxLoanAmount >= loanAmount;

            return matchesSearch && matchesLoanType && matchesProvider && matchesLocation && matchesInterestRate && matchesTenure && matchesLoanAmount;
        });
    }, [loanOptions, searchTerm, loanType, provider, location, interestRate, tenure, loanAmount, t]);


    return (
        <div className="flex flex-col gap-6">
            <div className="space-y-1">
                <h1 className="text-3xl font-bold font-headline">{t.compareLoans_title}</h1>
                <p className="text-muted-foreground">
                    {t.compareLoans_description}
                </p>
            </div>

            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder={t.compareLoans_searchPlaceholder} className="pl-8 sm:w-full" onChange={(e) => setSearchTerm(e.target.value)} />
            </div>

            <div>
                <h2 className="text-xl font-bold font-headline mb-4">{t.compareLoans_filterOptions}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="loan-type">{t.compareLoans_loanType}</Label>
                        <Select onValueChange={setLoanType} defaultValue="all">
                            <SelectTrigger id="loan-type">
                                <SelectValue placeholder={t.compareLoans_selectLoanType} />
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
                                <SelectItem value="loanType_consumerDurables">{t.loanType_consumerDurables}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="provider">{t.compareLoans_provider}</Label>
                        <Select onValueChange={setProvider} defaultValue="all">
                            <SelectTrigger id="provider">
                                <SelectValue placeholder={t.compareLoans_selectProvider} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">{t.compareLoans_allProviders}</SelectItem>
                                <SelectItem value="provider_sbi">{t.provider_sbi}</SelectItem>
                                <SelectItem value="provider_pnb">{t.provider_pnb}</SelectItem>
                                <SelectItem value="provider_bob">{t.provider_bob}</SelectItem>
                                <SelectItem value="provider_canara">{t.provider_canara}</SelectItem>
                                <SelectItem value="provider_hdfc">{t.provider_hdfc}</SelectItem>
                                <SelectItem value="provider_icici">{t.provider_icici}</SelectItem>
                                <SelectItem value="provider_axis">{t.provider_axis}</SelectItem>
                                <SelectItem value="provider_kotak">{t.provider_kotak}</SelectItem>
                                <SelectItem value="provider_indusind">{t.provider_indusind}</SelectItem>
                                <SelectItem value="provider_yes">{t.provider_yes}</SelectItem>
                                <SelectItem value="provider_union">{t.provider_union}</SelectItem>
                                <SelectItem value="provider_boi">{t.provider_boi}</SelectItem>
                                <SelectItem value="provider_cbi">{t.provider_cbi}</SelectItem>
                                <SelectItem value="provider_iob">{t.provider_iob}</SelectItem>
                                <SelectItem value="provider_uco">{t.provider_uco}</SelectItem>
                                <SelectItem value="provider_bom">{t.provider_bom}</SelectItem>
                                <SelectItem value="provider_bandhan">{t.provider_bandhan}</SelectItem>
                                <SelectItem value="provider_bajaj">{t.provider_bajaj}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="location">{t.compareLoans_location}</Label>
                        <Select onValueChange={setLocation} defaultValue="all">
                            <SelectTrigger id="location">
                                <SelectValue placeholder={t.compareLoans_selectLocation} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">{t.schemes_allLocations}</SelectItem>
                                <SelectItem value="location_national">{t.location_national}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-4 col-span-1 md:col-span-2 lg:col-span-3">
                        <div className="grid gap-2">
                            <Label>{t.compareLoans_maxInterestRate}: {interestRate === 40 ? t.all : `${interestRate}%`}</Label>
                            <Slider defaultValue={[interestRate]} max={40} step={1} onValueChange={(value) => setInterestRate(value[0])} />
                        </div>
                        <div className="grid gap-2">
                            <Label>{t.compareLoans_maxTenure}: {tenure === 30 ? t.all : `${tenure} ${t.compareLoans_years}`}</Label>
                            <Slider defaultValue={[tenure]} max={30} step={1} onValueChange={(value) => setTenure(value[0])} />
                        </div>
                        <div className="grid gap-2">
                            <Label>{t.compareLoans_maxLoanAmount}: {loanAmount === 10000000 ? t.all : `₹${loanAmount.toLocaleString()}`}</Label>
                            <Slider defaultValue={[loanAmount]} min={100000} max={10000000} step={100000} onValueChange={(value) => setLoanAmount(value[0])} />
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold font-headline mb-4">{t.compareLoans_loanOptions}</h2>
                 <Alert className="mb-4">
                    <Info className="h-4 w-4" />
                    <AlertTitle>Disclaimer</AlertTitle>
                    <AlertDescription>
                       {t.compareLoans_dataSourceDisclaimer}
                    </AlertDescription>
                </Alert>
                <div className="grid gap-6 md:grid-cols-1">
                    {isLoading ? (
                         Array.from({ length: 3 }).map((_, index) => (
                            <Card key={index} className="flex flex-col md:flex-row items-stretch">
                                <div className="md:w-1/3 p-6 flex items-center justify-center">
                                     <Skeleton className="w-full h-[200px] rounded-md" />
                                </div>
                                <CardContent className="p-6 flex-grow flex flex-col justify-between gap-4">
                                    <div>
                                        <Skeleton className="h-6 w-3/4 mb-4" />
                                        <div className="space-y-2">
                                            <Skeleton className="h-4 w-1/2" />
                                            <Skeleton className="h-4 w-1/2" />
                                            <Skeleton className="h-4 w-1/2" />
                                        </div>
                                        <Skeleton className="h-10 w-full mt-4" />
                                         <Skeleton className="h-10 w-full mt-2" />
                                    </div>
                                    <CardFooter className="p-0">
                                         <Skeleton className="h-10 w-24" />
                                    </CardFooter>
                                </CardContent>
                            </Card>
                        ))
                    ) : error ? (
                        <Card>
                           <CardContent className="p-6 text-center text-destructive">
                                <p>{error}</p>
                            </CardContent>
                        </Card>
                    ) : filteredLoans.length > 0 ? filteredLoans.map((loan, index) => (
                        <Card key={index} className="flex flex-col md:flex-row items-stretch overflow-hidden">
                            <div className="md:w-1/3 p-6 flex items-center justify-center bg-muted/30">
                                <div className="relative aspect-square w-full max-w-[250px]">
                                    <Image src={loan.image} alt={t[loan.titleKey as keyof typeof t] as string} layout="fill" className="object-cover rounded-md" data-ai-hint={loan.hint} />
                                </div>
                            </div>
                            <CardContent className="p-6 flex-grow flex flex-col justify-between gap-4">
                                <div>
                                    <div className="flex justify-between items-start gap-4">
                                        <CardTitle className="text-lg">{t[loan.titleKey as keyof typeof t]} {t.compareLoans_by} {t[loan.providerKey as keyof typeof t]}</CardTitle>
                                        <BankLogo bankKey={loan.providerKey} bankName={t[loan.providerKey as keyof typeof t] as string} />
                                    </div>
                                    <div className="text-sm text-muted-foreground mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                                       <span>{t.compareLoans_interestRate}:</span> <strong>{loan.interestRate}</strong>
                                       <span>{t.compareLoans_maxAmount}:</span> <strong>{loan.maxAmount}</strong>
                                       <span>{t.compareLoans_tenure}:</span> <strong>{loan.tenure}</strong>
                                    </div>
                                    <CardDescription className="mt-4">
                                        <strong className='text-card-foreground'>{t.compareLoans_eligibility}:</strong> {loan.eligibility}
                                     </CardDescription>
                                     <CardDescription className="mt-2">
                                        <strong className='text-card-foreground'>{t.compareLoans_documents}:</strong> {loan.documents}
                                     </CardDescription>
                                </div>
                                <CardFooter className="p-0">
                                    <div className="flex items-center gap-2">
                                        <Button onClick={() => handleApplyClick(loan)}>{t.compareLoans_applyNow}</Button>
                                        <Button variant="outline" asChild>
                                            <a href={loan.applicationUrl} target="_blank" rel="noopener noreferrer">{t.loans_details} <ExternalLink className='ml-2 h-4 w-4'/></a>
                                        </Button>
                                    </div>
                                </CardFooter>
                            </CardContent>
                        </Card>
                    )) : (
                        <Card>
                            <CardContent className="p-6 text-center">
                                <p>{t.compareLoans_noLoansFound}</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>

            <Dialog open={isApplyDialogOpen} onOpenChange={setIsApplyDialogOpen}>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Apply for {t[selectedLoan?.titleKey as keyof typeof t]}</DialogTitle>
                        <DialogDescription>
                           This form is a simulation to check your eligibility. After submitting, you will be redirected to the bank's official website.
                        </DialogDescription>
                    </DialogHeader>

                    {dialogView === 'form' && (
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleApplicationSubmit)} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="fullName"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Full Name</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Enter your full name" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Email Address</FormLabel>
                                                <FormControl>
                                                    <Input type="email" placeholder="Enter your email" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="phone"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Phone Number</FormLabel>
                                                <FormControl>
                                                    <Input type="tel" placeholder="Enter your phone number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="dob"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Date of Birth</FormLabel>
                                                <FormControl>
                                                    <DobInput day={day} setDay={setDay} month={month} setMonth={setMonth} year={year} setYear={setYear} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="employmentType"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>Employment Type</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select employment type" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="salaried">Salaried</SelectItem>
                                                        <SelectItem value="self_employed">Self-Employed</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="monthlyIncome"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>Monthly Income (₹)</FormLabel>
                                                <FormControl>
                                                    <Input type="number" placeholder="Enter your monthly income" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <DialogFooter>
                                    <Button type="button" variant="secondary" onClick={() => setIsApplyDialogOpen(false)}>{t.close}</Button>
                                    <Button type="submit">Check Eligibility & Proceed</Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    )}

                    {dialogView === 'loading' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8">
                            <Loader2 className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg font-medium">Checking your eligibility...</p>
                        </div>
                    )}

                    {dialogView === 'eligible' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 text-center">
                            <CheckCircle2 className="h-16 w-16 text-green-500" />
                            <h3 className="text-2xl font-bold">Congratulations!</h3>
                            <p className="text-muted-foreground">
                                You are likely eligible for the {t[selectedLoan?.titleKey as keyof typeof t]}. You can now proceed to the bank's website to complete your application.
                            </p>
                            <DialogFooter className="w-full flex-row !justify-center pt-4">
                                <Button onClick={handleProceedToBank}>Proceed to Bank</Button>
                            </DialogFooter>
                        </div>
                    )}
                    
                    {dialogView === 'ineligible' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 text-center">
                            <XCircle className="h-16 w-16 text-destructive" />
                            <h3 className="text-2xl font-bold">Eligibility Check</h3>
                             <p className="text-muted-foreground">
                                Based on the information provided, you may not meet the eligibility criteria for this loan. You can still visit the bank's website for more details.
                            </p>
                            <DialogFooter className="w-full flex-row !justify-center pt-4 gap-4">
                                 <Button variant="secondary" onClick={() => setIsApplyDialogOpen(false)}>{t.close}</Button>
                                <Button onClick={handleProceedToBank}>Visit Bank's Website</Button>
                            </DialogFooter>
                        </div>
                    )}

                </DialogContent>
            </Dialog>
        </div>
    );
}
