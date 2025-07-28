
'use server';

/**
 * @fileOverview A flow for fetching loan options from various providers.
 * 
 * - getLoanOptions - A function that fetches available loan options.
 * - GetLoanOptionsInput - The input type for the getLoanOptions function.
 * - GetLoanOptionsOutput - The return type for the getLoanOptions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { getLoanOptionsFromDb } from '@/services/loan.service';

const GetLoanOptionsInputSchema = z.object({
  // In the future, we can add filters like loanType, amount, etc.
});
export type GetLoanOptionsInput = z.infer<typeof GetLoanOptionsInputSchema>;

const LoanOptionSchema = z.object({
    titleKey: z.string(),
    providerKey: z.string(),
    interestRate: z.string(),
    maxAmount: z.string(),
    tenure: z.string(),
    eligibility: z.string(),
    documents: z.string(),
    applicationUrl: z.string(),
    image: z.string(),
    hint: z.string(),
    locationKey: z.string(),
});

const GetLoanOptionsOutputSchema = z.object({
  loans: z.array(LoanOptionSchema).describe('A list of available loan options.'),
});
export type GetLoanOptionsOutput = z.infer<typeof GetLoanOptionsOutputSchema>;


const getLoanOptionsFromApi = ai.defineTool(
  {
    name: 'getLoanOptionsFromApi',
    description: "Fetches available loan options from various providers.",
    inputSchema: GetLoanOptionsInputSchema,
    outputSchema: GetLoanOptionsOutputSchema,
  },
  async (input) => {
    // In a real application, this would make parallel calls to different bank APIs or a database.
    // We are now calling a separate service to simulate this.
    console.log(`Fetching loan options with input: ${JSON.stringify(input)}`);
    const loans = await getLoanOptionsFromDb();
    return { loans };
  }
);


const getLoanOptionsFlow = ai.defineFlow(
    {
        name: 'getLoanOptionsFlow',
        inputSchema: GetLoanOptionsInputSchema,
        outputSchema: GetLoanOptionsOutputSchema,
        tools: [getLoanOptionsFromApi],
    },
    async (input) => {
        // In a more complex scenario, you might have an LLM decide which tools to call.
        // For this direct data fetching case, we call our tool explicitly.
        return await getLoanOptionsFromApi(input);
    }
);


export async function getLoanOptions(input: GetLoanOptionsInput): Promise<GetLoanOptionsOutput> {
  return getLoanOptionsFlow(input);
}
