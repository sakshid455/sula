import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';

export default function LoansPage() {
  const loanOptions = [
    { bank: 'Nirman Bank', interest: '8.5%', tenure: '20 Years', processingFee: '0.5%', type: 'Home Loan', logo: 'landmark' },
    { bank: 'Gati Finance', interest: '10.2%', tenure: '7 Years', processingFee: '1.0%', type: 'Car Loan', logo: 'car' },
    { bank: 'Avasar Capital', interest: '12.5%', tenure: '5 Years', processingFee: '2.0%', type: 'Personal Loan', logo: 'user' },
    { bank: 'Shiksha Corp', interest: '9.1%', tenure: '10 Years', processingFee: '0.25%', type: 'Education Loan', logo: 'book-open' },
    { bank: 'Vyapar Solutions', interest: '11.8%', tenure: '5 Years', processingFee: '1.5%', type: 'Business Loan', logo: 'briefcase' },
    { bank: 'Nirman Bank', interest: '11.5%', tenure: '3 Years', processingFee: '1.75%', type: 'Personal Loan', logo: 'landmark' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Find the Best Loan</h1>
        <p className="text-muted-foreground">Compare and apply for loans that fit your needs.</p>
      </div>
      
      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="grid gap-2">
              <Label htmlFor="loan-type">Loan Type</Label>
              <Select>
                <SelectTrigger id="loan-type">
                  <SelectValue placeholder="Select loan type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="personal">Personal Loan</SelectItem>
                  <SelectItem value="home">Home Loan</SelectItem>
                  <SelectItem value="car">Car Loan</SelectItem>
                  <SelectItem value="education">Education Loan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="amount">Loan Amount (₹)</Label>
              <Input id="amount" placeholder="e.g., 500000" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tenure">Tenure (Years)</Label>
              <Input id="tenure" placeholder="e.g., 5" />
            </div>
            <div className="flex items-end">
              <Button className="w-full">Search Loans</Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loanOptions.map((loan, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{loan.bank}</CardTitle>
                  <CardDescription>{loan.type}</CardDescription>
                </div>
                 <Image src={`https://placehold.co/40x40.png`} width={40} height={40} alt={`${loan.bank} logo`} className="rounded-full" data-ai-hint="bank logo" />
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-muted-foreground">Interest Rate</p>
                <p className="font-semibold">{loan.interest}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Max Tenure</p>
                <p className="font-semibold">{loan.tenure}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fee</p>
                <p className="font-semibold">{loan.processingFee}</p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button variant="outline">Details</Button>
              <Button>Apply Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
