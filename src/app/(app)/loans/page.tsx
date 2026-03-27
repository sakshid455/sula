'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, Building2, Percent, Clock, CheckCircle2, ExternalLink, Filter, Search, History } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getLoanOptionsAction, getCreditDecisionAction } from '@/lib/actions';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { format, isValid } from 'date-fns';
import { FileQuestion, Loader2, XCircle } from 'lucide-react';
import { TextToSpeechButton } from '@/components/ui/text-to-speech-button';
import { translations } from '@/lib/translations';
import { useContext } from 'react';
import { LanguageContext } from '@/context/language-context';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';  // Add this import
// Firestore imports
import { addLoanApplication, getUserLoanApplications, updateLoanApplication } from '@/lib/firestore';

interface LoanOption {
    titleKey: string;
    providerKey: string;
    interestRate: string;
    maxAmount: string;
    tenure: string;
    eligibility: string;
    documents: string;
    applicationUrl: string;
    image: string;
    hint: string;
    locationKey: string;
}

interface LoanApplication {
    id: string;
    loanType: string;
    provider: string;
    status: 'eligible' | 'ineligible' | 'pending' | 'applied';
    amount?: number;
    interestRate: string;
    applicationData: any;
    createdAt: any;
    updatedAt: any;
}

const applicationFormSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().regex(/^\d{10}$/, { message: "Please enter a valid 10-digit phone number." }),
  dob: z.date({ required_error: "A date of birth is required.", invalid_type_error: "Please enter a valid date." }),
  employmentType: z.enum(['salaried', 'self_employed'], {required_error: "Please select an employment type."}),
  monthlyIncome: z.coerce.number().min(1, { message: "Please enter your monthly income." }),
});

type ApplicationFormValues = z.infer<typeof applicationFormSchema>;
type DialogView = 'details' | 'form' | 'loading' | 'eligible' | 'ineligible' | 'needs_review' | 'applications';

const bankLogos: { [key: string]: string } = {
    provider_sbi: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/SBI-logo.svg',
    provider_hdfc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSquouX3qJzp6uZwleCOtTBppHfDKlN6vDHg&s',
    provider_icici: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp8mXBusladp4eop5YLbiGOpipboZcpsGylw&s',
    provider_pnb: 'https://www.india.com/wp-content/uploads/2018/02/pnb-logo.jpg',
    provider_axis: 'https://images.seeklogo.com/logo-png/1/1/axis-bank-logo-png_seeklogo-14775.png',
    provider_bob: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBiBkDnKwaGRjh6dTFoCnMY_jwXWjqRAthtg&s',
    provider_canara: 'https://i.pinimg.com/736x/0e/17/ea/0e17eaf90cfd6de3c7aa52437a2b7ee4.jpg',
    provider_kotak: 'https://zerocreativity0.wordpress.com/wp-content/uploads/2016/05/kotak-logo.jpg?w=736',
    provider_bandhan: 'https://seeklogo.com/images/B/bandhan-bank-logo-9819D682B2-seeklogo.com.png',
    provider_bajaj: 'https://i.pinimg.com/736x/a7/16/03/a716035b5477863555b43e8071191184.jpg',
    provider_indusind: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/IndusInd_Bank_logo.svg',
    provider_yes: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Yes_Bank_logo.svg',
    provider_union: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Union_Bank_of_India_logo.svg',
    provider_boi: 'https://upload.wikimedia.org/wikipedia/commons/8/80/Bank_of_India_logo.svg',
    provider_cbi: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Central_Bank_of_India_logo.svg',
    provider_iob: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Indian_Overseas_Bank_logo.svg',
    provider_uco: 'https://upload.wikimedia.org/wikipedia/commons/8/84/UCO_Bank_logo.svg',
    provider_bom: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Bank_of_Maharashtra_logo.svg'
};

