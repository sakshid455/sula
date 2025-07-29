'use server';

import { getCreditScoreImprovementTips, type CreditScoreImprovementTipsInput } from '@/ai/flows/credit-score-improvement-tips';
import { getAssistantResponse, type AssistantInput, type AssistantOutput } from '@/ai/flows/assistant-flow';
import { textToSpeech, type TextToSpeechInput, type TextToSpeechOutput } from '@/ai/flows/text-to-speech-flow';
import { getCreditScore, type GetCreditScoreInput, type GetCreditScoreOutput } from '@/ai/flows/get-credit-score-flow';
import { getLoanOptions, type GetLoanOptionsInput, type GetLoanOptionsOutput } from '@/ai/flows/get-loan-options-flow';
import { getSchemes, type GetSchemesInput, type GetSchemesOutput } from '@/ai/flows/get-schemes-flow';
import { getLoanRecommendations, type LoanAdvisorInput, type LoanAdvisorOutput } from '@/ai/flows/loan-advisor-flow';


export async function getCreditScoreImprovementTipsAction(
  input: CreditScoreImprovementTipsInput
): Promise<{ success: boolean; data?: import("@/ai/flows/credit-score-improvement-tips").CreditScoreImprovementTipsOutput; error?: string }> {
  try {
    const output = await getCreditScoreImprovementTips(input);
    if (!output || !output.tips || output.tips.length === 0) {
      return { success: false, error: 'Could not generate tips. Please try a different input.' };
    }
    return { success: true, data: output };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || 'Failed to get tips from AI model.' };
  }
}

export async function getAssistantResponseAction(
  input: AssistantInput
): Promise<{ success: boolean; data?: AssistantOutput; error?: string }> {
  try {
    const output = await getAssistantResponse(input);
    if (!output || !output.response) {
      return { success: false, error: 'Could not get a response. Please try again.' };
    }
    return { success: true, data: output };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || 'Failed to get response from AI model.' };
  }
}

export async function textToSpeechAction(
  input: TextToSpeechInput
): Promise<{ success: boolean; data?: TextToSpeechOutput; error?: string }> {
  try {
    const output = await textToSpeech(input);
    if (!output || !output.audioDataUri) {
      return { success: false, error: 'Could not generate audio. Please try again.' };
    }
    return { success: true, data: output };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || 'Failed to generate audio.' };
  }
}

export async function getCreditScoreAction(
  input: GetCreditScoreInput
): Promise<{ success: boolean; data?: GetCreditScoreOutput; error?: string }> {
  try {
    const output = await getCreditScore(input);
    return { success: true, data: output };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || 'Failed to get credit score from the API.' };
  }
}

export async function getLoanOptionsAction(
  input: GetLoanOptionsInput
): Promise<{ success: boolean; data?: GetLoanOptionsOutput; error?: string }> {
    try {
        const output = await getLoanOptions(input);
        return { success: true, data: output };
    } catch (e: any) {
        console.error(e);
        return { success: false, error: e.message || 'Failed to get loan options from the API.' };
    }
}

export async function getSchemesAction(
  input: GetSchemesInput
): Promise<{ success: boolean; data?: GetSchemesOutput; error?: string }> {
    try {
        const output = await getSchemes(input);
        if (!output || !output.schemes) {
            return { success: false, error: 'Could not get a response. Please try again.' };
        }
        return { success: true, data: output };
    } catch (e: any) {
        console.error(e);
        return { success: false, error: e.message || 'Failed to get schemes from the API.' };
    }
}

export async function getLoanRecommendationsAction(
  input: LoanAdvisorInput
): Promise<{ success: boolean; data?: LoanAdvisorOutput; error?: string }> {
  try {
    const output = await getLoanRecommendations(input);
    if (!output || !output.recommendations) {
      return { success: false, error: 'Could not generate recommendations. Please try again.' };
    }
    return { success: true, data: output };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || 'Failed to get recommendations from AI model.' };
  }
}
