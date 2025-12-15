import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShieldX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] text-center py-12">
        <ShieldX className="h-24 w-24 text-destructive mb-4" />
      <h1 className="text-6xl font-bold font-headline text-destructive">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mt-4 mb-2">Page Not Found</h2>
      <p className="max-w-md text-muted-foreground mb-8">
        Oops! The page you are looking for does not exist. It might have been moved or deleted.
      </p>
      <Button asChild>
        <Link href="/">Return to Homepage</Link>
      </Button>
    </div>
  );
}
