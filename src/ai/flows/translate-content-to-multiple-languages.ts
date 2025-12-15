'use server';
/**
 * @fileOverview A flow to translate cybersecurity content into multiple languages.
 *
 * - translateContentToMultipleLanguages - A function that handles the content translation process.
 * - TranslateContentInput - The input type for the translateContentToMultipleLanguages function.
 * - TranslateContentOutput - The return type for the translateContentToMultipleLanguages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateContentInputSchema = z.object({
  content: z.string().describe('The content to be translated.'),
  targetLanguages: z
    .array(z.enum(['en', 'sw', 'fr', 'es', 'hi', 'de']))
    .describe('The list of target languages for translation.'),
});
export type TranslateContentInput = z.infer<typeof TranslateContentInputSchema>;

const TranslateContentOutputSchema = z.object({
  translations: z.any().describe('A map of language to translated content.'),
});
export type TranslateContentOutput = z.infer<typeof TranslateContentOutputSchema>;

export async function translateContentToMultipleLanguages(
  input: TranslateContentInput
): Promise<TranslateContentOutput> {
  return translateContentToMultipleLanguagesFlow(input);
}

const translateContentPrompt = ai.definePrompt({
  name: 'translateContentPrompt',
  input: {schema: TranslateContentInputSchema},
  output: {schema: TranslateContentOutputSchema},
  prompt: `You are a translation expert specializing in cybersecurity content.
  Your task is to translate the given content into the specified languages.

  Original Content: {{{content}}}

  Target Languages: {{#each targetLanguages}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Provide the translation in a JSON format where the key is the language and the value is the translated content.
  Ensure that the translated content retains the original meaning and is adapted for the target audience.
  Here's the JSON structure you must adhere to:
  {
    "translations": {
        "Language1": "Translated Content in Language1",
        "Language2": "Translated Content in Language2"
    }
  }
  `,
});

const translateContentToMultipleLanguagesFlow = ai.defineFlow(
  {
    name: 'translateContentToMultipleLanguagesFlow',
    inputSchema: TranslateContentInputSchema,
    outputSchema: TranslateContentOutputSchema,
  },
  async input => {
    const {output} = await translateContentPrompt(input);
    return output!;
  }
);
