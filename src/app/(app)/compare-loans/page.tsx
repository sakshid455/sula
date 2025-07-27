
'use client';

import { useState, useContext, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import Image from 'next/image';
import { Search } from 'lucide-react';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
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

export default function CompareLoansPage() {
    const { language } = useContext(LanguageContext);
    const t = translations[language];

    const [loanOptions, setLoanOptions] = useState<LoanOption[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [searchTerm, setSearchTerm] = useState('');
    const [loanType, setLoanType] = useState('all');
    const [provider, setProvider] = useState('all');
    const [location, setLocation] = useState('all');
    const [interestRate, setInterestRate] = useState(40);
    const [tenure, setTenure] = useState(30);
    const [loanAmount, setLoanAmount] = useState(10000000);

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
                            <div className="md:w-1/3 p-6 flex items-center justify-center">
                                <div className="relative aspect-square w-full">
                                    <Image src={loan.image} alt={t[loan.titleKey as keyof typeof t] as string} layout="fill" className="object-cover rounded-md" data-ai-hint={loan.hint} />
                                </div>
                            </div>
                            <CardContent className="p-6 flex-grow flex flex-col justify-between gap-4">
                                <div>
                                    <CardTitle className="text-lg">{t[loan.titleKey as keyof typeof t]} {t.compareLoans_by} {t[loan.providerKey as keyof typeof t]}</CardTitle>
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
                                    <Button asChild>
                                        <a href={loan.applicationUrl} target="_blank" rel="noopener noreferrer">{t.compareLoans_applyNow}</a>
                                    </Button>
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
        </div>
    );
}