const BankLogo = ({ bankKey, bankName }: { bankKey: string; bankName: string }) => {
    const logoUrl = bankLogos[bankKey] || 'https://placehold.co/60x60.png';
    const hint = `${bankKey.replace('provider_', '')} logo`;
    const isSbi = bankKey === 'provider_sbi';
    const size = isSbi ? 40 : 60;
    return (
        <img
            src={logoUrl}
            alt={`${bankName} Logo`}
            width={size}
            height={size}
            className="rounded-full object-contain bg-white p-1"
            data-ai-hint={hint}
        />
    )
};

const DobInput = ({ day, setDay, month, setMonth, year, setYear }: { 
    day: string, setDay: (d: string) => void, 
    month: string, setMonth: (m: string) => void, 
    year: string, setYear: (y: string) => void 
}) => {
    return (
        <div className="flex gap-2 items-center">
            <Select value={day} onValueChange={setDay}>
                <SelectTrigger id="day" aria-label="Day">
                    <SelectValue placeholder="Day" />
                </SelectTrigger>
                <SelectContent>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map(d => <SelectItem key={d} value={String(d)}>{d}</SelectItem>)}
                </SelectContent>
            </Select>
            <Select value={month} onValueChange={setMonth}>
                <SelectTrigger id="month" aria-label="Month">
                    <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map(m => <SelectItem key={m} value={String(m)}>{format(new Date(2000, m - 1, 1), 'MMMM')}</SelectItem>)}
                </SelectContent>
            </Select>
            <Input
                id="year"
                type="number"
                placeholder="Year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                maxLength={4}
            />
        </div>
    );
};


