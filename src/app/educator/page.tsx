
'use client';

import { useState, useMemo } from 'react';
import { articles } from '@/lib/blog';
import type { Article } from '@/lib/types';
import { ArticleCard } from '@/components/article-card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export default function EducatorHubPage() {
  const [filters, setFilters] = useState({
    topic: 'all',
    level: 'all',
    sort: 'newest',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 9;

  const educatorArticles = useMemo(() => {
    return articles.filter(article => article.audience.includes('Educator') || article.audience.includes('All'));
  }, []);

  const filteredArticles = useMemo(() => {
    let filtered = educatorArticles;

    if (filters.topic !== 'all') {
      filtered = filtered.filter(a => a.topic_tags.includes(filters.topic));
    }
    if (filters.level !== 'all') {
      filtered = filtered.filter(a => a.level === filters.level);
    }

    if (filters.sort === 'newest') {
      filtered.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
    } else if (filters.sort === 'oldest') {
      filtered.sort((a, b) => new Date(a.published_at).getTime() - new Date(b.published_at).getTime());
    }

    return filtered;
  }, [educatorArticles, filters]);

  const allTopics = useMemo(() => {
    const topics = new Set<string>();
    educatorArticles.forEach(article => {
      article.topic_tags.forEach(tag => topics.add(tag));
    });
    return Array.from(topics);
  }, [educatorArticles]);
  
  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const paginatedArticles = filteredArticles.slice((currentPage - 1) * articlesPerPage, currentPage * articlesPerPage);

  const handleFilterChange = (filterName: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
    setCurrentPage(1);
  };
  
  return (
    <div className="container py-12 md:py-16">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Educator Hub</h1>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
          Teaching materials and resources for digital citizenship and cybersecurity education.
        </p>
      header>

      <div className="mb-8 p-4 border rounded-lg bg-card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="topic-filter">Topic</Label>
            <Select value={filters.topic} onValueChange={value => handleFilterChange('topic', value)}>
              <SelectTrigger id="topic-filter">
                <SelectValue placeholder="Filter by topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Topics</SelectItem>
                {allTopics.map(topic => (
                  <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="level-filter">Difficulty</Label>
            <Select value={filters.level} onValueChange={value => handleFilterChange('level', value)}>
              <SelectTrigger id="level-filter">
                <SelectValue placeholder="Filter by difficulty" />
              </SelectTrigger>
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
              <SelectTrigger id="sort-filter">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      
      <div className="mb-12 p-6 rounded-lg bg-primary/10 text-center">
        <h2 className="text-2xl font-headline font-semibold mb-2">Your Teaching Curriculum</h2>
        <p className="text-muted-foreground">Personalized learning paths coming in Phase 2. For now, explore our latest articles!</p>
      </div>

      <main>
        {paginatedArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
            ))}
            </div>
        ) : (
            <div className="text-center py-16">
                <p className="text-muted-foreground">No articles found for educators yet. Content is on the way!</p>
            </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-12">
            <Button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Previous</Button>
            <span className="text-sm text-muted-foreground">Page {currentPage} of {totalPages}</span>
            <Button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>Next</Button>
          </div>
        )}
      </main>
    </div>
  );
}
