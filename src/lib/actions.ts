'use server';

import { getCreditScoreImprovementTips, type CreditScoreImprovementTipsInput, type CreditScoreImprovementTipsOutput } from '@/ai/flows/credit-score-improvement-tips';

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
