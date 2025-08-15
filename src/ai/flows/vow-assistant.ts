// vow-assistant.ts
'use server';
/**
 * @fileOverview A wedding vow assistant AI agent.
 *
 * - generateVowInspiration - A function that provides inspirational phrases and advice for writing wedding vows.
 * - VowInspirationInput - The input type for the generateVowInspiration function.
 * - VowInspirationOutput - The return type for the generateVowInspiration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VowInspirationInputSchema = z.object({
  coupleDetails: z
    .string()
    .describe('Details about the couple, their history, and their personalities.'),
  tone: z.string().describe('The desired tone for the vows (e.g., romantic, humorous, heartfelt).'),
  length: z.string().describe('The desired length of the vows (e.g., short, medium, long).'),
});
export type VowInspirationInput = z.infer<typeof VowInspirationInputSchema>;

const VowInspirationOutputSchema = z.object({
  inspirationalPhrases: z.array(z.string()).describe('A list of inspirational phrases for writing vows.'),
  advice: z.string().describe('Advice for writing personalized wedding vows.'),
});
export type VowInspirationOutput = z.infer<typeof VowInspirationOutputSchema>;

export async function generateVowInspiration(input: VowInspirationInput): Promise<VowInspirationOutput> {
  return vowInspirationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'vowInspirationPrompt',
  input: {schema: VowInspirationInputSchema},
  output: {schema: VowInspirationOutputSchema},
  prompt: `You are a wedding vow assistant that provides inspirational phrases and advice for writing personalized wedding vows.

  Based on the couple's details, desired tone, and length, generate a list of inspirational phrases and advice for writing heartfelt and unique vows.

  Couple Details: {{{coupleDetails}}}
  Tone: {{{tone}}}
  Length: {{{length}}}

  Inspirational Phrases:
  - Phrase 1
  - Phrase 2
  - Phrase 3

  Advice: Advice for writing personalized wedding vows.
  `,
});

const vowInspirationFlow = ai.defineFlow(
  {
    name: 'vowInspirationFlow',
    inputSchema: VowInspirationInputSchema,
    outputSchema: VowInspirationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
