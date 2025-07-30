
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: 'AIzaSyAeWu1D73Fp2GrL-YqvcgycSrrTGuPNB0U'
    })
  ],
  model: 'googleai/gemini-2.0-flash',
});
