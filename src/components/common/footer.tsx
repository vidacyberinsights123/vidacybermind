import { CyberMindLogo } from "@/components/icons";
import Link from "next/link";

const footerLinks = [
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' },
    { href: '/cookie-policy', label: 'Cookie Policy' },
]

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
                <CyberMindLogo className="h-6 w-6 text-primary" />
                <p className="text-sm font-semibold font-headline">
                    CyberMind
                </p>
            </div>
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {footerLinks.map(link => (
                    <Link key={link.href} href={link.href} className="hover:text-primary transition-colors">
                        {link.label}
                    </Link>
                ))}
            </nav>
            <p className="text-xs text-muted-foreground">
                &copy; {new Date().getFullYear()} Vidacyberinsights. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
