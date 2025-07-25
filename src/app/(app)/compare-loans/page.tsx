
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
        titleKey: 'loanType_home',
        providerKey: 'provider_sbi',
        interestRate: '8.5% - 9.85%',
        maxAmount: 'Up to ₹10,00,00,000',
        tenure: 'Up to 30 years',
        eligibility: 'Based on income, credit score, and property value. Salaried and self-employed eligible.',
        documents: 'Income proof, Property documents, Credit report, KYC documents.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'modern house',
        locationKey: 'location_national'
    },
    {
        titleKey: 'loanType_personal',
        providerKey: 'provider_hdfc',
        interestRate: '10.5% - 21.0%',
        maxAmount: 'Up to ₹40,00,000',
        tenure: '1 - 5 years',
        eligibility: 'Based on income and credit score. Salaried individuals preferred.',
        documents: 'ID proof, Address proof, Bank statements, Salary slips.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'happy person',
        locationKey: 'location_national'
    },
    {
        titleKey: 'loanType_vehicle',
        providerKey: 'provider_icici',
        interestRate: '9.0% - 12.75%',
        maxAmount: 'Up to 100% of ex-showroom price',
        tenure: '1 - 7 years',
        eligibility: 'Based on income and credit score.',
        documents: 'Proforma invoice, Income proof, ID and address proof.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'new car',
        locationKey: 'location_national'
    },
    {
        titleKey: 'loanType_education',
        providerKey: 'provider_pnb',
        interestRate: '8.2% - 11.25%',
        maxAmount: 'Up to ₹1,50,00,000',
        tenure: 'Up to 15 years',
        eligibility: 'Based on academic record and co-applicant\'s income.',
        documents: 'Admission letter, Fee structure, Co-applicant income proof.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'student graduation',
        locationKey: 'location_national'
    },
     {
        titleKey: 'loanType_business',
        providerKey: 'provider_axis',
        interestRate: '11.0% - 22.0%',
        maxAmount: 'Up to ₹50,00,000',
        tenure: '1 - 5 years',
        eligibility: 'Based on business plan and financial history. Minimum 3 years in operation.',
        documents: 'Business registration, Financial statements, Tax returns, KYC of promoters.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'small business',
        locationKey: 'location_national'
    },
    {
        titleKey: 'loanType_gold',
        providerKey: 'provider_bob',
        interestRate: '7.8% - 9.5%',
        maxAmount: 'Up to ₹50,00,000',
        tenure: 'Up to 3 years',
        eligibility: 'Minimal documentation, based on gold value. Must be over 18.',
        documents: 'ID proof, Address proof, Gold items.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'gold bars',
        locationKey: 'location_national'
    },
    {
        titleKey: 'loanType_home',
        providerKey: 'provider_canara',
        interestRate: '8.4% - 10.35%',
        maxAmount: 'Need-based',
        tenure: 'Up to 30 years',
        eligibility: 'Resident Indian, good credit score, stable income source.',
        documents: 'Application form, KYC, Income proof, Property documents.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'family home',
        locationKey: 'location_national'
    },
    {
        titleKey: 'loanType_personal',
        providerKey: 'provider_kotak',
        interestRate: '10.99% onwards',
        maxAmount: 'Up to ₹25,00,000',
        tenure: '1 - 5 years',
        eligibility: 'Salaried individuals with a minimum monthly income.',
        documents: 'KYC documents, Salary slips for last 3 months, Bank statement.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'shopping bags',
        locationKey: 'location_national'
    },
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
        
        const maxInterest = parseFloat(loan.interestRate.split('-')[1] || loan.interestRate.replace(/[^0-9.]/g, ''));
        const matchesInterestRate = maxInterest <= interestRate;

        const maxTenure = parseInt(loan.tenure.split(' ')[0]);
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
                                <SelectItem value="provider_sbi">{t.provider_sbi}</SelectItem>
                                <SelectItem value="provider_pnb">{t.provider_pnb}</SelectItem>
                                <SelectItem value="provider_bob">{t.provider_bob}</SelectItem>
                                <SelectItem value="provider_canara">{t.provider_canara}</SelectItem>
                                <SelectItem value="provider_hdfc">{t.provider_hdfc}</SelectItem>
                                <SelectItem value="provider_icici">{t.provider_icici}</SelectItem>
                                <SelectItem value="provider_axis">{t.provider_axis}</SelectItem>
                                <SelectItem value="provider_kotak">{t.provider_kotak}</SelectItem>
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
                                <SelectItem value="national">{t.location_national}</SelectItem>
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
