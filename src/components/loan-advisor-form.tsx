'use client';

import { useState, useContext, memo } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getLoanRecommendationsAction } from '@/lib/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Bot, Loader2 } from 'lucide-react';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';

const formSchema = z.object({
  annualIncome: z.coerce.number().min(1, 'Please enter your annual income.'),
  desiredLoanAmount: z.coerce.number().min(1, 'Please enter a desired loan amount.'),
});

type FormValues = z.infer<typeof formSchema>;

interface RecommendedLoan {
  providerKey: string;
  titleKey: string;
  justification: string;
  predictedInterestRate: string;
}

interface LoanAdvisorFormProps {
    creditScore: number;
}

export const LoanAdvisorForm = memo(function LoanAdvisorForm({ creditScore }: LoanAdvisorFormProps) {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const [recommendations, setRecommendations] = useState<RecommendedLoan[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      annualIncome: 1000000,
      desiredLoanAmount: 500000,
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);

    const result = await getLoanRecommendationsAction({
        ...values,
        creditScore,
    });
    
    if (result.success && result.data) {
      setRecommendations(result.data.recommendations);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start gap-3">
            <Sparkles className="h-6 w-6 text-primary mt-1" />
            <div>
                <CardTitle>{t.loanAdvisor_title}</CardTitle>
                <CardDescription>{t.loanAdvisor_description}</CardDescription>
            </div>
        </div>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex-grow flex flex-col">
          <CardContent className="flex-grow space-y-4">
            <div className='grid md:grid-cols-2 gap-4'>
                <FormField
                control={form.control}
                name="annualIncome"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>{t.loanAdvisor_annualIncome}</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="e.g. 1000000" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="desiredLoanAmount"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>{t.loanAdvisor_desiredAmount}</FormLabel>
                    <FormControl>
                        <Input type="number" placeholder="e.g. 500000" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            
             {recommendations && (
                <div className='mt-4 space-y-4'>
                    <h3 className='text-lg font-semibold flex items-center gap-2'><Bot className='size-5'/> {t.loanAdvisor_recommendations}</h3>
                     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {recommendations.map((rec, index) => (
                            <Card key={index}>
                                <CardHeader>
                                    <CardTitle className='text-base'>{t[rec.titleKey as keyof typeof t]} by {t[rec.providerKey as keyof typeof t]}</CardTitle>
                                    <CardDescription>{t.loanAdvisor_predictedRate}: <strong>{rec.predictedInterestRate}</strong></CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className='text-sm text-muted-foreground'>{rec.justification}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
            {error && (
              <div className="mt-4">
                <Alert variant="destructive">
                  <AlertTitle>{t.creditScoreForm_error}</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-4 pt-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t.loanAdvisor_gettingRecommendations}
                </>
              ) : (
                t.loanAdvisor_getRecommendations
              )}
            </Button>
            <p className="text-xs text-muted-foreground text-center px-4">
              {t.creditScoreForm_disclaimer}
            </p>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
});
