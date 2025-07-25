
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';
import Image from 'next/image';

const allSchemes = [
    { 
      title: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)', 
      category: 'Banking', 
      beneficiary: 'All Citizens', 
      state: 'National',
      description: 'National Mission for Financial Inclusion to ensure access to financial services, including a bank account, credit, insurance, and pension.',
      benefits: 'Zero balance bank account, RuPay debit card, and accident insurance cover of ₹2 lakh.',
      deadline: 'Ongoing',
      documents: 'Aadhaar Card, Passport-sized photographs.',
      applicationUrl: '#',
      image: 'https://placehold.co/300x200.png',
      hint: 'bank passbook'
    },
    { 
      title: 'Pradhan Mantri MUDRA Yojana (PMMY)', 
      category: 'Business', 
      beneficiary: 'Entrepreneurs', 
      state: 'National',
      description: 'Provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises for income-generating activities.',
      benefits: 'Loans under three categories: Shishu (up to ₹50,000), Kishore (₹50,001 to ₹5 lakh), and Tarun (₹5 lakh to ₹10 lakh).',
      deadline: 'Ongoing',
      documents: 'Business plan, KYC documents, and application form from a lending institution.',
      applicationUrl: '#',
      image: 'https://placehold.co/300x200.png',
      hint: 'small shop'
    },
    { 
      title: 'Stand-Up India Scheme', 
      category: 'Business', 
      beneficiary: 'SC/ST/Women', 
      state: 'National',
      description: 'Facilitates bank loans between ₹10 lakh and ₹1 Crore to at least one SC/ST borrower and one woman borrower per bank branch for setting up a greenfield enterprise.',
      benefits: 'Composite loan for setting up a new enterprise in manufacturing, services, or the trading sector.',
      deadline: 'Ongoing',
      documents: 'Caste/Tribe certificate (if applicable), Business plan, and bank application forms.',
      applicationUrl: '#',
      image: 'https://placehold.co/300x200.png',
      hint: 'woman entrepreneur'
    },
    { 
      title: 'Atal Pension Yojana (APY)', 
      category: 'Pension', 
      beneficiary: 'All Citizens', 
      state: 'National',
      description: 'A pension scheme mainly for the unorganized sector workers, providing a guaranteed minimum monthly pension of ₹1,000 to ₹5,000 after the age of 60.',
      benefits: 'Fixed monthly pension for the subscriber, and after their death, to the spouse.',
      deadline: 'Ongoing',
      documents: 'Aadhaar linked bank account.',
      applicationUrl: '#',
      image: 'https://placehold.co/300x200.png',
      hint: 'elderly couple'
    },
    { 
      title: 'National Scholarship Portal (NSP)', 
      category: 'Scholarship', 
      beneficiary: 'Students', 
      state: 'National',
      description: 'A one-stop platform for students to apply for various scholarship schemes offered by different central and state government departments.',
      benefits: 'Varies by scheme, includes financial assistance for pre-matric, post-matric, and higher education.',
      deadline: 'Varies by scheme (typically between July-December)',
      documents: 'Educational certificates, Domicile certificate, Caste/income certificate as per scheme.',
      applicationUrl: '#',
      image: 'https://placehold.co/300x200.png',
      hint: 'students studying'
    },
    { 
      title: 'PM-KISAN Scheme', 
      category: 'Subsidy', 
      beneficiary: 'Farmers', 
      state: 'National',
      description: 'A central sector scheme with 100% funding from the Government of India to supplement the financial needs of all land-holding farmers.',
      benefits: '₹6,000 per year in three equal installments of ₹2,000 each.',
      deadline: 'Ongoing',
      documents: 'Land records, Aadhaar card, Bank account details.',
      applicationUrl: '#',
      image: 'https://placehold.co/300x200.png',
      hint: 'farmer in field'
    },
     { 
      title: 'Mukhyamantri Kanya Utthan Yojana', 
      category: 'Grant', 
      beneficiary: 'Girl Child', 
      state: 'Bihar',
      description: 'A scheme by the Bihar government to promote girls education and curb child marriage.',
      benefits: 'Financial assistance at various stages of a girl\'s life, from birth to graduation.',
      deadline: 'Varies',
      documents: 'Birth certificate, Domicile of Bihar, Educational documents.',
      applicationUrl: '#',
      image: 'https://placehold.co/300x200.png',
      hint: 'girl smiling'
    },
    { 
      title: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)', 
      category: 'Insurance', 
      beneficiary: 'All Citizens', 
      state: 'National',
      description: 'Accident Insurance Scheme with a cover of ₹2 lakh for accidental death and full disability and ₹1 lakh for partial disability.',
      benefits: 'Insurance cover at a premium of just ₹20 per year.',
      deadline: 'Ongoing (enrollment period usually May)',
      documents: 'Bank account with auto-debit facility.',
      applicationUrl: '#',
      image: 'https://placehold.co/300x200.png',
      hint: 'insurance document'
    },
];

