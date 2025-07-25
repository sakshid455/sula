import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';

export default function SchemesPage() {
  const schemes = [
    { title: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)', category: 'Banking', eligibility: 'All Citizens', description: 'National Mission for Financial Inclusion to ensure access to financial services.' },
    { title: 'Pradhan Mantri MUDRA Yojana (PMMY)', category: 'Business', eligibility: 'Entrepreneurs', description: 'Provides loans up to 10 lakh to non-corporate, non-farm small/micro enterprises.' },
    { title: 'Stand-Up India Scheme', category: 'Business', eligibility: 'SC/ST/Women', description: 'Facilitates bank loans between 10 lakh and 1 Crore to at least one SC/ST borrower and one woman borrower per bank branch.' },
    { title: 'Atal Pension Yojana (APY)', category: 'Pension', eligibility: 'All Citizens', description: 'A pension scheme for citizens of India focused on the unorganized sector workers.' },
    { title: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)', category: 'Insurance', eligibility: 'All Citizens', description: 'Accident Insurance Scheme with a cover of 2 lakh for accidental death and full disability.' },
    { title: 'Sukanya Samriddhi Yojana (SSY)', category: 'Savings', eligibility: 'Girl Child', description: 'A small deposit scheme for the girl child, as part of the "Beti Bachao Beti Padhao" campaign.' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Government Schemes</h1>
        <p className="text-muted-foreground">Explore financial schemes and benefits from the government.</p>
      </div>

      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search schemes..." className="pl-8 sm:w-full" />
            </div>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="banking">Banking</SelectItem>
                <SelectItem value="business">Business</SelectItem>
                <SelectItem value="pension">Pension</SelectItem>
                <SelectItem value="insurance">Insurance</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Filter by eligibility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Citizens</SelectItem>
                <SelectItem value="women">Women</SelectItem>
                <SelectItem value="sc-st">SC/ST</SelectItem>
                <SelectItem value="entrepreneurs">Entrepreneurs</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {schemes.map((scheme, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <CardTitle>{scheme.title}</CardTitle>
              <div className="flex gap-2 pt-2">
                <Badge variant="secondary">{scheme.category}</Badge>
                <Badge variant="outline">{scheme.eligibility}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{scheme.description}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Learn More</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
