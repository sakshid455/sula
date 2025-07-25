
'use client';

import { useState, useContext } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Landmark, Briefcase, IndianRupee, ShieldCheck, Award, Hand, BookOpen, PiggyBank, Sparkles, Building, Tractor, University, User, Car, Home } from 'lucide-react';
import Image from 'next/image';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

const allSchemes = [
    { 
      title: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)', 
      categoryKey: 'schemeCategory_banking', 
      beneficiaryKey: 'schemeBeneficiary_allCitizens', 
      stateKey: 'location_national',
      description: 'National Mission for Financial Inclusion to ensure access to financial services, including a bank account, credit, insurance, and pension.',
      benefits: 'Zero balance bank account, RuPay debit card, and accident insurance cover of ₹2 lakh.',
      deadline: 'Ongoing',
      documents: 'Aadhaar Card, Passport-sized photographs.',
      applicationUrl: 'https://pmjdy.gov.in/',
      image: 'https://placehold.co/300x200.png',
      hint: 'bank passbook',
      icon: <Landmark className="size-8 text-primary" />
    },
    { 
      title: 'Pradhan Mantri MUDRA Yojana (PMMY)', 
      categoryKey: 'schemeCategory_business', 
      beneficiaryKey: 'schemeBeneficiary_entrepreneurs', 
      stateKey: 'location_national',
      description: 'Provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises for income-generating activities.',
      benefits: 'Loans under three categories: Shishu (up to ₹50,000), Kishore (₹50,001 to ₹5 lakh), and Tarun (₹5 lakh to ₹10 lakh).',
      deadline: 'Ongoing',
      documents: 'Business plan, KYC documents, and application form from a lending institution.',
      applicationUrl: 'https://www.mudra.org.in/',
      image: 'https://placehold.co/300x200.png',
      hint: 'small shop',
      icon: <Briefcase className="size-8 text-primary" />
    },
    { 
      title: 'Stand-Up India Scheme', 
      categoryKey: 'schemeCategory_business', 
      beneficiaryKey: 'schemeBeneficiary_scStWomen', 
      stateKey: 'location_national',
      description: 'Facilitates bank loans between ₹10 lakh and ₹1 Crore to at least one SC/ST borrower and one woman borrower per bank branch for setting up a greenfield enterprise.',
      benefits: 'Composite loan for setting up a new enterprise in manufacturing, services, or the trading sector.',
      deadline: 'Ongoing',
      documents: 'Caste/Tribe certificate (if applicable), Business plan, and bank application forms.',
      applicationUrl: 'https://www.standupmitra.in/',
      image: 'https://placehold.co/300x200.png',
      hint: 'woman entrepreneur',
      icon: <Briefcase className="size-8 text-primary" />
    },
    { 
      title: 'Atal Pension Yojana (APY)', 
      categoryKey: 'schemeCategory_pension', 
      beneficiaryKey: 'schemeBeneficiary_allCitizens', 
      stateKey: 'location_national',
      description: 'A pension scheme mainly for the unorganized sector workers, providing a guaranteed minimum monthly pension of ₹1,000 to ₹5,000 after the age of 60.',
      benefits: 'Fixed monthly pension for the subscriber, and after their death, to the spouse.',
      deadline: 'Ongoing',
      documents: 'Aadhaar linked bank account.',
      applicationUrl: 'https://www.npscra.nsdl.co.in/scheme-details.php',
      image: 'https://placehold.co/300x200.png',
      hint: 'elderly couple',
      icon: <IndianRupee className="size-8 text-primary" />
    },
     { 
      title: 'SBI Recurring Deposit', 
      categoryKey: 'schemeCategory_savings', 
      beneficiaryKey: 'schemeBeneficiary_allCitizens', 
      stateKey: 'provider_sbi',
      description: 'A product to provide a person with an opportunity to build up capital through regular monthly deposits of fixed sum over a period of time.',
      benefits: 'Higher interest rates than savings accounts. Flexible tenure options.',
      deadline: 'Ongoing',
      documents: 'KYC documents for new customers.',
      applicationUrl: 'https://retail.onlinesbi.sbi/retail/login.htm',
      image: 'https://placehold.co/300x200.png',
      hint: 'piggy bank',
      icon: <PiggyBank className="size-8 text-primary" />
    },
    { 
      title: 'HDFC Bank Senior Citizen FD', 
      categoryKey: 'schemeCategory_savings', 
      beneficiaryKey: 'schemeBeneficiary_seniors', 
      stateKey: 'provider_hdfc',
      description: 'Fixed Deposit scheme for senior citizens offering higher interest rates.',
      benefits: 'Preferential interest rates for individuals above 60 years of age.',
      deadline: 'Ongoing',
      documents: 'Age proof, KYC documents.',
      applicationUrl: 'https://www.hdfcbank.com/personal/save/deposits/fixed-deposit/senior-citizen-fixed-deposit',
      image: 'https://placehold.co/300x200.png',
      hint: 'happy senior citizen',
      icon: <Sparkles className="size-8 text-primary" />
    },
    { 
      title: 'National Scholarship Portal (NSP)', 
      categoryKey: 'schemeCategory_scholarship', 
      beneficiaryKey: 'schemeBeneficiary_students', 
      stateKey: 'location_national',
      description: 'A one-stop platform for students to apply for various scholarship schemes offered by different central and state government departments.',
      benefits: 'Varies by scheme, includes financial assistance for pre-matric, post-matric, and higher education.',
      deadline: 'Varies by scheme (typically between July-December)',
      documents: 'Educational certificates, Domicile certificate, Caste/income certificate as per scheme.',
      applicationUrl: 'https://scholarships.gov.in/',
      image: 'https://placehold.co/300x200.png',
      hint: 'students studying',
      icon: <Award className="size-8 text-primary" />
    },
    { 
      title: 'PM-KISAN Scheme', 
      categoryKey: 'schemeCategory_subsidy', 
      beneficiaryKey: 'schemeBeneficiary_farmers', 
      stateKey: 'location_national',
      description: 'A central sector scheme with 100% funding from the Government of India to supplement the financial needs of all land-holding farmers.',
      benefits: '₹6,000 per year in three equal installments of ₹2,000 each.',
      deadline: 'Ongoing',
      documents: 'Land records, Aadhaar card, Bank account details.',
      applicationUrl: 'https://pmkisan.gov.in/',
      image: 'https://placehold.co/300x200.png',
      hint: 'farmer in field',
      icon: <Hand className="size-8 text-primary" />
    },
     { 
      title: 'Mukhyamantri Kanya Utthan Yojana', 
      categoryKey: 'schemeCategory_grant', 
      beneficiaryKey: 'schemeBeneficiary_girlChild', 
      stateKey: 'location_bihar',
      description: 'A scheme by the Bihar government to promote girls education and curb child marriage.',
      benefits: 'Financial assistance at various stages of a girl\'s life, from birth to graduation.',
      deadline: 'Varies',
      documents: 'Birth certificate, Domicile of Bihar, Educational documents.',
      applicationUrl: 'https://ekalyan.bih.nic.in/',
      image: 'https://placehold.co/300x200.png',
      hint: 'girl smiling',
      icon: <BookOpen className="size-8 text-primary" />
    },
    { 
      title: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)', 
      categoryKey: 'schemeCategory_insurance', 
      beneficiaryKey: 'schemeBeneficiary_allCitizens', 
      stateKey: 'location_national',
      description: 'Accident Insurance Scheme with a cover of ₹2 lakh for accidental death and full disability and ₹1 lakh for partial disability.',
      benefits: 'Insurance cover at a premium of just ₹20 per year.',
      deadline: 'Ongoing (enrollment period usually May)',
      documents: 'Bank account with auto-debit facility.',
      applicationUrl: 'https://www.jansuraksha.gov.in/',
      image: 'https://placehold.co/300x200.png',
      hint: 'insurance document',
      icon: <ShieldCheck className="size-8 text-primary" />
    },
];

