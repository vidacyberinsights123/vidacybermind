
import { ArticleCard } from '@/components/article-card';
import { articles } from '@/lib/blog';

export const metadata = {
  title: 'All Articles',
  description: 'Explore all cybersecurity articles from CyberMind.',
};

export default function ArticlesPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Cybersecurity Insights
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
          Your comprehensive resource for learning about digital safety, from basic principles to advanced topics.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
