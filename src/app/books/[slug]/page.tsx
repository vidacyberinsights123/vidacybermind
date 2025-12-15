
'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { books } from '@/lib/books';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, ChevronRight, BookOpen, ExternalLink } from 'lucide-react';
import { notFound } from 'next/navigation';

export default function BookDetailPage() {
  const params = useParams();
  const slug = params.slug as string;

  const book = books.find((b) => b.slug === slug);

  if (!book) {
    return notFound();
  }

  const purchaseLink = book.purchase_options.find(p => p.type === 'external_link');

  return (
    <div className="container max-w-5xl py-12 md:py-16">
      <nav className="flex items-center text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary transition-colors flex items-center">
          <Home className="h-4 w-4 mr-1.5" /> Home
        </Link>
        <ChevronRight className="h-4 w-4 mx-1" />
        <Link href="/books" className="hover:text-primary transition-colors">
          Books
        </Link>
        <ChevronRight className="h-4 w-4 mx-1" />
        <span className="font-medium text-foreground truncate">{book.title}</span>
      </nav>

      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        <div className="md:col-span-1">
          <Card className="overflow-hidden sticky top-24">
            <CardHeader className="p-0">
              <Image
                src={book.cover_image.src}
                alt={`Cover of ${book.title}`}
                width={book.cover_image.width}
                height={book.cover_image.height}
                className="w-full object-cover"
                data-ai-hint={book.cover_image.hint}
                priority
              />
            </CardHeader>
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-bold text-primary">${book.price.amount.toFixed(2)} {book.price.currency}</span>
              </div>
              {purchaseLink && (
                 <Button asChild className="w-full" disabled={purchaseLink.url === 'TO_BE_CONFIGURED_BY_INSTRUCTOR'}>
                    <Link href={purchaseLink.url} target="_blank">
                        {purchaseLink.label} <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                 </Button>
              )}
               {purchaseLink?.url === 'TO_BE_CONFIGURED_BY_INSTRUCTOR' && (
                  <p className="text-xs text-center text-muted-foreground mt-2">Purchase link coming soon.</p>
               )}
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-2">{book.title}</h1>
            <p className="text-xl text-muted-foreground">By {book.author}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {book.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
            </div>
          </header>

          <article className="prose prose-lg dark:prose-invert max-w-none">
            <section id="about">
              <h2 className="flex items-center gap-2"><BookOpen className="h-6 w-6 text-primary" /> About the Book</h2>
              <p>{book.description_long}</p>
            </section>

            {book.learning_outcomes && book.learning_outcomes.length > 0 && (
                <section id="learn">
                    <h3>What You'll Learn</h3>
                    <ul>
                        {book.learning_outcomes.map((outcome, index) => <li key={index}>{outcome}</li>)}
                    </ul>
                </section>
            )}

            {book.table_of_contents && book.table_of_contents.length > 0 && (
              <section id="toc">
                <h3>Table of Contents</h3>
                <ol>
                  {book.table_of_contents.map(item => <li key={item.chapter}><strong>Chapter {item.chapter}:</strong> {item.title}</li>)}
                </ol>
              </section>
            )}

            <section id="author">
              <h3>About the Author</h3>
              <p>{book.author_bio}</p>
              <div className="flex gap-4">
                <Button asChild variant="outline"><Link href={book.author_site} target="_blank">Visit Author's Site</Link></Button>
                <Button asChild variant="outline"><Link href="/contact">Contact</Link></Button>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
