
export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};

export type ImageSpec = {
  src: string;
  hint: string;
  width: number;
  height: number;
};

export type SeoMeta = {
  meta_title: string;
  meta_description: string;
  keywords: string[];
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  audience: ('Student' | 'Parent' | 'Business' | 'Educator' | 'All')[];
  topic_tags: string[];
  level: 'simple' | 'expert';
  language: ('en' | 'sw' | 'fr' | 'es' | 'hi' | 'de')[];
  read_time: number; // in minutes
  quality_score: number; // 0.0 to 1.0
  published_at: string; // YYYY-MM-DD
  image: ImageSpec;
  seo_meta: SeoMeta;
  accessibility_pass: boolean;
  cache_status: 'ready' | 'pending';
  content: string;
  expert_content: string;
  quiz_if_applicable?: QuizQuestion[];
  recommended_articles?: string[]; // array of slugs
};

export type Video = {
  id: string;
  slug: string;
  title: string;
  description: string;
  duration: number; // in minutes
  audience: ('Student' | 'Parent' | 'Business' | 'Educator' | 'All')[];
  topic_tags: string[];
  thumbnail_image: ImageSpec;
  transcript: string;
  seo_meta: SeoMeta;
  accessibility_pass: boolean;
};

export type Book = {
  id: string;
  slug: string;
  title: string;
  author: string;
  description_short: string;
  description_long: string;
  learning_outcomes?: string[];
  table_of_contents: { chapter: number; title: string }[];
  sample_chapter?: string;
  cover_image: ImageSpec;
  tags: string[];
  seo_meta: SeoMeta;
  accessibility_pass: boolean;
  price: { amount: number, currency: 'USD' };
  is_paid: boolean;
  purchase_options: {
    label: string;
    type: 'external_link';
    url: string;
  }[];
  author_bio: string;
  author_site: string;
};
