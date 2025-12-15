
import Link from 'next/link';
import { CyberMindLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu, User, Briefcase, Shield, BookUser } from 'lucide-react';
import { SearchBar } from '@/components/search-bar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from '@/components/ui/separator';

const mainNavLinks = [
  { href: '/start-here', label: 'Start Here' },
  { href: '/articles', label: 'All Articles' },
  { href: '/videos', label: 'Videos' },
  { href: '/books', label: 'Books' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const roleNavLinks = [
    { href: '/student', label: 'Student', icon: User },
    { href: '/parent', label: 'Parent', icon: Shield },
    { href: '/business', label: 'Business', icon: Briefcase },
    { href: '/educator', label: 'Educator', icon: BookUser },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <CyberMindLogo className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              CyberMind
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="transition-colors hover:text-foreground/80 text-foreground/60 px-0">
                  Role Hubs
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {roleNavLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                        <DropdownMenuItem key={link.href} asChild>
                            <Link href={link.href} className="flex items-center gap-2">
                                <Icon className="h-4 w-4 text-muted-foreground" />
                                {link.label}
                            </Link>
                        </DropdownMenuItem>
                    );
                })}
              </DropdownMenuContent>
            </DropdownMenu>

            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Nav */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
                <SheetTitle className="sr-only">Mobile Navigation</SheetTitle>
            </SheetHeader>
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <CyberMindLogo className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline">CyberMind</span>
            </Link>
            <div className="flex flex-col gap-4">
              <p className="font-semibold text-muted-foreground text-sm px-2">ROLE HUBS</p>
              {roleNavLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                      <Link
                          key={link.href}
                          href={link.href}
                          className="text-lg font-medium text-foreground/80 hover:text-primary flex items-center gap-2"
                      >
                          <Icon className="h-5 w-5 text-muted-foreground" />
                          {link.label}
                      </Link>
                  );
              })}
              <Separator className="my-2" />
              {mainNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-foreground/80 hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <SearchBar />
          </div>
        </div>
      </div>
    </header>
  );
}
