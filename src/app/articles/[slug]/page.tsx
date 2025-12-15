'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { articles } from '@/lib/blog';
import type { Article } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Quiz } from '@/components/quiz';
import { Separator } from '@/components/ui/separator';
import { Clock, Home, ChevronRight } from 'lucide-react';
import { ArticleCard } from '@/components/article-card';
import { ReaderAssistant } from '@/components/reader-assistant';
import { SafeHTML } from '@/components/safe-html';

export default function ArticlePage() {
  const [isExpertMode, setIsExpertMode] = useState(false);
  const params = useParams();
  const slug = params.slug as string;
  
  const article = articles.find((p) => p.slug === slug);

  if (!article) {
    // In a real app, you'd want a proper 404 page.
    // For this prototype, we'll just show a simple message.
    return <div>Article not found</div>;
  }

  const recommendedArticles = article.recommended_articles
    ?.map(recSlug => articles.find(a => a.slug === recSlug))
    .filter((a): a is Article => !!a);

  const currentContent = isExpertMode ? article.expert_content : article.content;

  return (
    <div className="container max-w-5xl py-12 md:py-16">
      <header className="mb-8">
        <nav className="flex items-center text-sm text-muted-foreground mb-4">
          <Link href="/" className="hover:text-primary transition-colors flex items-center">
            <Home className="h-4 w-4 mr-1.5" /> Home
          </Link>
          <ChevronRight className="h-4 w-4 mx-1" />
          <Link href={`/topics/${article.topic_tags[0].toLowerCase().replace(/ /g, '-')}`} className="hover:text-primary transition-colors">
            {article.topic_tags[0]}
          </Link>
          <ChevronRight className="h-4 w-4 mx-1" />
          <span className="font-medium text-foreground truncate">{article.title}</span>
        </nav>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {article.audience.map(aud => <Badge key={aud} variant="outline">{aud}</Badge>)}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">
            {article.title}
          </h1>
          <p className="text-lg text-muted-foreground">{article.seo_meta.meta_description}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{article.read_time} min read</span>
            </div>
            <span>&bull;</span>
            <span>Published on {new Date(article.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
      </header>

      <div className="relative w-full h-64 md:h-[450px] mb-8 rounded-lg overflow-hidden">
        <Image
          src={article.image.src}
          alt={article.image.hint}
          fill
          className="object-cover"
          priority
          data-ai-hint={article.image.hint}
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        <article className="w-full lg:w-3/4">
          <div className="prose prose-lg dark:prose-invert max-w-none text-base md:text-lg" style={{ lineHeight: 1.6 }}>
            <SafeHTML html={currentContent} />
          </div>

          {article.quiz_if_applicable && (
            <>
              <Separator className="my-12" />
              <Quiz quizData={article.quiz_if_applicable} articleId={article.id} />
            </>
          )}
        </article>

        <aside className="w-full lg:w-1/4 lg:sticky top-24 self-start space-y-6">
          <div className="p-4 border rounded-lg bg-card">
              <div className="flex items-center justify-between space-x-2">
                <Label htmlFor="difficulty-toggle" className="font-medium">
                  {isExpertMode ? 'Expert View' : 'Simple View'}
                </Label>
                <Switch 
                  id="difficulty-toggle" 
                  checked={isExpertMode}
                  onCheckedChange={setIsExpertMode}
                  aria-label="Toggle between simple and expert content"
                />
              </div>
          </div>
          <ReaderAssistant articleContent={currentContent} articleTitle={article.title} />
        </aside>
      </div>

      {recommendedArticles && recommendedArticles.length > 0 && (
        <section className="mt-16 pt-12 border-t">
            <h2 className="text-3xl font-bold font-headline mb-8">Recommended Next Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendedArticles.map(recArticle => (
                    <ArticleCard key={recArticle.slug} article={recArticle} />
                ))}
            </div>
        </section>
      )}
    </div>
  );
}