export default function SchemesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [beneficiary, setBeneficiary] = useState('all');
  const [location, setLocation] = useState('all');

  const filteredSchemes = allSchemes.filter(scheme => {
    const matchesSearch = scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) || scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || scheme.category.toLowerCase() === category;
    const matchesBeneficiary = beneficiary === 'all' || scheme.beneficiary.toLowerCase().replace(' ', '-') === beneficiary;
    const matchesLocation = location === 'all' || scheme.state.toLowerCase() === location || scheme.state === 'National';

    return matchesSearch && matchesCategory && matchesBeneficiary && matchesLocation;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Government Schemes</h1>
        <p className="text-muted-foreground">Explore financial schemes and benefits from the government.</p>
      </div>

      <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search for schemes..." className="pl-8 sm:w-full" onChange={(e) => setSearchTerm(e.target.value)} />
      </div>
      
      <div className="flex flex-wrap gap-3">
          <Select onValueChange={setCategory} defaultValue="all">
            <SelectTrigger className="w-auto">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="banking">Banking</SelectItem>
              <SelectItem value="business">Business</SelectItem>
              <SelectItem value="pension">Pension</SelectItem>
              <SelectItem value="insurance">Insurance</SelectItem>
              <SelectItem value="scholarship">Scholarship</SelectItem>
              <SelectItem value="grant">Grant</SelectItem>
              <SelectItem value="subsidy">Subsidy</SelectItem>
            </SelectContent>
          </Select>
          <Select onValueChange={setBeneficiary} defaultValue="all">
            <SelectTrigger className="w-auto">
              <SelectValue placeholder="Beneficiary Group" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Beneficiaries</SelectItem>
              <SelectItem value="all-citizens">All Citizens</SelectItem>
              <SelectItem value="women">Women</SelectItem>
              <SelectItem value="sc/st/women">SC/ST/Women</SelectItem>
              <SelectItem value="entrepreneurs">Entrepreneurs</SelectItem>
              <SelectItem value="students">Students</SelectItem>
              <SelectItem value="farmers">Farmers</SelectItem>
              <SelectItem value="girl-child">Girl Child</SelectItem>
            </SelectContent>
          </Select>
           <Select onValueChange={setLocation} defaultValue="all">
            <SelectTrigger className="w-auto">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="national">National</SelectItem>
              <SelectItem value="bihar">Bihar</SelectItem>
            </SelectContent>
          </Select>
      </div>
      
      <div className="grid gap-6 md:grid-cols-1">
        {filteredSchemes.length > 0 ? filteredSchemes.map((scheme, index) => (
          <Card key={index} className="flex flex-col md:flex-row items-stretch">
            <CardContent className="p-6 flex-grow flex flex-col justify-between gap-4">
                <div>
                    <CardTitle className="text-lg">{scheme.title}</CardTitle>
                    <div className="flex gap-2 pt-2 flex-wrap">
                        <Badge variant="secondary">{scheme.category}</Badge>
                        <Badge variant="outline">{scheme.beneficiary}</Badge>
                        <Badge variant="outline">{scheme.state}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">{scheme.description}</p>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="font-semibold text-card-foreground">Benefits:</p>
                            <p className="text-muted-foreground">{scheme.benefits}</p>
                        </div>
                         <div>
                            <p className="font-semibold text-card-foreground">Deadline:</p>
                            <p className="text-muted-foreground">{scheme.deadline}</p>
                        </div>
                         <div>
                            <p className="font-semibold text-card-foreground">Documents:</p>
                            <p className="text-muted-foreground">{scheme.documents}</p>
                        </div>
                    </div>
                </div>
                <CardFooter className="p-0">
                    <Button asChild>
                        <a href={scheme.applicationUrl} target="_blank" rel="noopener noreferrer">View Details</a>
                    </Button>
                </CardFooter>
            </CardContent>
            <div className="md:w-1/3 p-6 pt-0 md:pt-6 md:pl-0">
                <Image src={scheme.image} alt={scheme.title} width={300} height={200} className="w-full h-full object-cover rounded-md" data-ai-hint={scheme.hint} />
            </div>
          </Card>
        )) : (
            <Card>
                <CardContent className="p-6 text-center">
                    <p>No schemes match the selected criteria. Please adjust your filters.</p>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}