const SchemeIcon = ({ categoryKey, className }: { categoryKey: string; className: string }) => {
    switch (categoryKey) {
        case 'schemeCategory_banking': return <Landmark className={className} />;
        case 'schemeCategory_business': return <Briefcase className={className} />;
        case 'schemeCategory_pension': return <IndianRupee className={className} />;
        case 'schemeCategory_insurance': return <ShieldCheck className={className} />;
        case 'schemeCategory_scholarship': return <Award className={className} />;
        case 'schemeCategory_grant': return <BookOpen className={className} />;
        case 'schemeCategory_subsidy': return <Hand className={className} />;
        case 'schemeCategory_savings': return <PiggyBank className={className} />;
        default: return <Sparkles className={className} />;
    }
};


export default function SchemesPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [beneficiary, setBeneficiary] = useState('all');
  const [location, setLocation] = useState('all');

  const filteredSchemes = allSchemes.filter(scheme => {
    const categoryText = t[scheme.categoryKey as keyof typeof t] as string;
    const beneficiaryText = t[scheme.beneficiaryKey as keyof typeof t] as string;
    const locationText = t[scheme.stateKey as keyof typeof t] as string;

    const matchesSearch = scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) || scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || scheme.categoryKey.toLowerCase().replace('schemecategory_', '') === category;
    const matchesBeneficiary = beneficiary === 'all' || scheme.beneficiaryKey.toLowerCase().replace('schemebeneficiary_', '').replace('scstwomen', 'sc/st/women') === beneficiary;
    
    const isNationalScheme = scheme.stateKey === 'location_national';
    const isProviderScheme = scheme.stateKey.startsWith('provider_');
    const selectedLocationIsProvider = location.startsWith('provider_');
    const selectedLocationIsState = !selectedLocationIsProvider && location !== 'all' && location !== 'national';

    let matchesLocation = false;
    if (location === 'all') {
        matchesLocation = true;
    } else if (location === 'national') {
        matchesLocation = isNationalScheme;
    } else if (selectedLocationIsProvider) {
        matchesLocation = isProviderScheme && scheme.stateKey === location;
    } else if (selectedLocationIsState) {
        matchesLocation = scheme.stateKey === `location_${location}`;
    }


    return matchesSearch && matchesCategory && matchesBeneficiary && matchesLocation;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">{t.schemes_title}</h1>
        <p className="text-muted-foreground">{t.schemes_description}</p>
      </div>

      <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder={t.schemes_searchPlaceholder} className="pl-8 sm:w-full" onChange={(e) => setSearchTerm(e.target.value)} />
      </div>
      
      <div className="flex flex-wrap gap-3">
          <Select onValueChange={setCategory} defaultValue="all">
            <SelectTrigger className="w-auto">
              <SelectValue placeholder={t.schemes_category} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.schemes_allCategories}</SelectItem>
              <SelectItem value="banking">{t.schemeCategory_banking}</SelectItem>
              <SelectItem value="business">{t.schemeCategory_business}</SelectItem>
              <SelectItem value="pension">{t.schemeCategory_pension}</SelectItem>
              <SelectItem value="insurance">{t.schemeCategory_insurance}</SelectItem>
              <SelectItem value="scholarship">{t.schemeCategory_scholarship}</SelectItem>
              <SelectItem value="grant">{t.schemeCategory_grant}</SelectItem>
              <SelectItem value="subsidy">{t.schemeCategory_subsidy}</SelectItem>
              <SelectItem value="savings">{t.schemeCategory_savings}</SelectItem>
            </SelectContent>
          </Select>
          <Select onValueChange={setBeneficiary} defaultValue="all">
            <SelectTrigger className="w-auto">
              <SelectValue placeholder={t.schemes_beneficiaryGroup} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.schemes_allBeneficiaries}</SelectItem>
              <SelectItem value="allcitizens">{t.schemeBeneficiary_allCitizens}</SelectItem>
              <SelectItem value="women">{t.schemeBeneficiary_women}</SelectItem>
              <SelectItem value="sc/st/women">{t.schemeBeneficiary_scStWomen}</SelectItem>
              <SelectItem value="entrepreneurs">{t.schemeBeneficiary_entrepreneurs}</SelectItem>
              <SelectItem value="students">{t.schemeBeneficiary_students}</SelectItem>
              <SelectItem value="farmers">{t.schemeBeneficiary_farmers}</SelectItem>
              <SelectItem value="girlchild">{t.schemeBeneficiary_girlChild}</SelectItem>
              <SelectItem value="seniors">{t.schemeBeneficiary_seniors}</SelectItem>
            </SelectContent>
          </Select>
           <Select onValueChange={setLocation} defaultValue="all">
            <SelectTrigger className="w-auto">
              <SelectValue placeholder={t.schemes_location} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.schemes_allLocations}</SelectItem>
              <SelectItem value="national">{t.location_national}</SelectItem>
              <SelectItem value="bihar">{t.location_bihar}</SelectItem>
              <SelectItem value="provider_sbi">{t.provider_sbi}</SelectItem>
              <SelectItem value="provider_hdfc">{t.provider_hdfc}</SelectItem>
            </SelectContent>
          </Select>
      </div>
      
      <div className="grid gap-6 md:grid-cols-1">
        {filteredSchemes.length > 0 ? filteredSchemes.map((scheme, index) => (
          <Card key={index} className="flex flex-col md:flex-row items-stretch">
            <div className="p-6 flex items-center justify-center">
                <SchemeIcon categoryKey={scheme.categoryKey} className="size-8 text-primary" />
            </div>
            <CardContent className="p-6 flex-grow flex flex-col justify-between gap-4">
                <div>
                    <CardTitle className="text-lg">{scheme.title}</CardTitle>
                    <div className="flex gap-2 pt-2 flex-wrap">
                        <Badge variant="secondary">{t[scheme.categoryKey as keyof typeof t]}</Badge>
                        <Badge variant="outline">{t[scheme.beneficiaryKey as keyof typeof t]}</Badge>
                        <Badge variant="outline">{t[scheme.stateKey as keyof typeof t]}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">{scheme.description}</p>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="font-semibold text-card-foreground">{t.schemes_benefits}</p>
                            <p className="text-muted-foreground">{scheme.benefits}</p>
                        </div>
                         <div>
                            <p className="font-semibold text-card-foreground">{t.schemes_deadline}</p>
                            <p className="text-muted-foreground">{scheme.deadline}</p>
                        </div>
                         <div>
                            <p className="font-semibold text-card-foreground">{t.schemes_documents}</p>
                            <p className="text-muted-foreground">{scheme.documents}</p>
                        </div>
                    </div>
                </div>
                <CardFooter className="p-0">
                    <Button asChild>
                        <a href={scheme.applicationUrl} target="_blank" rel="noopener noreferrer">{t.schemes_viewDetails}</a>
                    </Button>
                </CardFooter>
            </CardContent>
          </Card>
        )) : (
            <Card>
                <CardContent className="p-6 text-center">
                    <p>{t.schemes_noSchemesFound}</p>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
