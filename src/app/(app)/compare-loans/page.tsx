
'use client';

import { useState, useContext } from 'react';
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

const loanOptions = [
    {
        titleKey: 'loanType_gold',
        providerKey: 'provider_nirmanBank',
        interestRate: '7.5% - 12.5%',
        maxAmount: 'Up to $50,000',
        tenure: '6 months - 3 years',
        eligibility: 'Minimal documentation, based on gold value. Must be over 18.',
        documents: 'ID proof, Address proof, Gold items.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'gold bars',
        locationKey: 'location_ny'
    },
    {
        titleKey: 'loanType_home',
        providerKey: 'provider_gatiFinance',
        interestRate: '6.5% - 9.5%',
        maxAmount: 'Up to $500,000',
        tenure: 'Up to 30 years',
        eligibility: 'Based on income, credit score, and property value.',
        documents: 'Income proof, Property documents, Credit report.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'modern house',
        locationKey: 'location_la'
    },
    {
        titleKey: 'loanType_education',
        providerKey: 'provider_shikshaCorp',
        interestRate: '8.0% - 11.0%',
        maxAmount: 'Up to $100,000',
        tenure: 'Up to 15 years',
        eligibility: 'Based on academic record and co-applicant\'s income.',
        documents: 'Admission letter, Fee structure, Co-applicant income proof.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'student graduation',
        locationKey: 'location_chicago'
    },
    {
        titleKey: 'loanType_personal',
        providerKey: 'provider_avasarCapital',
        interestRate: '10.0% - 20.0%',
        maxAmount: 'Up to $50,000',
        tenure: '1 - 5 years',
        eligibility: 'Based on income and credit score. Salaried individuals preferred.',
        documents: 'ID proof, Address proof, Bank statements.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'happy person',
        locationKey: 'location_ny'
    },
    {
        titleKey: 'loanType_business',
        providerKey: 'provider_gatiFinance',
        interestRate: '12.0% - 25.0%',
        maxAmount: 'Up to $250,000',
        tenure: '1 - 10 years',
        eligibility: 'Based on business plan and financial history. Minimum 2 years in operation.',
        documents: 'Business registration, Financial statements, Tax returns.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'small business',
        locationKey: 'location_la'
    },
    {
        titleKey: 'loanType_vehicle',
        providerKey: 'provider_nirmanBank',
        interestRate: '7.0% - 10.0%',
        maxAmount: 'Up to 90% of vehicle value',
        tenure: '1 - 7 years',
        eligibility: 'Based on income and credit score.',
        documents: 'Proforma invoice, Income proof, ID and address proof.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'new car',
        locationKey: 'location_chicago'
    },
    {
        titleKey: 'loanType_agriculture',
        providerKey: 'provider_avasarCapital',
        interestRate: '4.0% - 9.0%',
        maxAmount: 'Varies based on land holding',
        tenure: 'Up to 5 years',
        eligibility: 'Based on land ownership and agricultural activity.',
        documents: 'Land records, Proof of farming activity.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'farm tractor',
        locationKey: 'location_ny'
    },
    {
        titleKey: 'loanType_loanAgainstProperty',
        providerKey: 'provider_gatiFinance',
        interestRate: '9.0% - 14.0%',
        maxAmount: 'Up to 60% of property value',
        tenure: 'Up to 15 years',
        eligibility: 'Based on property value and ownership.',
        documents: 'Property documents, Income proof.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'house keys',
        locationKey: 'location_la'
    },
    {
        titleKey: 'loanType_microfinance',
        providerKey: 'provider_shikshaCorp',
        interestRate: '15.0% - 25.0%',
        maxAmount: 'Up to $10,000',
        tenure: '6 months - 2 years',
        eligibility: 'Group lending, minimal documentation, for small entrepreneurs.',
        documents: 'Group formation documents, Basic ID.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'community group',
        locationKey: 'location_chicago'
    }
];

export default function CompareLoansPage() {
    const { language } = useContext(LanguageContext);
    const t = translations[language];

    const [searchTerm, setSearchTerm] = useState('');
    const [loanType, setLoanType] = useState('all');
    const [provider, setProvider] = useState('all');
    const [location, setLocation] = useState('all');
    const [interestRate, setInterestRate] = useState(40);
    const [tenure, setTenure] = useState(30);
    const [loanAmount, setLoanAmount] = useState(1000000);

    const filteredLoans = loanOptions.filter(loan => {
        const title = t[loan.titleKey as keyof typeof t] as string;
        const providerName = t[loan.providerKey as keyof typeof t] as string;
        const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase()) || providerName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesLoanType = loanType === 'all' || loan.titleKey.toLowerCase().replace(' ', '-') === loanType;
        const matchesProvider = provider === 'all' || loan.providerKey.toLowerCase().replace(' ', '-') === provider;
        const matchesLocation = location === 'all' || loan.locationKey === location;
        
        const maxInterest = parseFloat(loan.interestRate.split('-')[1]);
        const matchesInterestRate = maxInterest <= interestRate;

        const maxTenure = parseInt(loan.tenure.split(' ')[2]);
        const matchesTenure = tenure === 30 || maxTenure <= tenure;

        const maxAmount = parseInt(loan.maxAmount.replace(/[^0-9]/g, ''));
        const matchesLoanAmount = loanAmount === 1000000 || maxAmount <= loanAmount;

        return matchesSearch && matchesLoanType && matchesProvider && matchesLocation && matchesInterestRate && matchesTenure && matchesLoanAmount;
    });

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
                                <SelectItem value="provider_nirmanBank">{t.provider_nirmanBank}</SelectItem>
                                <SelectItem value="provider_gatiFinance">{t.provider_gatiFinance}</SelectItem>
                                <SelectItem value="provider_avasarCapital">{t.provider_avasarCapital}</SelectItem>
                                <SelectItem value="provider_shikshaCorp">{t.provider_shikshaCorp}</SelectItem>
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
                                <SelectItem value="all">{t.compareLoans_allLocations}</SelectItem>
                                <SelectItem value="location_ny">{t.location_ny}</SelectItem>
                                <SelectItem value="location_la">{t.location_la}</SelectItem>
                                <SelectItem value="location_chicago">{t.location_chicago}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-4 col-span-1 md:col-span-2 lg:col-span-3">
                        <div className="grid gap-2">
                            <Label>{t.compareLoans_maxInterestRate}: {interestRate}%</Label>
                            <Slider defaultValue={[interestRate]} max={40} step={1} onValueChange={(value) => setInterestRate(value[0])} />
                        </div>
                        <div className="grid gap-2">
                            <Label>{t.compareLoans_maxTenure}: {tenure} {t.loans_tenure}</Label>
                            <Slider defaultValue={[tenure]} max={30} step={1} onValueChange={(value) => setTenure(value[0])} />
                        </div>
                        <div className="grid gap-2">
                            <Label>{t.compareLoans_maxLoanAmount}: ₹{loanAmount.toLocaleString()}</Label>
                            <Slider defaultValue={[loanAmount]} max={1000000} step={1000} onValueChange={(value) => setLoanAmount(value[0])} />
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold font-headline mb-4">{t.compareLoans_loanOptions}</h2>
                <div className="grid gap-6 md:grid-cols-1">
                    {filteredLoans.length > 0 ? filteredLoans.map((loan, index) => (
                        <Card key={index} className="flex flex-col md:flex-row items-stretch">
                            <div className="md:w-1/3 p-6 pr-0">
                                <Image src={loan.image} alt={t[loan.titleKey as keyof typeof t] as string} width={300} height={200} className="w-full h-full object-cover rounded-md" data-ai-hint={loan.hint} />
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

    