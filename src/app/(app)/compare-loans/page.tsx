
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import Image from 'next/image';
import { Search } from 'lucide-react';

const loanOptions = [
    {
        title: 'Gold Loan',
        provider: 'Nirman Bank',
        interestRate: '7.5% - 12.5%',
        maxAmount: 'Up to $50,000',
        tenure: '6 months - 3 years',
        eligibility: 'Minimal documentation, based on gold value. Must be over 18.',
        documents: 'ID proof, Address proof, Gold items.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'gold bars',
        location: 'ny'
    },
    {
        title: 'Home Loan',
        provider: 'Gati Finance',
        interestRate: '6.5% - 9.5%',
        maxAmount: 'Up to $500,000',
        tenure: 'Up to 30 years',
        eligibility: 'Based on income, credit score, and property value.',
        documents: 'Income proof, Property documents, Credit report.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'modern house',
        location: 'la'
    },
    {
        title: 'Education Loan',
        provider: 'Shiksha Corp',
        interestRate: '8.0% - 11.0%',
        maxAmount: 'Up to $100,000',
        tenure: 'Up to 15 years',
        eligibility: 'Based on academic record and co-applicant\'s income.',
        documents: 'Admission letter, Fee structure, Co-applicant income proof.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'student graduation',
        location: 'chicago'
    },
    {
        title: 'Personal Loan',
        provider: 'Avasar Capital',
        interestRate: '10.0% - 20.0%',
        maxAmount: 'Up to $50,000',
        tenure: '1 - 5 years',
        eligibility: 'Based on income and credit score. Salaried individuals preferred.',
        documents: 'ID proof, Address proof, Bank statements.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'happy person',
        location: 'ny'
    },
    {
        title: 'Business Loan',
        provider: 'Gati Finance',
        interestRate: '12.0% - 25.0%',
        maxAmount: 'Up to $250,000',
        tenure: '1 - 10 years',
        eligibility: 'Based on business plan and financial history. Minimum 2 years in operation.',
        documents: 'Business registration, Financial statements, Tax returns.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'small business',
        location: 'la'
    },
    {
        title: 'Vehicle Loan',
        provider: 'Nirman Bank',
        interestRate: '7.0% - 10.0%',
        maxAmount: 'Up to 90% of vehicle value',
        tenure: '1 - 7 years',
        eligibility: 'Based on income and credit score.',
        documents: 'Proforma invoice, Income proof, ID and address proof.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'new car',
        location: 'chicago'
    },
    {
        title: 'Agriculture Loan',
        provider: 'Avasar Capital',
        interestRate: '4.0% - 9.0%',
        maxAmount: 'Varies based on land holding',
        tenure: 'Up to 5 years',
        eligibility: 'Based on land ownership and agricultural activity.',
        documents: 'Land records, Proof of farming activity.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'farm tractor',
        location: 'ny'
    },
    {
        title: 'Loan Against Property',
        provider: 'Gati Finance',
        interestRate: '9.0% - 14.0%',
        maxAmount: 'Up to 60% of property value',
        tenure: 'Up to 15 years',
        eligibility: 'Based on property value and ownership.',
        documents: 'Property documents, Income proof.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'house keys',
        location: 'la'
    },
    {
        title: 'Microfinance',
        provider: 'Shiksha Corp',
        interestRate: '15.0% - 25.0%',
        maxAmount: 'Up to $10,000',
        tenure: '6 months - 2 years',
        eligibility: 'Group lending, minimal documentation, for small entrepreneurs.',
        documents: 'Group formation documents, Basic ID.',
        applicationUrl: '#',
        image: 'https://placehold.co/300x200.png',
        hint: 'community group',
        location: 'chicago'
    }
];

