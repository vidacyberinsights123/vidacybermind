'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/recommend-content-based-on-user-role.ts';
import '@/ai/flows/translate-content-to-multiple-languages.ts';
import '@/ai/flows/implement-ai-semantic-search.ts';
import '@/ai/flows/generate-cybersecurity-blog-posts.ts';
import '@/ai/flows/summarize-article-flow.ts';
import '@/ai/flows/explain-selection-flow.ts';
import '@/ai/flows/text-to-speech-flow.ts';
