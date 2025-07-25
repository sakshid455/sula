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
    // In a real application, this would be a call to an external API service.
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
        tools: [getCreditScoreFromApi],
    },
    async (input) => {
        const { output } = await ai.generate({
            prompt: `Fetch the credit score for user ${input.userId}.`,
            tools: [getCreditScoreFromApi],
            toolChoice: "required",
        });

        if (!output) {
            throw new Error('Could not fetch credit score.');
        }

        const toolResponse = output.toolResponses?.[0];
        if (toolResponse?.name !== 'getCreditScoreFromApi' || !toolResponse.output) {
            throw new Error('Credit score tool did not return a valid response.');
        }

        return toolResponse.output as GetCreditScoreOutput;
    }
);


export async function getCreditScore(input: GetCreditScoreInput): Promise<GetCreditScoreOutput> {
  return getCreditScoreFlow(input);
}
