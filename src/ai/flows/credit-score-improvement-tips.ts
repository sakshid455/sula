'use server';

/**
 * @fileOverview Provides personalized tips on how to improve credit score based on credit history.
 *
 * - getCreditScoreImprovementTips - A function that provides personalized credit score improvement tips.
 * - CreditScoreImprovementTipsInput - The input type for the getCreditScoreImprovementTips function.
 * - CreditScoreImprovementTipsOutput - The return type for the getCreditScoreImprovementTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreditScoreImprovementTipsInputSchema = z.object({
  creditHistory: z
    .string()
    .describe('Detailed credit history of the user, including payment history, outstanding debts, and credit utilization.'),
});
export type CreditScoreImprovementTipsInput = z.infer<typeof CreditScoreImprovementTipsInputSchema>;

const CreditScoreImprovementTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('A list of personalized tips to improve the credit score.'),
});
export type CreditScoreImprovementTipsOutput = z.infer<typeof CreditScoreImprovementTipsOutputSchema>;

export async function getCreditScoreImprovementTips(
  input: CreditScoreImprovementTipsInput
): Promise<CreditScoreImprovementTipsOutput> {
  return creditScoreImprovementTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'creditScoreImprovementTipsPrompt',
  input: {schema: CreditScoreImprovementTipsInputSchema},
  output: {schema: CreditScoreImprovementTipsOutputSchema},
  prompt: `You are a financial advisor specializing in credit score improvement.

  Based on the user's credit history, provide a list of actionable tips to improve their credit score.

  Credit History: {{{creditHistory}}}

  Format the output as a numbered list of tips.`, // Enforce numbered list format
});

const creditScoreImprovementTipsFlow = ai.defineFlow(
  {
    name: 'creditScoreImprovementTipsFlow',
    inputSchema: CreditScoreImprovementTipsInputSchema,
    outputSchema: CreditScoreImprovementTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