export default function CompareLoansPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [loanType, setLoanType] = useState('all');
    const [provider, setProvider] = useState('all');
    const [location, setLocation] = useState('all');
    const [interestRate, setInterestRate] = useState(40);
    const [tenure, setTenure] = useState(30);
    const [loanAmount, setLoanAmount] = useState(1000000);

    const filteredLoans = loanOptions.filter(loan => {
        const matchesSearch = loan.title.toLowerCase().includes(searchTerm.toLowerCase()) || loan.provider.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesLoanType = loanType === 'all' || loan.title.toLowerCase().replace(' ', '-') === loanType;
        const matchesProvider = provider === 'all' || loan.provider.toLowerCase().replace(' ', '-') === provider;
        const matchesLocation = location === 'all' || loan.location === location;
        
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
                <h1 className="text-3xl font-bold font-headline">Compare Loans</h1>
                <p className="text-muted-foreground">
                    Explore a wide range of loan options tailored to your needs. Compare interest rates, eligibility, and other key factors to make an informed decision.
                </p>
            </div>

            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search for loans..." className="pl-8 sm:w-full" onChange={(e) => setSearchTerm(e.target.value)} />
            </div>

            <div>
                <h2 className="text-xl font-bold font-headline mb-4">Filter Options</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="loan-type">Loan Type</Label>
                        <Select onValueChange={setLoanType} defaultValue="all">
                            <SelectTrigger id="loan-type">
                                <SelectValue placeholder="Select loan type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Loan Types</SelectItem>
                                <SelectItem value="gold-loan">Gold Loan</SelectItem>
                                <SelectItem value="home-loan">Home Loan</SelectItem>
                                <SelectItem value="education-loan">Education Loan</SelectItem>
                                <SelectItem value="personal-loan">Personal Loan</SelectItem>
                                <SelectItem value="business-loan">Business Loan</SelectItem>
                                <SelectItem value="vehicle-loan">Vehicle Loan</SelectItem>
                                <SelectItem value="agriculture-loan">Agriculture Loan</SelectItem>
                                <SelectItem value="loan-against-property">Loan Against Property</SelectItem>
                                <SelectItem value="microfinance">Microfinance</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="provider">Provider</Label>
                        <Select onValueChange={setProvider} defaultValue="all">
                            <SelectTrigger id="provider">
                                <SelectValue placeholder="Select a provider" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Providers</SelectItem>
                                <SelectItem value="nirman-bank">Nirman Bank</SelectItem>
                                <SelectItem value="gati-finance">Gati Finance</SelectItem>
                                <SelectItem value="avasar-capital">Avasar Capital</SelectItem>
                                <SelectItem value="shiksha-corp">Shiksha Corp</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="location">Location</Label>
                        <Select onValueChange={setLocation} defaultValue="all">
                            <SelectTrigger id="location">
                                <SelectValue placeholder="Select a location" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Locations</SelectItem>
                                <SelectItem value="ny">New York</SelectItem>
                                <SelectItem value="la">Los Angeles</SelectItem>
                                <SelectItem value="chicago">Chicago</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-4 col-span-1 md:col-span-2 lg:col-span-3">
                        <div className="grid gap-2">
                            <Label>Max Interest Rate: {interestRate}%</Label>
                            <Slider defaultValue={[interestRate]} max={40} step={1} onValueChange={(value) => setInterestRate(value[0])} />
                        </div>
                        <div className="grid gap-2">
                            <Label>Max Tenure: {tenure} Years</Label>
                            <Slider defaultValue={[tenure]} max={30} step={1} onValueChange={(value) => setTenure(value[0])} />
                        </div>
                        <div className="grid gap-2">
                            <Label>Max Loan Amount: ₹{loanAmount.toLocaleString()}</Label>
                            <Slider defaultValue={[loanAmount]} max={1000000} step={1000} onValueChange={(value) => setLoanAmount(value[0])} />
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold font-headline mb-4">Loan Options</h2>
                <div className="grid gap-6 md:grid-cols-1">
                    {filteredLoans.length > 0 ? filteredLoans.map((loan, index) => (
                        <Card key={index} className="flex flex-col md:flex-row items-stretch">
                            <div className="md:w-1/3 p-6 pr-0">
                                <Image src={loan.image} alt={loan.title} width={300} height={200} className="w-full h-full object-cover rounded-md" data-ai-hint={loan.hint} />
                            </div>
                            <CardContent className="p-6 flex-grow flex flex-col justify-between gap-4">
                                <div>
                                    <CardTitle className="text-lg">{loan.title} by {loan.provider}</CardTitle>
                                    <div className="text-sm text-muted-foreground mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                                       <span>Interest Rate:</span> <strong>{loan.interestRate}</strong>
                                       <span>Max Amount:</span> <strong>{loan.maxAmount}</strong>
                                       <span>Tenure:</span> <strong>{loan.tenure}</strong>
                                    </div>
                                    <CardDescription className="mt-4">
                                        <strong className='text-card-foreground'>Eligibility:</strong> {loan.eligibility}
                                    </CardDescription>
                                     <CardDescription className="mt-2">
                                        <strong className='text-card-foreground'>Documents:</strong> {loan.documents}
                                    </CardDescription>
                                </div>
                                <CardFooter className="p-0">
                                    <Button asChild>
                                        <a href={loan.applicationUrl} target="_blank" rel="noopener noreferrer">Apply Now</a>
                                    </Button>
                                </CardFooter>
                            </CardContent>
                        </Card>
                    )) : (
                        <Card>
                            <CardContent className="p-6 text-center">
                                <p>No loans match the selected criteria. Please adjust your filters.</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}

    