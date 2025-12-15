'use client';

import { useState, useTransition } from 'react';
import { Search, Loader2 } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { semanticSearch } from '@/ai/flows/implement-ai-semantic-search';
import type { SemanticSearchOutput } from '@/ai/flows/implement-ai-semantic-search';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SemanticSearchOutput['results']>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const router = useRouter();

  const handleSearch = async (currentQuery: string) => {
    if (!currentQuery.trim() || currentQuery.length < 3) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await semanticSearch({ query: currentQuery });
      setResults(response.results);
    } catch (error) {
      console.error('Search failed:', error);
      toast({
        title: 'Search Error',
        description: 'Could not perform search. Please try again.',
        variant: 'destructive',
      });
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (value: string) => {
    setQuery(value);
    setPopoverOpen(true);
    startTransition(() => {
      handleSearch(value);
    });
  };

  const handleSelect = (slug: string) => {
    router.push(`/articles/${slug}`);
    setPopoverOpen(false);
  };

  return (
    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
      <Command>
        <PopoverTrigger asChild>
          <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <CommandInput
                  value={query}
                  onValueChange={handleInputChange}
                  placeholder="Ask a cybersecurity question..."
                  className="w-full pl-9"
              />
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
          <CommandList>
              {(isLoading || isPending) && (
              <div className="p-4 flex items-center justify-center">
                  <Loader2 className="h-6 w-6 animate-spin" />
              </div>
              )}
              {!isLoading && !isPending && results.length === 0 && query.length > 2 && (
              <CommandEmpty>No results found for "{query}".</CommandEmpty>
              )}
              {results.length > 0 && (
              <CommandGroup heading="Relevant Articles">
                  {results.map((result) => (
                  <CommandItem key={result.id} onSelect={() => handleSelect(result.slug)}>
                      <div className="flex flex-col">
                          <span className="font-medium">{result.title}</span>
                          <span className="text-xs text-muted-foreground">{result.reason}</span>
                      </div>
                  </CommandItem>
                  ))}
              </CommandGroup>
              )}
          </CommandList>
        </PopoverContent>
      </Command>
    </Popover>
  );
}
