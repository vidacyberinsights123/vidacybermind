
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { books } from '@/lib/books';
import type { Book } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, BookCopy, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Book Portfolio',
  description: 'Explore books on cybersecurity by David Ndolo and other experts.',
};

const BookCard = ({ book }: { book: Book }) => {
    const purchaseLink = book.purchase_options.find(p => p.type === 'external_link');
    return (
        <Card className="flex flex-col h-full overflow-hidden">
            <CardHeader className="p-0">
                <Link href={`/books/${book.slug}`}>
                    <Image
                        src={book.cover_image.src}
                        alt={`Cover of ${book.title}`}
                        width={book.cover_image.width}
                        height={book.cover_image.height}
                        className="w-full h-64 object-cover"
                        data-ai-hint={book.cover_image.hint}
                    />
                </Link>
            </CardHeader>
            <div className="flex flex-col flex-grow">
                <CardContent className="pt-6 flex-grow">
                    <CardTitle className="font-headline text-xl leading-tight mb-2">
                        <Link href={`/books/${book.slug}`} className="hover:text-primary transition-colors">
                            {book.title}
                        </Link>
                    </CardTitle>
                    <CardDescription>{book.description_short}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-between items-center">
                    <p className="font-bold text-lg text-primary">${book.price.amount}</p>
                    {purchaseLink && (
                        <Button asChild size="sm" disabled={purchaseLink.url === 'TO_BE_CONFIGURED_BY_INSTRUCTOR'}>
                            <Link href={purchaseLink.url} target="_blank">
                                {purchaseLink.label} <ExternalLink className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    )}
                </CardFooter>
            </div>
        </Card>
    );
};

const PlaceholderCard = ({ title }: { title: string }) => (
    <Card className="flex flex-col h-full items-center justify-center p-8 text-center bg-muted/50 border-dashed">
        <BookCopy className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="font-headline text-lg font-semibold">{title}</h3>
        <p className="text-muted-foreground text-sm mt-1">Coming Soon</p>
    </Card>
);

export default function BooksPage() {
  const featuredBook = books.find(b => b.slug === 'tech-evolution-humanity-in-the-digital-age');
  const otherBooks = books.filter(b => b.slug !== 'tech-evolution-humanity-in-the-digital-age');

  return (
    <div className="container py-12 md:py-16">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">
          Book Portfolio
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
          In-depth guides and technical handbooks on cybersecurity and technology's impact on society, authored by David Ndolo.
        </p>
      </header>

      {featuredBook && (
        <section className="mb-16">
            <Card className="overflow-hidden md:grid md:grid-cols-2 items-center">
                <div className="p-8 md:p-12 order-2 md:order-1">
                    <Badge variant="default" className="mb-4">Featured Book</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">{featuredBook.title}</h2>
                    <p className="text-muted-foreground text-lg mb-6">{featuredBook.description_short}</p>
                    <div className="flex flex-wrap gap-4 items-center">
                        <Button asChild size="lg">
                            <Link href={`/books/${featuredBook.slug}`}>
                                View Details <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <p className="font-bold text-2xl text-primary">${featuredBook.price.amount.toFixed(2)}</p>
                    </div>
                </div>
                <div className="h-64 md:h-full w-full order-1 md:order-2">
                    <Image
                        src={featuredBook.cover_image.src}
                        alt={`Cover of ${featuredBook.title}`}
                        width={featuredBook.cover_image.width}
                        height={featuredBook.cover_image.height}
                        className="w-full h-full object-cover"
                    />
                </div>
            </Card>
        </section>
      )}

      <h2 className="text-3xl font-bold font-headline mb-8 text-center">More Titles</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {otherBooks.map(book => <BookCard key={book.slug} book={book} />)}
        
        {/* Placeholder for future books */}
        <PlaceholderCard title="The Digital Parent" />
        <PlaceholderCard title="Cybersecurity for Small Business" />
      </div>
    </div>
  );
}