export default function LoansPage() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const { toast } = useToast();
  
  // 🔥 ADD THIS LINE 🔥
  const { user } = useAuth(); 

  const [allLoanOptions, setAllLoanOptions] = useState<LoanOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Firestore state
  const [myApplications, setMyApplications] = useState<LoanApplication[]>([]);
  const [loadingApplications, setLoadingApplications] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLoanType, setFilterLoanType] = useState<string>('all');
  const [providerType, setProviderType] = useState<'public' | 'private' | 'all'>('all');
  const [sortBy, setSortBy] = useState<string>('interest-rate');
  
  const [selectedLoan, setSelectedLoan] = useState<LoanOption | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogView, setDialogView] = useState<DialogView>('details');
  const [aiMessage, setAiMessage] = useState('');
  
  const form = useForm<ApplicationFormValues>({
      resolver: zodResolver(applicationFormSchema),
      defaultValues: {
          fullName: "",
          email: "",
          phone: "",
          monthlyIncome: '' as unknown as number,
          dob: undefined,
      },
  });

  const dobValue = form.watch('dob');
  const [day, setDay] = useState(() => dobValue ? String(dobValue.getDate()) : '');
  const [month, setMonth] = useState(() => dobValue ? String(dobValue.getMonth() + 1) : '');
  const [year, setYear] = useState(() => dobValue ? String(dobValue.getFullYear()) : '');

  useEffect(() => {
    const d = parseInt(day, 10);
    const m = parseInt(month, 10) - 1;
    const y = parseInt(year, 10);
    
    if (!isNaN(d) && !isNaN(m) && !isNaN(y) && String(year).length === 4) {
        const date = new Date(y, m, d);
          if (isValid(date) && date.getFullYear() === y && date.getMonth() === m && date.getDate() === d) {
            form.setValue('dob', date, { shouldValidate: true });
        } else {
            form.setValue('dob', undefined as any, { shouldValidate: true });
        }
    } else if (day || month || year) {
          form.setValue('dob', undefined as any, { shouldValidate: true });
    }
  }, [day, month, year, form]);

  // Load loan options
  useEffect(() => {
    async function fetchLoanOptions() {
        try {
            setLoading(true);
            setError(null);
            
            const result = await getLoanOptionsAction({ providerType: providerType });
            
            if (result && result.success && result.data) {
                setAllLoanOptions(result.data.loans || []);
            } else {
                const errorMessage = result?.error || 'Failed to fetch loan options.';
                setError(errorMessage);
                setAllLoanOptions([]);
            }
        } catch (error) {
            console.error('Error fetching loan options:', error);
            setError('An unexpected error occurred while fetching loan options.');
            setAllLoanOptions([]);
        } finally {
            setLoading(false);
        }
    }
    
    fetchLoanOptions();
  }, [providerType]);

  // Load user's loan applications from Firestore
  useEffect(() => {
    loadMyApplications();
  }, []);

  async function loadMyApplications() {
    try {
      setLoadingApplications(true);
      // 🔥 CHANGE THIS 🔥
      const userId = user?.uid || 'guest';  // Use real user ID
      const result = await getUserLoanApplications(userId);
      
      if (result.success && result.applications) {
        setMyApplications(result.applications);
      }
    } catch (error) {
      console.error('Error loading applications:', error);
    } finally {
      setLoadingApplications(false);
    }
  }

  const filteredAndSortedLoans = React.useMemo(() => {
    let filtered = allLoanOptions.filter(loan => {
        const title = t[loan.titleKey as keyof typeof t] as string || '';
        const provider = t[loan.providerKey as keyof typeof t] as string || '';
        return title.toLowerCase().includes(searchTerm.toLowerCase()) || 
               provider.toLowerCase().includes(searchTerm.toLowerCase());
    });
    
    if (filterLoanType !== 'all') {
      filtered = filtered.filter(loan => loan.titleKey === filterLoanType);
    }

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'interest-rate':
            const rateA = parseFloat(a.interestRate.split('%')[0]);
            const rateB = parseFloat(b.interestRate.split('%')[0]);
            return rateA - rateB;
        default:
          return 0;
      }
    });
  }, [allLoanOptions, filterLoanType, sortBy, searchTerm, t]);


  const handleApplicationSubmit = async (values: ApplicationFormValues) => {
    if (!selectedLoan) return;
    setDialogView('loading');
    
    // Simulate a brief loading delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Determine eligibility based on income
    let status: 'eligible' | 'ineligible' | 'pending' = 'pending';
    let message = '';
    
    if (values.monthlyIncome > 30000) {
        status = 'eligible';
        message = 'You are likely eligible!';
        setDialogView('eligible');
    } else {
        status = 'ineligible';
        message = 'Your income may not meet the minimum requirements.';
        setDialogView('ineligible');
    }
    
    setAiMessage(message);

    // Save application to Firestore
    try {
      // 🔥 CHANGE THIS 🔥
      const userId = user?.uid || 'guest';  // Use real user ID
      
      const applicationData = {
        loanType: selectedLoan.titleKey,
        provider: selectedLoan.providerKey,
        status: status,
        interestRate: selectedLoan.interestRate,
        maxAmount: selectedLoan.maxAmount,
        tenure: selectedLoan.tenure,
        applicationData: values,
      };
  
      const result = await addLoanApplication(userId, applicationData);
      
      if (result.success) {
        // Reload applications
        await loadMyApplications();
        
        toast({
          title: 'Application Saved',
          description: 'Your loan application has been saved successfully.',
        });
      }
    } catch (error) {
      console.error('Error saving application:', error);
      toast({
        title: 'Error',
        description: 'Failed to save your application. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleApplyNow = (loan: LoanOption) => {
    setSelectedLoan(loan);
    setIsDialogOpen(true);
    form.reset();
    setDay('');
    setMonth('');
    setYear('');
    setDialogView('form');
    setAiMessage('');
  };

  const handleDetailsClick = (loan: LoanOption) => {
    setSelectedLoan(loan);
    setIsDialogOpen(true);
    setDialogView('details');
  };

  const handleViewApplications = () => {
    setSelectedLoan(null);
    setIsDialogOpen(true);
    setDialogView('applications');
  };
  
  const handleProceedToBank = async () => {
    // Update application status to 'applied'
    if (selectedLoan) {
      try {
        // 🔥 CHANGE THIS 🔥
        const userId = user?.uid || 'guest';  // Use real user ID
        const app = myApplications.find(
          a => a.loanType === selectedLoan.titleKey && a.provider === selectedLoan.providerKey
        );
        
        if (app) {
          await updateLoanApplication(app.id, { status: 'applied' });
          await loadMyApplications();
        }
      } catch (error) {
        console.error('Error updating application:', error);
      }
    }
    // ... rest of code

    setIsDialogOpen(false);
    toast({
        title: 'Redirecting to Bank',
        description: "You will now be redirected to the bank's official website to complete your application.",
    });

    if (selectedLoan?.applicationUrl) {
        window.open(selectedLoan.applicationUrl, '_blank', 'noopener,noreferrer');
    }
  };
  
  const textToSpeakForLoan = useMemo(() => {
    if (!selectedLoan) return '';
    return `
        Details for ${t[selectedLoan.providerKey as keyof typeof t]}: ${t[selectedLoan.titleKey as keyof typeof t]}.
        Interest Rate: ${selectedLoan.interestRate}.
        Maximum Amount: ${selectedLoan.maxAmount}.
        Tenure: ${selectedLoan.tenure}.
        Eligibility: ${selectedLoan.eligibility}.
        Documents Required: ${selectedLoan.documents}.
    `;
  }, [selectedLoan, t]);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Bank Loan Offers</h1>
          <p className="text-muted-foreground">Loading loan offers from various banks...</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </CardContent>
              <CardFooter>
                <Skeleton className="h-10 w-full" />
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold mb-2">Bank Loan Offers</h1>
          <p className="text-muted-foreground">Compare and apply for personal loans from leading banks</p>
        </div>
        <Button 
          variant="outline" 
          onClick={handleViewApplications}
          className="flex items-center gap-2"
        >
          <History className="h-4 w-4" />
          My Applications
          {myApplications.length > 0 && (
            <Badge variant="secondary">{myApplications.length}</Badge>
          )}
        </Button>
      </div>

       <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-grow relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input id="search" placeholder="Search by bank or loan type..." className="pl-8" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <div className="flex items-end">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="loan-type" className="flex items-center"><Filter className="h-3 w-3 mr-1.5" />Loan Type:</Label>
            <Select value={filterLoanType} onValueChange={setFilterLoanType}>
              <SelectTrigger className="w-full sm:w-48" id="loan-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="loanType_personal">Personal Loan</SelectItem>
                <SelectItem value="loanType_home">Home Loan</SelectItem>
                <SelectItem value="loanType_vehicle">Vehicle Loan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-end">
          <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="provider-type" className="flex items-center"><Filter className="h-3 w-3 mr-1.5" />Provider Type:</Label>
              <Select value={providerType} onValueChange={(v) => setProviderType(v as any)}>
                  <SelectTrigger className="w-full sm:w-48" id="provider-type">
                  <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                  <SelectItem value="all">All Banks</SelectItem>
                  <SelectItem value="public">Public Sector</SelectItem>
                  <SelectItem value="private">Private Sector</SelectItem>
                  </SelectContent>
              </Select>
            </div>
        </div>
        <div className="flex items-end">
          <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="sort-by" className="flex items-center"><Filter className="h-3 w-3 mr-1.5" />Sort By:</Label>
              <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-48" id="sort-by">
                  <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                  <SelectItem value="interest-rate">Interest Rate</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="processing-time">Processing Time</SelectItem>
                  </SelectContent>
              </Select>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedLoans.map((loan) => (
          <Card key={loan.providerKey + loan.titleKey} className="relative hover:shadow-lg transition-shadow flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <BankLogo bankKey={loan.providerKey} bankName={t[loan.providerKey as keyof typeof t] as string} />
                  <div>
                    <CardTitle className="text-lg">{t[loan.providerKey as keyof typeof t]}</CardTitle>
                    <CardDescription>{t[loan.titleKey as keyof typeof t]}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4 flex-grow">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Percent className="h-3 w-3" />
                    Interest Rate
                  </div>
                  <div className="font-semibold">
                    {loan.interestRate}
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Building2 className="h-3 w-3" />
                    Loan Amount
                  </div>
                  <div className="font-semibold">
                    {loan.maxAmount}
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    Tenure
                  </div>
                  <div className="font-semibold">{loan.tenure}</div>
                </div>
                
                <div>
                  <div className="text-muted-foreground text-xs">Eligibility</div>
                  <div className="font-semibold text-xs truncate">{loan.eligibility}</div>
                </div>
              </div>
            </CardContent>
            
            <CardFooter className="flex gap-2">
                <Button 
                    onClick={() => handleDetailsClick(loan)}
                    variant="outline"
                    className="flex-1"
                >
                    {t.loans_details}
                </Button>
                <Button 
                    onClick={() => handleApplyNow(loan)}
                    className="flex-1"
                >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    {t.loans_applyNow}
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredAndSortedLoans.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No loan offers found matching your criteria.</p>
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
            {dialogView === 'applications' && (
              <>
                <DialogHeader>
                  <DialogTitle>My Loan Applications</DialogTitle>
                  <DialogDescription>View all your saved loan applications</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  {loadingApplications ? (
                    <div className="text-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto text-muted-foreground" />
                    </div>
                  ) : myApplications.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No applications yet</p>
                      <p className="text-sm mt-2">Apply for a loan to see it here</p>
                    </div>
                  ) : (
                    myApplications.map((app) => (
                      <Card key={app.id} className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold">{t[app.provider as keyof typeof t]}</h4>
                            <p className="text-sm text-muted-foreground">{t[app.loanType as keyof typeof t]}</p>
                          </div>
                          <Badge variant={
                            app.status === 'eligible' ? 'default' :
                            app.status === 'applied' ? 'secondary' :
                            app.status === 'ineligible' ? 'destructive' : 'outline'
                          }>
                            {app.status}
                          </Badge>
                        </div>
                        <div className="text-sm space-y-1">
                          <p>Interest Rate: {app.interestRate}</p>
                          <p className="text-xs text-muted-foreground">
                            Applied: {app.createdAt?.toDate?.()?.toLocaleDateString() || 'N/A'}
                          </p>
                        </div>
                      </Card>
                    ))
                  )}
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Close</Button>
                </DialogFooter>
              </>
            )}

            {selectedLoan && (
                <>
                    {dialogView === 'details' && (
                        <>
                            <DialogHeader>
                                <DialogTitle>{t[selectedLoan.providerKey as keyof typeof t]} - {t[selectedLoan.titleKey as keyof typeof t]}</DialogTitle>
                                <DialogDescription>{t.loans_detailsDesc}</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4 text-sm">
                                <div className="grid grid-cols-[120px_1fr] items-center gap-4"><Label className="text-right text-muted-foreground">{t.compareLoans_interestRate}</Label><span>{selectedLoan.interestRate}</span></div>
                                <div className="grid grid-cols-[120px_1fr] items-center gap-4"><Label className="text-right text-muted-foreground">{t.loans_maxTenure}</Label><span>{selectedLoan.tenure}</span></div>
                                <div className="grid grid-cols-[120px_1fr] items-center gap-4"><Label className="text-right text-muted-foreground">{t.compareLoans_maxAmount}</Label><span>{selectedLoan.maxAmount}</span></div>
                                <div className="grid grid-cols-[120px_1fr] items-start gap-4"><Label className="text-right text-muted-foreground">{t.compareLoans_eligibility}</Label><span className="break-words">{selectedLoan.eligibility}</span></div>
                                <div className="grid grid-cols-[120px_1fr] items-start gap-4"><Label className="text-right text-muted-foreground">{t.compareLoans_documents}</Label><span className="break-words">{selectedLoan.documents}</span></div>
                            </div>
                            <DialogFooter className='sm:justify-between gap-2 items-center'>
                                <TextToSpeechButton textToSpeak={textToSpeakForLoan} />
                                <div className='flex gap-2'>
                                    <Button type="button" variant="secondary" onClick={() => setIsDialogOpen(false)}>{t.close}</Button>
                                    <Button onClick={() => setDialogView('form')}>{t.loans_proceedToApply}</Button>
                                </div>
                            </DialogFooter>
                        </>
                    )}

                    {dialogView === 'form' && (
                       <>
                        <DialogHeader>
                            <DialogTitle>Apply for {t[selectedLoan.titleKey as keyof typeof t]}</DialogTitle>
                            <DialogDescription>This form is a simulation to check your eligibility. After submitting, you will be redirected to the bank's official website.</DialogDescription>
                        </DialogHeader>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleApplicationSubmit)} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField control={form.control} name="fullName" render={({ field }) => (<FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Enter your full name" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="Enter your email" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="phone" render={({ field }) => (<FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" placeholder="Enter your phone number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="dob" render={({ field }) => (<FormItem><FormLabel>Date of Birth</FormLabel><FormControl><DobInput day={day} setDay={setDay} month={month} setMonth={setMonth} year={year} setYear={setYear} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="employmentType" render={({ field }) => (<FormItem className="md:col-span-2"><FormLabel>Employment Type</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select employment type" /></SelectTrigger></FormControl><SelectContent><SelectItem value="salaried">Salaried</SelectItem><SelectItem value="self_employed">Self-Employed</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="monthlyIncome" render={({ field }) => (<FormItem className="md:col-span-2"><FormLabel>Monthly Income (₹)</FormLabel><FormControl><Input type="number" placeholder="Enter your monthly income" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                </div>
                                <DialogFooter>
                                    <Button type="button" variant="ghost" onClick={() => setDialogView('details')}>Back</Button>
                                    <Button type="submit">Check Eligibility</Button>
                                </DialogFooter>
                            </form>
                        </Form>
                       </>
                    )}

                    {dialogView === 'loading' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 min-h-[300px]">
                            <Loader2 className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg font-medium">Checking your eligibility...</p>
                        </div>
                    )}

                    {dialogView === 'eligible' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 min-h-[300px] text-center">
                            <CheckCircle2 className="h-16 w-16 text-green-500" />
                            <h3 className="text-2xl font-bold">Congratulations!</h3>
                            <p className="text-muted-foreground">{aiMessage || `You are likely eligible for the ${t[selectedLoan.titleKey as keyof typeof t]}.`}</p>
                            <DialogFooter className="w-full flex-row !justify-center pt-4"><Button onClick={handleProceedToBank}>Proceed to Bank</Button></DialogFooter>
                        </div>
                    )}
                    
                    {dialogView === 'ineligible' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 min-h-[300px] text-center">
                            <XCircle className="h-16 w-16 text-destructive" />
                            <h3 className="text-2xl font-bold">Eligibility Check</h3>
                             <p className="text-muted-foreground">{aiMessage || "Based on the information provided, you may not meet the eligibility criteria for this loan."}</p>
                            <DialogFooter className="w-full flex-row !justify-center pt-4 gap-4">
                                <Button variant="secondary" onClick={() => setIsDialogOpen(false)}>{t.close}</Button>
                                <Button onClick={handleProceedToBank}>Visit Bank's Website</Button>
                            </DialogFooter>
                        </div>
                    )}

                    {dialogView === 'needs_review' && (
                        <div className="flex flex-col items-center justify-center space-y-4 p-8 min-h-[300px] text-center">
                            <FileQuestion className="h-16 w-16 text-amber-500" />
                            <h3 className="text-2xl font-bold">Application Needs Review</h3>
                             <p className="text-muted-foreground">{aiMessage || "Your application requires further review. You can proceed to the bank's website to provide additional details."}</p>
                            <DialogFooter className="w-full flex-row !justify-center pt-4"><Button onClick={handleProceedToBank}>Proceed to Bank</Button></DialogFooter>
                        </div>
                    )}
                </>
            )}
        </DialogContent>
      </Dialog>
    </div>
  );
}