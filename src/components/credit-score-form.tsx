
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getCreditScoreImprovementTipsAction } from '@/lib/actions';

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, ListChecks, Loader2 } from 'lucide-react';

const formSchema = z.object({
  creditHistory: z.string().min(50, 'Please provide a more detailed credit history for better tips.'),
});

type FormValues = z.infer<typeof formSchema>;

export function CreditScoreForm() {
  const [tips, setTips] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      creditHistory: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setTips(null);

    const result = await getCreditScoreImprovementTipsAction(values);
    
    if (result.success && result.data) {
      setTips(result.data.tips);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start gap-2">
            <Lightbulb className="h-6 w-6 text-primary mt-1" />
            <div>
                <CardTitle>Get Improvement Tips</CardTitle>
                <CardDescription>Receive AI-powered tips to boost your score.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex-grow flex flex-col">
          <CardContent className="flex-grow">
            <FormField
              control={form.control}
              name="creditHistory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Credit History Summary</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your credit situation, e.g., 'I have 2 credit cards with high balances, a car loan, and I missed a payment 3 months ago...'"
                      className="resize-none h-32"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             {tips && (
                <div className='mt-4'>
                    <Alert>
                        <ListChecks className="h-4 w-4" />
                        <AlertTitle>Your Personalized Tips</AlertTitle>
                        <AlertDescription>
                            <ul className="mt-2 list-disc pl-5 space-y-1">
                                {tips.map((tip, index) => (
                                    <li key={index}>{tip}</li>
                                ))}
                            </ul>
                        </AlertDescription>
                    </Alert>
                </div>
            )}
            {error && (
              <div className="mt-4">
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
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
                  Generating...
                </>
              ) : (
                'Get Tips'
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
