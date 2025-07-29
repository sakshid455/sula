'use server';

/**
 * @fileOverview An AI-powered loan advisor that provides personalized loan recommendations.
 * 
 * - getLoanRecommendations - A function that gets personalized loan recommendations.
 * - LoanAdvisorInput - The input type for the getLoanRecommendations function.
 * - LoanAdvisorOutput - The return type for the getLoanRecommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { getLoanOptionsFromDb, type LoanOption } from '@/services/loan.service';

export const LoanAdvisorInputSchema = z.object({
  creditScore: z.number().describe("The user's current credit score."),
  annualIncome: z.number().describe("The user's annual income in Indian Rupees (₹)."),
  desiredLoanAmount: z.number().describe("The loan amount the user desires in Indian Rupees (₹)."),
});
export type LoanAdvisorInput = z.infer<typeof LoanAdvisorInputSchema>;

const RecommendedLoanSchema = z.object({
  providerKey: z.string().describe("The provider key for the recommended loan."),
  titleKey: z.string().describe("The title key for the recommended loan."),
  justification: z.string().describe("A brief justification for why this loan is being recommended."),
  predictedInterestRate: z.string().describe("A predicted, personalized interest rate for the user."),
});

export const LoanAdvisorOutputSchema = z.object({
  recommendations: z.array(RecommendedLoanSchema).describe("A list of up to 3 personalized loan recommendations."),
});
export type LoanAdvisorOutput = z.infer<typeof LoanAdvisorOutputSchema>;

const loanAdvisorFlow = ai.defineFlow(
    {
        name: 'loanAdvisorFlow',
        inputSchema: LoanAdvisorInputSchema,
        outputSchema: LoanAdvisorOutputSchema,
    },
    async (input) => {
        const allLoans = await getLoanOptionsFromDb();
        const { output } = await loanAdvisorPrompt({
            ...input,
            allLoans: JSON.stringify(allLoans, null, 2)
        });
        return output!;
    }
);

const loanAdvisorPrompt = ai.definePrompt({
    name: 'loanAdvisorPrompt',
    input: { schema: LoanAdvisorInputSchema.extend({ allLoans: z.string() }) },
    output: { schema: LoanAdvisorOutputSchema },
    prompt: `You are an expert financial advisor in India. Your task is to provide personalized loan recommendations to a user based on their financial profile.

    User's Financial Profile:
    - Credit Score: {{{creditScore}}}
    - Annual Income: ₹{{{annualIncome}}}
    - Desired Loan Amount: ₹{{{desiredLoanAmount}}}

    Available Loan Options (JSON format):
    {{{allLoans}}}

    Based on the user's profile and the available loan options, analyze their eligibility and predict a personalized interest rate. Select up to 3 of the most suitable loan options. For each recommendation, provide a brief justification explaining why it's a good fit for the user, considering their credit score and income. Also provide a predicted interest rate based on their profile. A higher credit score and income should generally result in a lower predicted interest rate.
    `,
});

export async function getLoanRecommendations(input: LoanAdvisorInput): Promise<LoanAdvisorOutput> {
  return loanAdvisorFlow(input);
}
