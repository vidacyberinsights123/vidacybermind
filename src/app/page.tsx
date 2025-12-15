
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { RoleRecommender } from '@/components/role-recommender';
import { articles } from '@/lib/blog';
import { ArticleCard } from '@/components/article-card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-1');

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 tracking-tighter">
            Empowering Your Digital World
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-primary-foreground/80 mb-8">
            Vidacyberinsights provides accessible, role-based cybersecurity education to help you navigate the digital landscape safely.
          </p>
          <div className="flex gap-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/articles">
                Explore Articles <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="#recommendations">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Role-based Recommendations Section */}
      <section id="recommendations" className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Personalized Content, Just for You
            </h2>
            <p className="text-lg text-muted-foreground">
              Select your role to discover AI-curated cybersecurity articles tailored to your needs.
            </p>
          </div>
          <RoleRecommender />
        </div>
      </section>
      
      {/* Latest Articles Section */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Latest Articles
            </h2>
            <Button asChild variant="ghost" className="text-primary">
              <Link href="/articles">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
