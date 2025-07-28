
'use server';

/**
 * @fileOverview A flow for fetching a user's credit score from a simulated third-party API.
 * 
 * - getCreditScore - A function that fetches the user's credit score.
 * - GetCreditScoreInput - The input type for the getCreditScore function.
 * - GetCreditScoreOutput - The return type for the getCreditScore function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetCreditScoreInputSchema = z.object({
  userId: z.string().describe("The user's unique identifier."),
});
export type GetCreditScoreInput = z.infer<typeof GetCreditScoreInputSchema>;

const GetCreditScoreOutputSchema = z.object({
  score: z.number().describe('The user\'s credit score.'),
  provider: z.string().describe('The credit score provider (e.g., CIBIL, Experian).'),
  lastUpdated: z.string().describe('The date the score was last updated.'),
});
export type GetCreditScoreOutput = z.infer<typeof GetCreditScoreOutputSchema>;


const getCreditScoreFromApi = ai.defineTool(
  {
    name: 'getCreditScoreFromApi',
    description: "Fetches the user's credit score from a third-party API.",
    inputSchema: z.object({
        userId: z.string().describe("The user's unique identifier."),
    }),
    outputSchema: GetCreditScoreOutputSchema,
  },
  async ({ userId }) => {
    // In a real application, this is where you would make a call to an external API service.
    // For example, using fetch:
    //
    // const response = await fetch(`https://api.experian.com/v1/credit-scores`, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.EXPERIAN_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ userId }),
    // });
    // const data = await response.json();
    //
    // For this example, we are returning mock data.
    
    console.log(`Fetching credit score for user: ${userId}`);
    return {
      score: 760, // Mock score
      provider: 'CIBIL',
      lastUpdated: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };
  }
);


const getCreditScoreFlow = ai.defineFlow(
    {
        name: 'getCreditScoreFlow',
        inputSchema: GetCreditScoreInputSchema,
        outputSchema: GetCreditScoreOutputSchema,
    },
    async (input) => {
        // Directly call the tool's function to prevent loops
        return await getCreditScoreFromApi(input);
    }
);


export async function getCreditScore(input: GetCreditScoreInput): Promise<GetCreditScoreOutput> {
  return getCreditScoreFlow(input);
}
