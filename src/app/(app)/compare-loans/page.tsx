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
        description: 'Interest Rate: 7.5% - 12.5% Max Amount: Up to $50,000 Tenure: 6 months - 3 years Eligibility: Minimal documentation, based on gold value',
        image: 'https://placehold.co/300x200.png',
        hint: 'gold bars'
    },
    {
        title: 'Home Loan',
        description: "Interest Rate: 6.5% - 9.5% Max Amount: Up to $500,000 Tenure: Up to 30 years Eligibility: Based on income, credit score, and property value",
        image: 'https://placehold.co/300x200.png',
        hint: 'modern house'
    },
    {
        title: 'Education Loan',
        description: "Interest Rate: 8.0% - 11.0% Max Amount: Up to $100,000 Tenure: Up to 15 years Eligibility: Based on academic record and co-applicant's income",
        image: 'https://placehold.co/300x200.png',
        hint: 'student graduation'
    },
    {
        title: 'Personal Loan',
        description: 'Interest Rate: 10.0% - 20.0% Max Amount: Up to $50,000 Tenure: 1 - 5 years Eligibility: Based on income and credit score',
        image: 'https://placehold.co/300x200.png',
        hint: 'happy person'
    },
    {
        title: 'Business Loan',
        description: 'Interest Rate: 12.0% - 25.0% Max Amount: Up to $250,000 Tenure: 1 - 10 years Eligibility: Based on business plan and financial history',
        image: 'https://placehold.co/300x200.png',
        hint: 'small business'
    },
    {
        title: 'Vehicle Loan',
        description: "Interest Rate: 7.0% - 10.0% Max Amount: Up to 90% of vehicle value Tenure: 1 - 7 years Eligibility: Based on income and credit score",
        image: 'https://placehold.co/300x200.png',
        hint: 'new car'
    },
    {
        title: 'Agriculture Loan',
        description: 'Interest Rate: 4.0% - 9.0% Max Amount: Varies based on land holding Tenure: Up to 5 years Eligibility: Based on land ownership and agricultural activity',
        image: 'https://placehold.co/300x200.png',
        hint: 'farm tractor'
    },
    {
        title: 'Loan Against Property',
        description: 'Interest Rate: 9.0% - 14.0% Max Amount: Up to 60% of property value Tenure: Up to 15 years Eligibility: Based on property value and ownership',
        image: 'https://placehold.co/300x200.png',
        hint: 'house keys'
    },
    {
        title: 'Microfinance',
        description: 'Interest Rate: 15.0% - 25.0% Max Amount: Up to $10,000 Tenure: 6 months - 2 years Eligibility: Group lending, minimal documentation',
        image: 'https://placehold.co/300x200.png',
        hint: 'community group'
    }
];

export default function CompareLoansPage() {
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
                <Input type="search" placeholder="Search for loans..." className="pl-8 sm:w-full" />
            </div>

            <div>
                <h2 className="text-xl font-bold font-headline mb-4">Filter Options</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="loan-type">Loan Type</Label>
                        <Select>
                            <SelectTrigger id="loan-type">
                                <SelectValue placeholder="Select loan type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="gold">Gold Loan</SelectItem>
                                <SelectItem value="home">Home Loan</SelectItem>
                                <SelectItem value="education">Education Loan</SelectItem>
                                <SelectItem value="personal">Personal Loan</SelectItem>
                                <SelectItem value="business">Business Loan</SelectItem>
                                <SelectItem value="vehicle">Vehicle Loan</SelectItem>
                                <SelectItem value="agriculture">Agriculture Loan</SelectItem>
                                <SelectItem value="property">Loan Against Property</SelectItem>
                                <SelectItem value="microfinance">Microfinance</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="provider">Provider</Label>
                        <Select>
                            <SelectTrigger id="provider">
                                <SelectValue placeholder="Select a provider" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="nirman">Nirman Bank</SelectItem>
                                <SelectItem value="gati">Gati Finance</SelectItem>
                                <SelectItem value="avasar">Avasar Capital</SelectItem>
                                <SelectItem value="shiksha">Shiksha Corp</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="location">Location</Label>
                        <Select>
                            <SelectTrigger id="location">
                                <SelectValue placeholder="Select a location" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ny">New York</SelectItem>
                                <SelectItem value="la">Los Angeles</SelectItem>
                                <SelectItem value="chicago">Chicago</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid gap-4 col-span-1 md:col-span-2 lg:col-span-3">
                        <div className="grid gap-2">
                            <Label>Interest Rate (%)</Label>
                            <Slider defaultValue={[20]} max={40} step={1} />
                        </div>
                        <div className="grid gap-2">
                            <Label>Tenure (Years)</Label>
                            <Slider defaultValue={[10]} max={30} step={1} />
                        </div>
                        <div className="grid gap-2">
                            <Label>Loan Amount (₹)</Label>
                            <Slider defaultValue={[250000]} max={1000000} step={1000} />
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold font-headline mb-4">Loan Options</h2>
                <div className="grid gap-6 md:grid-cols-1">
                    {loanOptions.map((loan, index) => (
                        <Card key={index} className="flex flex-col md:flex-row items-stretch">
                            <CardContent className="p-6 flex-grow flex flex-col justify-between gap-4">
                                <div>
                                    <CardTitle className="text-lg">{loan.title}</CardTitle>
                                    <CardDescription className="mt-2">{loan.description}</CardDescription>
                                </div>
                                <CardFooter className="p-0">
                                    <Button>Apply Now</Button>
                                </CardFooter>
                            </CardContent>
                            <div className="md:w-1/3 p-6 pt-0 md:pt-6 md:pl-0">
                                <Image src={loan.image} alt={loan.title} width={300} height={200} className="w-full h-full object-cover rounded-md" data-ai-hint={loan.hint} />
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
