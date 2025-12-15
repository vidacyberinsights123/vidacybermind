'use server';
/**
 * @fileOverview An AI flow to explain a selected piece of text in simpler terms.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExplainSelectionInputSchema = z.object({
  selection: z.string().describe('The piece of text the user has selected to be explained.'),
  context: z.string().describe('The full article content to provide context for the selection.'),
  language: z.enum(['en', 'sw', 'fr', 'es', 'hi', 'de']).default('en'),
});
export type ExplainSelectionInput = z.infer<typeof ExplainSelectionInputSchema>;

const ExplainSelectionOutputSchema = z.object({
  explanation: z.string().describe('The simplified explanation of the selected text.'),
});
export type ExplainSelectionOutput = z.infer<typeof ExplainSelectionOutputSchema>;

export async function explainSelection(input: ExplainSelectionInput): Promise<ExplainSelectionOutput> {
  return explainSelectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainSelectionPrompt',
  input: { schema: ExplainSelectionInputSchema },
  output: { schema: ExplainSelectionOutputSchema },
  prompt: `You are an expert cybersecurity educator. A user has selected a piece of text from an article and wants a simpler explanation.

  The user's goal is to understand the selected text better. Your task is to rephrase it in a way that is easier to grasp, as if you were explaining it to a curious friend. Avoid overly technical jargon.

  Article Context:
  ---
  {{{context}}}
  ---

  Selected Text to Explain:
  ---
  {{{selection}}}
  ---

  Language for Explanation: {{{language}}}

  Provide a clear and simple explanation.
  `,
});

const explainSelectionFlow = ai.defineFlow(
  {
    name: 'explainSelectionFlow',
    inputSchema: ExplainSelectionInputSchema,
    outputSchema: ExplainSelectionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
