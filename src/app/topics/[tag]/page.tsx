
'use client';

import { useState, useMemo } from 'react';
import { notFound, useParams } from 'next/navigation';
import { articles } from '@/lib/blog';
import { ArticleCard } from '@/components/article-card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';

const validTopics = ['passwords', 'mfa', 'ransomware', 'cloud-security', 'cyberbullying', 'parental-controls'];

export default function TopicHubPage() {
  const params = useParams();
  const tag = typeof params.tag === 'string' ? params.tag : '';
  
  const topicName = tag.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  const [filters, setFilters] = useState({
    role: 'all',
    level: 'all',
    sort: 'newest',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 9;

  const topicArticles = useMemo(() => {
    if (!validTopics.includes(tag)) {
      return [];
    }
    return articles.filter(article => article.topic_tags.some(t => t.toLowerCase() === topicName.toLowerCase()));
  }, [tag, topicName]);
  
  const filteredArticles = useMemo(() => {
    let filtered = topicArticles;

    if (filters.role !== 'all') {
      filtered = filtered.filter(a => a.audience.includes(filters.role as any));
    }
    if (filters.level !== 'all') {
      filtered = filtered.filter(a => a.level === filters.level);
    }
    if (filters.sort === 'newest') {
      filtered.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
    } else {
      filtered.sort((a, b) => new Date(a.published_at).getTime() - new Date(b.published_at).getTime());
    }

    return filtered;
  }, [topicArticles, filters]);

  const allRoles = useMemo(() => {
    const roles = new Set<string>();
    topicArticles.forEach(article => {
      article.audience.forEach(aud => roles.add(aud));
    });
    return Array.from(roles);
  }, [topicArticles]);
  
  const relatedTopics = useMemo(() => {
      const allTags = new Set(articles.flatMap(a => a.topic_tags));
      allTags.delete(topicName);
      return Array.from(allTags).slice(0, 5);
  }, [topicName]);

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const paginatedArticles = filteredArticles.slice((currentPage - 1) * articlesPerPage, currentPage * articlesPerPage);

  const handleFilterChange = (filterName: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
    setCurrentPage(1);
  };

  if (!validTopics.includes(tag)) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-16">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">{topicName}</h1>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
          Explore articles and resources related to {topicName}.
        </p>
      </header>

      <div className="mb-8 p-4 border rounded-lg bg-card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="role-filter">Audience</Label>
            <Select value={filters.role} onValueChange={value => handleFilterChange('role', value)}>
              <SelectTrigger id="role-filter"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Audiences</SelectItem>
                {allRoles.map(role => <SelectItem key={role} value={role}>{role}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="level-filter">Difficulty</Label>
            <Select value={filters.level} onValueChange={value => handleFilterChange('level', value)}>
              <SelectTrigger id="level-filter"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="simple">Simple</SelectItem>
                <SelectItem value="expert">Expert</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="sort-filter">Sort by</Label>
            <Select value={filters.sort} onValueChange={value => handleFilterChange('sort', value)}>
              <SelectTrigger id="sort-filter"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      {paginatedArticles.length > 0 ? (
        <main>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedArticles.map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-12">
              <Button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Previous</Button>
              <span className="text-sm text-muted-foreground">Page {currentPage} of {totalPages}</span>
              <Button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>Next</Button>
            </div>
          )}
        </main>
      ) : (
        <div className="text-center py-16">
            <p className="text-muted-foreground">No articles found for this topic yet. Content is on the way!</p>
        </div>
      )}

      <section className="mt-16 pt-12 border-t">
        <h2 className="text-3xl font-bold font-headline mb-8 text-center">Explore Related Topics</h2>
        <div className="flex justify-center flex-wrap gap-4">
            {relatedTopics.map(topic => (
                <Link key={topic} href={`/topics/${topic.toLowerCase().replace(/ /g, '-')}`}>
                    <Badge variant="secondary" className="text-lg px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-colors">{topic}</Badge>
                </Link>
            ))}
        </div>
      </section>

    </div>
  );
}
