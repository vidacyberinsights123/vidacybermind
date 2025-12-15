
'use server';

/**
 * @fileOverview Implements AI-powered semantic search for cybersecurity information.
 *
 * - semanticSearch - A function that performs semantic search.
 * - SemanticSearchInput - The input type for the semanticSearch function.
 * - SemanticSearchOutput - The return type for the semanticSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { articles } from '@/lib/blog';

const SemanticSearchInputSchema = z.object({
  query: z.string().describe('The search query from the user.'),
  language: z.enum(['en', 'sw', 'fr', 'es', 'hi', 'de']).default('en'),
});
export type SemanticSearchInput = z.infer<typeof SemanticSearchInputSchema>;

const SemanticSearchOutputSchema = z.object({
  results: z
    .array(
        z.object({
            id: z.string(),
            slug: z.string(),
            title: z.string(),
            reason: z.string(),
        })
    )
    .describe('A list of relevant articles based on the search query.'),
});
export type SemanticSearchOutput = z.infer<typeof SemanticSearchOutputSchema>;

export async function semanticSearch(input: SemanticSearchInput): Promise<SemanticSearchOutput> {
  return semanticSearchFlow(input);
}

const getCandidateArticles = (language: string) => {
    return articles.filter(article => 
        article.language.includes(language as any) && 
        article.accessibility_pass && 
        article.quality_score >= 0.8 &&
        article.cache_status === 'ready'
    ).map(a => ({
        id: a.id,
        slug: a.slug,
        title: a.title,
        audience: a.audience,
        topic_tags: a.topic_tags,
        level: a.level,
        summary: a.seo_meta.meta_description,
    }));
}


const semanticSearchPrompt = ai.definePrompt({
  name: 'semanticSearchPrompt',
  input: {schema: z.object({ query: z.string(), candidateArticles: z.any() }) },
  output: {schema: SemanticSearchOutputSchema},
  prompt: `You are an AI-powered search assistant for Vidacyberinsights, a cybersecurity blog.
  Your task is to find and rank up to 5 relevant articles based on the user's natural language query.

  User Query: {{{query}}}

  Available Articles Catalog (pre-filtered for quality and language):
  {{#each candidateArticles}}
  - ID: {{id}}
    - Slug: {{slug}}
    - Title: {{title}}
    - Audience: {{#each audience}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
    - Topics: {{#each topic_tags}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
    - Level: {{level}}
    - Summary: {{summary}}
  {{/each}}
  
  Search Logic:
  1.  **Understand Intent:** Analyze the user's query to determine their core need (e.g., "how to protect wifi," "is vpn necessary," "what is phishing").
  2.  **Match Keywords and Concepts:** Match the intent against article titles, topics, and summaries. Prioritize articles that are a strong semantic match.
  3.  **Consider Audience and Level:** If the query implies an audience (e.g., "for my business," "for my kid"), use the 'audience' field to rank matching articles higher.
  4.  **Explain the Result:** For each result, provide a concise 'reason' (1 sentence) explaining why it's a good match for the query.

  Return a JSON object with a 'results' array containing up to 5 articles.
  `,
});

const semanticSearchFlow = ai.defineFlow(
  {
    name: 'semanticSearchFlow',
    inputSchema: SemanticSearchInputSchema,
    outputSchema: SemanticSearchOutputSchema,
  },
  async ({ query, language }) => {
    const candidateArticles = getCandidateArticles(language);
    
    if (candidateArticles.length === 0) {
        return { results: [] };
    }

    const {output} = await semanticSearchPrompt({ query, candidateArticles });

    if (!output?.results) {
        return { results: [] };
    }
    return output;
  }
);
