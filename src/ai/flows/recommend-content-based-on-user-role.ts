
'use server';

/**
 * @fileOverview Recommends cybersecurity content based on a user's profile.
 *
 * - recommendContentForUserRole - A function that recommends content for a given user profile.
 * - RecommendContentInput - The input type for the recommendContentForUserRole function.
 * - RecommendContentOutput - The return type for the recommendContentForUserRole function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { articles } from '@/lib/blog';

const RecommendContentInputSchema = z.object({
  user: z.object({
    id: z.string(),
    role: z.enum(['Student', 'Parent', 'Business', 'Educator', 'All']),
    language: z.enum(['en', 'sw', 'fr', 'es', 'hi', 'de']).default('en'),
    saved_topics: z.array(z.string()).optional(),
    completed_articles: z.array(z.string()).optional(),
    quiz_scores: z.record(z.string(), z.enum(['low', 'medium', 'high'])).optional(),
    level: z.enum(['simple', 'expert']).default('simple'),
  }),
});
export type RecommendContentInput = z.infer<typeof RecommendContentInputSchema>;

const RecommendedArticleSchema = z.object({
  id: z.string().describe('The unique ID of the recommended article.'),
  title: z.string().describe('The title of the recommended article.'),
  slug: z.string().describe('The URL slug of the article (e.g., cloud-security-essentials).'),
  reason: z.string().describe('A clear, concise explanation for why this article was recommended.'),
  next_step: z.string().optional().describe('A suggested next action for the user after reading the article.'),
});

const DebugInfoSchema = z.object({
    applied_rules: z.array(z.string()).describe('List of rules applied during filtering and ranking.'),
    filtered_ids: z.array(z.string()).describe('List of article IDs remaining after initial filtering.'),
    scores: z.array(z.object({
        id: z.string(),
        relevance: z.number(),
        progression: z.number(),
        quality: z.number(),
    })).describe('Scoring details for the ranked articles.'),
});

const RecommendContentOutputSchema = z.object({
  recommendations: z.array(RecommendedArticleSchema).describe('A list of up to three recommended articles for the user.'),
  debug: DebugInfoSchema.optional().describe('Debugging information about the recommendation process.'),
});
export type RecommendContentOutput = z.infer<typeof RecommendContentOutputSchema>;


export async function recommendContentForUserRole(input: RecommendContentInput): Promise<RecommendContentOutput> {
  return recommendContentFlow(input);
}

// Filter articles based on deterministic rules before passing to the AI
const getCandidateArticles = (userInput: RecommendContentInput) => {
  const { user } = userInput;
  return articles.filter(article => {
    const isRoleMatch = article.audience.includes(user.role) || article.audience.includes('All');
    const isLanguageMatch = article.language.includes(user.language);
    const isAccessible = article.accessibility_pass;
    const isHighQuality = article.quality_score >= 0.8;
    const isReady = article.cache_status === 'ready';
    const isNotCompleted = !user.completed_articles?.includes(article.id);
    const isLevelMatch = user.level === 'simple' ? article.level === 'simple' : true; // If user is expert, show both

    return isRoleMatch && isLanguageMatch && isAccessible && isHighQuality && isReady && isNotCompleted && isLevelMatch;
  }).map(article => ({ // Pass a subset of data to the prompt
    id: article.id,
    slug: article.slug,
    title: article.title,
    audience: article.audience,
    topic_tags: article.topic_tags,
    level: article.level,
    summary: article.seo_meta.meta_description,
    quality_score: article.quality_score
  }));
};


const prompt = ai.definePrompt({
  name: 'recommendContentPrompt',
  input: { schema: z.object({ user: RecommendContentInputSchema.shape.user, candidateArticles: z.any() }) },
  output: { schema: RecommendContentOutputSchema },
  prompt: `You are an expert cybersecurity advisor for Vidacyberinsights. Your task is to recommend up to three highly relevant articles from a pre-filtered catalog based on a user's profile.

  User Profile:
  - Role: {{{user.role}}}
  - Preferred Language: {{{user.language}}}
  - Preferred Level: {{{user.level}}}
  - Saved Topics: {{#if user.saved_topics}}{{#each user.saved_topics}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}
  - Completed Articles: {{#if user.completed_articles}}{{#each user.completed_articles}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}
  - Quiz Performance: {{#if user.quiz_scores}}{{#each user.quiz_scores}}Topic '{{@key}}': {{this}}; {{/each}}{{else}}None{{/if}}

  Available Articles Catalog:
  {{#each candidateArticles}}
  - ID: {{id}}
    - Slug: {{slug}}
    - Title: {{title}}
    - Audience: {{#each audience}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
    - Topics: {{#each topic_tags}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
    - Level: {{level}}
    - Summary: {{summary}}
  {{/each}}

  Your Recommendation Logic:
  1.  **Prioritize Relevance:** The best recommendations match the user's role ({{{user.role}}}) and their saved topics ({{#if user.saved_topics}}{{#each user.saved_topics}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}).
  2.  **Address Weaknesses:** If the user has 'low' quiz scores in a topic, recommend a foundational article on that topic.
  3.  **Ensure Progression:** Suggest a logical next step. If they've covered basics, suggest a more practical or advanced article.
  4.  **Create Diversity:** If possible, provide a mix of foundational (basics), practical (how-to), and topical (threat-specific) articles.
  5.  **Explain Your Choices:** For each recommendation, provide a concise 'reason' (1-2 sentences) explaining why it's a good fit for this specific user.

  Return a JSON object with a 'recommendations' array containing up to three articles.
  `,
});

const recommendContentFlow = ai.defineFlow(
  {
    name: 'recommendContentFlow',
    inputSchema: RecommendContentInputSchema,
    outputSchema: RecommendContentOutputSchema,
  },
  async (input) => {
    const candidateArticles = getCandidateArticles(input);

    if (candidateArticles.length === 0) {
      return { recommendations: [] };
    }
    
    const {output} = await prompt({
      user: input.user,
      candidateArticles,
    });
    
    // Fallback in case the model doesn't generate valid recommendations
    if (!output?.recommendations || output.recommendations.length === 0) {
        // Provide a default recommendation if AI fails
        const fallbackArticle = articles.find(a => a.slug === 'password-hygiene-guide');
        if (fallbackArticle) {
            return {
                recommendations: [{
                    id: fallbackArticle.id,
                    title: fallbackArticle.title,
                    slug: fallbackArticle.slug,
                    reason: "As a foundational step, strengthening your password habits is always a great choice.",
                }]
            };
        }
        return { recommendations: [] };
    }

    return output;
  }
);

    