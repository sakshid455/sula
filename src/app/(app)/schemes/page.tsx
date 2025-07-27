
'use client';

import { useState, useContext, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Landmark, Briefcase, IndianRupee, ShieldCheck, Award, Hand, BookOpen, PiggyBank, Sparkles, Coins } from 'lucide-react';
import Image from 'next/image';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { getSchemesAction } from '@/lib/actions';
import { Skeleton } from '@/components/ui/skeleton';

interface Scheme {
    title: string;
    categoryKey: string;
    beneficiaryKey: string;
    stateKey: string;
    description: string;
    benefits: string;
    deadline: string;
    documents: string;
    applicationUrl: string;
    image: string;
    hint: string;
}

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
        case 'schemeCategory_investment': return <Coins className={className} />;
        default: return <Sparkles className={className} />;
    }
};


export default function SchemesPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const [allSchemes, setAllSchemes] = useState<Scheme[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [beneficiary, setBeneficiary] = useState('all');
  const [location, setLocation] = useState('all');

  useEffect(() => {
    async function fetchSchemes() {
        setIsLoading(true);
        setError(null);
        const result = await getSchemesAction({});
        if (result.success && result.data) {
            setAllSchemes(result.data.schemes);
        } else {
            setError(result.error || 'Failed to fetch schemes.');
        }
        setIsLoading(false);
    }
    fetchSchemes();
  }, []);

  const filteredSchemes = useMemo(() => {
    return allSchemes.filter(scheme => {
        const matchesSearch = scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) || scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = category === 'all' || scheme.categoryKey.toLowerCase().replace('schemecategory_', '') === category;
        
        let matchesBeneficiary = beneficiary === 'all';
        if (!matchesBeneficiary) {
            const schemeBeneficiary = scheme.beneficiaryKey.toLowerCase().replace('schemebeneficiary_', '');
            const selectedBeneficiary = beneficiary.toLowerCase().replace(/\s/g, '');
            
            if (selectedBeneficiary === 'women') {
                matchesBeneficiary = schemeBeneficiary.includes('women') || schemeBeneficiary.includes('girl');
            } else {
                matchesBeneficiary = schemeBeneficiary.replace('scstwomen', 'sc/st/women') === selectedBeneficiary;
            }
        }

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
  }, [allSchemes, searchTerm, category, beneficiary, location]);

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
              <SelectItem value="investment">{t.schemeCategory_investment}</SelectItem>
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
              <SelectItem value="unorganizedsector">{t.schemeBeneficiary_unorganizedSector}</SelectItem>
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
              <SelectItem value="odisha">{t.location_odisha}</SelectItem>
              <SelectItem value="provider_sbi">{t.provider_sbi}</SelectItem>
              <SelectItem value="provider_hdfc">{t.provider_hdfc}</SelectItem>
            </SelectContent>
          </Select>
      </div>
      
      <div className="grid gap-6 md:grid-cols-1">
        {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
                <Card key={index} className="flex flex-col md:flex-row items-stretch">
                    <div className="md:w-1/3 p-6 pr-0">
                         <Skeleton className="w-full h-full object-cover rounded-md min-h-[200px]" />
                    </div>
                    <CardContent className="p-6 flex-grow flex flex-col justify-between gap-4">
                        <div>
                            <Skeleton className="h-6 w-3/4 mb-4" />
                            <div className="flex gap-2 pt-2 flex-wrap">
                                <Skeleton className="h-5 w-20 rounded-full" />
                                <Skeleton className="h-5 w-24 rounded-full" />
                            </div>
                            <Skeleton className="h-4 w-full mt-4" />
                            <Skeleton className="h-4 w-5/6 mt-2" />
                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Skeleton className="h-12 w-full" />
                                <Skeleton className="h-12 w-full" />
                            </div>
                        </div>
                        <CardFooter className="p-0">
                            <Skeleton className="h-10 w-28" />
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
        ) : filteredSchemes.length > 0 ? filteredSchemes.map((scheme, index) => (
          <Card key={index} className="flex flex-col md:flex-row items-stretch overflow-hidden">
             <div className="md:w-[300px] relative min-h-[300px] flex-shrink-0">
                <Image src={scheme.image} alt={scheme.title} layout="fill" objectFit="cover" data-ai-hint={scheme.hint} />
             </div>
             <div className="p-6 flex-grow flex flex-col justify-between gap-4">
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
            </div>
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
