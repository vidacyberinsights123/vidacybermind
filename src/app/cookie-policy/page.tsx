import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Understand how Vidacyberinsights uses cookies to improve your experience.',
};

export default function CookiePolicyPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            Cookie Policy
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </header>
        <article className="prose prose-lg dark:prose-invert max-w-none mx-auto">
          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device (computer, tablet, mobile phone) when you visit a website. They are widely used to make websites work more efficiently and to provide information to the owners of the site. They help us understand how you use our site and remember your preferences.
          </p>

          <h2>2. How We Use Cookies</h2>
          <p>We use cookies for a few key purposes on Vidacyberinsights:</p>
          <ul>
            <li><strong>Essential Cookies:</strong> These cookies are necessary for the application to function. For example, we use a cookie to remember the role you select (e.g., "Student," "Parent") so we can provide you with tailored content recommendations.</li>
            <li><strong>Performance and Analytics Cookies:</strong> These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site. All information these cookies collect is aggregated and therefore anonymous.</li>
            <li><strong>Functionality Cookies:</strong> These cookies enable the website to provide enhanced functionality and personalization. For example, if we implement a theme switcher, a cookie would be used to remember your preferred theme (e.g., light or dark mode).</li>
          </ul>

          <h2>3. Your Choices Regarding Cookies</h2>
          <p>
            You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in your browser. Most web browsers allow some control of most cookies through the browser settings.
          </p>
          <p>
            Please note that if you choose to reject cookies, you may still use our website, though your access to some functionality and areas of our website may be restricted. For example, role-based recommendations will not persist between sessions.
          </p>

          <h2>4. Changes to This Cookie Policy</h2>
          <p>
            We may update our Cookie Policy from time to time to reflect changes to the cookies we use or for other operational, legal, or regulatory reasons. We will notify you of any changes by posting the new Cookie Policy on this page.
          </p>
          
          <h2>5. Contact Us</h2>
          <p>If you have any questions about our use of cookies, please see our <Link href="/privacy-policy">Privacy Policy</Link> or <Link href="/contact">contact us</Link>.</p>
        </article>
      </div>
    </div>
  );
}
