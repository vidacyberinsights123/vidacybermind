
import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/articles/${article.slug}`} className="block">
          <Image
            src={article.image.src}
            alt={article.title}
            width={article.image.width}
            height={article.image.height}
            className="w-full h-48 object-cover"
            data-ai-hint={article.image.hint}
          />
        </Link>
      </CardHeader>
      <div className="flex flex-col flex-grow">
        <CardContent className="pt-6 flex-grow">
          <div className="flex flex-wrap gap-2 mb-2">
            {article.audience.map(aud => (
              <Badge key={aud} variant="outline">{aud}</Badge>
            ))}
          </div>
          <CardTitle className="font-headline text-xl leading-tight mb-2">
            <Link href={`/articles/${article.slug}`} className="hover:text-primary transition-colors">
              {article.title}
            </Link>
          </CardTitle>
          <CardDescription>{article.seo_meta.meta_description}</CardDescription>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          <div className="flex flex-wrap gap-1">
            {article.topic_tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
          <Link href={`/articles/${article.slug}`} className="flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            Read More <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </CardFooter>
      </div>
    </Card>
  );
}
