'use server';
/**
 * @fileOverview A cybersecurity blog post generator AI agent.
 *
 * - generateCybersecurityBlogPosts - A function that handles the blog post generation process.
 * - GenerateCybersecurityBlogPostsInput - The input type for the generateCybersecurityBlogPosts function.
 * - GenerateCybersecurityBlogPostsOutput - The return type for the generateCybersecurityBlogPosts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCybersecurityBlogPostsInputSchema = z.object({
  topic: z.string().describe('The topic of the cybersecurity blog post.'),
  audience: z.enum(['Student', 'Parent', 'Business', 'Educator', 'All']).describe('The intended audience for the blog post.'),
  language: z.enum(['en', 'sw', 'fr', 'es', 'hi', 'de']).default('en').describe('The language for the blog post (defaults to English).'),
});
export type GenerateCybersecurityBlogPostsInput = z.infer<typeof GenerateCybersecurityBlogPostsInputSchema>;

const GenerateCybersecurityBlogPostsOutputSchema = z.object({
  title: z.string().describe('The title of the blog post.'),
  audience: z.enum(['Student', 'Parent', 'Business', 'Educator', 'All']).describe('The intended audience for the blog post.'),
  content: z.string().describe('The generated content of the blog post.'),
  tags: z.array(z.string()).describe('SEO tags relevant to the blog post.'),
  language: z.enum(['en', 'sw', 'fr', 'es', 'hi', 'de']).describe('The language of the blog post.'),
  recommended_next_articles: z.array(z.string()).describe('Suggestions for internal links to other relevant articles.'),
  quiz_if_applicable: z.string().optional().describe('Optional quiz questions related to the blog post content.'),
});
export type GenerateCybersecurityBlogPostsOutput = z.infer<typeof GenerateCybersecurityBlogPostsOutputSchema>;

export async function generateCybersecurityBlogPosts(input: GenerateCybersecurityBlogPostsInput): Promise<GenerateCybersecurityBlogPostsOutput> {
  return generateCybersecurityBlogPostsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCybersecurityBlogPostsPrompt',
  input: {schema: GenerateCybersecurityBlogPostsInputSchema},
  output: {schema: GenerateCybersecurityBlogPostsOutputSchema},
  prompt: `You are a cybersecurity content creator for Vidacyberinsights, a global cybersecurity awareness blog.

  Create a beginner-friendly blog post on the topic of {{topic}} for the {{audience}} audience, written in {{language}}.

  Include the following elements:
  - A clear and engaging title.
  - Well-structured content that is easy to understand.
  - Relevant SEO tags.
  - Suggestions for internal links to other relevant articles on Vidacyberinsights.
  - (Optionally) 2-3 quiz questions to test the reader's understanding of the material.

  Return the results in structured JSON format with:
  {
  "title": "...",
  "audience": "Student | Parent | Business | Educator | All",
  "content": "...",
  "tags": ["..."],
  "language": "en | sw | fr | es | hi | de",
  "recommended_next_articles": ["..."],
  "quiz_if_applicable": "..."
  }
  `,
});

const generateCybersecurityBlogPostsFlow = ai.defineFlow(
  {
    name: 'generateCybersecurityBlogPostsFlow',
    inputSchema: GenerateCybersecurityBlogPostsInputSchema,
    outputSchema: GenerateCybersecurityBlogPostsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
