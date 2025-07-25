import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';
import Image from 'next/image';

export default function SchemesPage() {
  const schemes = [
    { 
      title: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)', 
      category: 'Banking', 
      eligibility: 'All Citizens', 
      description: 'National Mission for Financial Inclusion to ensure access to financial services.',
      image: 'https://placehold.co/300x200.png',
      hint: 'bank passbook'
    },
    { 
      title: 'Pradhan Mantri MUDRA Yojana (PMMY)', 
      category: 'Business', 
      eligibility: 'Entrepreneurs', 
      description: 'Provides loans up to 10 lakh to non-corporate, non-farm small/micro enterprises.',
      image: 'https://placehold.co/300x200.png',
      hint: 'small shop'
    },
    { 
      title: 'Stand-Up India Scheme', 
      category: 'Business', 
      eligibility: 'SC/ST/Women', 
      description: 'Facilitates bank loans between 10 lakh and 1 Crore to at least one SC/ST borrower and one woman borrower per bank branch.',
      image: 'https://placehold.co/300x200.png',
      hint: 'woman entrepreneur'
    },
    { 
      title: 'Atal Pension Yojana (APY)', 
      category: 'Pension', 
      eligibility: 'All Citizens', 
      description: 'A pension scheme for citizens of India focused on the unorganized sector workers.',
      image: 'https://placehold.co/300x200.png',
      hint: 'elderly couple'
    },
    { 
      title: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)', 
      category: 'Insurance', 
      eligibility: 'All Citizens', 
      description: 'Accident Insurance Scheme with a cover of 2 lakh for accidental death and full disability.',
      image: 'https://placehold.co/300x200.png',
      hint: 'insurance document'
    },
    { 
      title: 'Sukanya Samriddhi Yojana (SSY)', 
      category: 'Savings', 
      eligibility: 'Girl Child', 
      description: 'A small deposit scheme for the girl child, as part of the "Beti Bachao Beti Padhao" campaign.',
      image: 'https://placehold.co/300x200.png',
      hint: 'girl smiling'
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Government Schemes</h1>
        <p className="text-muted-foreground">Explore financial schemes and benefits from the government.</p>
      </div>

      <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search for schemes..." className="pl-8 sm:w-full" />
      </div>
      
      <div className="flex flex-wrap gap-3">
          <Select>
            <SelectTrigger className="w-auto">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="banking">Banking</SelectItem>
              <SelectItem value="business">Business</SelectItem>
              <SelectItem value="pension">Pension</SelectItem>
              <SelectItem value="insurance">Insurance</SelectItem>
              <SelectItem value="savings">Savings</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-auto">
              <SelectValue placeholder="Beneficiary Group" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Citizens</SelectItem>
              <SelectItem value="women">Women</SelectItem>
              <SelectItem value="sc-st">SC/ST</SelectItem>
              <SelectItem value="entrepreneurs">Entrepreneurs</SelectItem>
              <SelectItem value="girl-child">Girl Child</SelectItem>
            </SelectContent>
          </Select>
      </div>
      

      <div className="grid gap-6 md:grid-cols-1">
        {schemes.map((scheme, index) => (
          <Card key={index} className="flex flex-col md:flex-row items-stretch">
            <CardContent className="p-6 flex-grow flex flex-col justify-between gap-4">
                <div>
                    <CardTitle className="text-lg">{scheme.title}</CardTitle>
                    <div className="flex gap-2 pt-2">
                        <Badge variant="secondary">{scheme.category}</Badge>
                        <Badge variant="outline">{scheme.eligibility}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{scheme.description}</p>
                </div>
                <CardFooter className="p-0">
                    <Button>View Details</Button>
                </CardFooter>
            </CardContent>
            <div className="md:w-1/3 p-6 pt-0 md:pt-6 md:pl-0">
                <Image src={scheme.image} alt={scheme.title} width={300} height={200} className="w-full h-full object-cover rounded-md" data-ai-hint={scheme.hint} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
