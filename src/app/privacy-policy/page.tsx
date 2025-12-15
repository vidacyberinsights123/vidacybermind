import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Learn how Vidacyberinsights collects, uses, and protects your data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </header>
        <article className="prose prose-lg dark:prose-invert max-w-none mx-auto">
          <h2>1. Introduction</h2>
          <p>
            Welcome to Vidacyberinsights ("we," "our," or "us"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our application.
          </p>

          <h2>2. Information We Collect</h2>
          <p>We may collect information about you in a variety of ways. The information we may collect on the Service includes:</p>
          <ul>
            <li><strong>Usage Data:</strong> We automatically collect information about how you use the application, such as your role selection for content recommendations, completed articles, and quiz scores. This data is used to provide personalized content and is not tied to a personal account.</li>
            <li><strong>Contact Information:</strong> If you use our contact form, we collect your name and email address solely to respond to your inquiry.</li>
          </ul>

          <h2>3. Use of Your Information</h2>
          <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you to:</p>
          <ul>
            <li>Provide you with personalized content and recommendations based on your selected role and interactions.</li>
            <li>Monitor and analyze usage and trends to improve your experience with the Service.</li>
            <li>Respond to your comments and questions submitted through our contact form.</li>
            <li>We do not sell, rent, or trade your information. All data is used for internal, educational purposes only.</li>
          </ul>

          <h2>4. Cookies and Similar Technologies</h2>
          <p>We use cookies to enhance your experience. A cookie is a small text file stored on your device. We use cookies to remember your preferences (like your chosen role) and for anonymous analytics to understand how our site is used. For more details, please see our <a href="/cookie-policy">Cookie Policy</a>.</p>

          <h2>5. User Rights and Choices</h2>
          <p>As we do not create user accounts, your interaction data is largely anonymous. You have the right to control cookie settings in your browser. If you have contacted us and wish for your contact information to be removed, please let us know.</p>

          <h2>6. Data Security</h2>
          <p>We use administrative, technical, and physical security measures to help protect your information. While we have taken reasonable steps to secure the data you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.</p>

          <h2>7. Contact Us</h2>
          <p>If you have questions or comments about this Privacy Policy, please contact us through our <a href="/contact">contact page</a>.</p>
        </article>
      </div>
    </div>
  );
}
