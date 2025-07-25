'use server';

import { getCreditScoreImprovementTips, type CreditScoreImprovementTipsInput, type CreditScoreImprovementTipsOutput } from '@/ai/flows/credit-score-improvement-tips';
import { getAssistantResponse, type AssistantInput, type AssistantOutput } from '@/ai/flows/assistant-flow';

export async function getCreditScoreImprovementTipsAction(
  input: CreditScoreImprovementTipsInput
): Promise<{ success: boolean; data?: CreditScoreImprovementTipsOutput; error?: string }> {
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
