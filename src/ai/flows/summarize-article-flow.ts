'use server';
/**
 * @fileOverview An AI flow to summarize an article.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeArticleInputSchema = z.object({
  content: z.string().describe('The full content of the article to be summarized.'),
  language: z.enum(['en', 'sw', 'fr', 'es', 'hi', 'de']).default('en'),
});
export type SummarizeArticleInput = z.infer<typeof SummarizeArticleInputSchema>;

const SummarizeArticleOutputSchema = z.object({
  summary: z.string().describe('A 3-5 sentence summary of the article.'),
});
export type SummarizeArticleOutput = z.infer<typeof SummarizeArticleOutputSchema>;

export async function summarizeArticle(input: SummarizeArticleInput): Promise<SummarizeArticleOutput> {
  return summarizeArticleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeArticlePrompt',
  input: { schema: SummarizeArticleInputSchema },
  output: { schema: SummarizeArticleOutputSchema },
  prompt: `You are an expert at distilling complex information into concise summaries.
  
  Article to Summarize:
  ---
  {{{content}}}
  ---

  Language for Summary: {{{language}}}

  Please provide a summary of the article in 3-5 clear and easy-to-understand sentences.
  `,
});

const summarizeArticleFlow = ai.defineFlow(
  {
    name: 'summarizeArticleFlow',
    inputSchema: SummarizeArticleInputSchema,
    outputSchema: SummarizeArticleOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
