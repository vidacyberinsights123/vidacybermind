import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the terms and conditions for using the Vidacyberinsights application.',
};

export default function TermsOfServicePage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            Terms of Service
          </h1>
          <p className="text-lg text-muted-foreground mt-4">
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </header>
        <article className="prose prose-lg dark:prose-invert max-w-none mx-auto">
          <h2>1. Agreement to Terms</h2>
          <p>
            By using Vidacyberinsights (the "Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not use the Service. These terms apply to all visitors and users of our Service.
          </p>

          <h2>2. Use of the Service</h2>
          <p>
            Vidacyberinsights provides educational content related to cybersecurity for informational purposes only. The content should not be considered professional security advice. You are responsible for your own actions and decisions based on the content you read.
          </p>
          
          <h2>3. AI-Generated Content</h2>
          <p>
            The Service utilizes artificial intelligence to generate content, recommendations, translations, and other features. While we strive for accuracy and relevance, we make no warranty or guarantee as to the completeness, reliability, or accuracy of the information provided by the AI. You should independently verify any information before relying on it for critical decisions.
          </p>

          <h2>4. Acceptable Use</h2>
          <p>
            You agree not to use the Service in any way that is unlawful, or harms us or any other person or entity. This includes, but is not limited to:
          </p>
          <ul>
            <li>Attempting to disrupt or compromise the integrity or security of the Service.</li>
            <li>Using the Service for any commercial purpose without our express written consent.</li>
            <li>Copying, distributing, or disclosing any part of the Service in any medium, except as permitted.</li>
          </ul>

          <h2>5. Intellectual Property</h2>
          <p>
            All content and materials available on Vidacyberinsights, including but not limited to text, graphics, website name, code, images, and logos are the intellectual property of Vidacyberinsights, and are protected by applicable copyright and trademark law. You may use the content for personal, non-commercial educational purposes.
          </p>

          <h2>6. Disclaimers and Limitation of Liability</h2>
          <p>
            The Service is provided on an "as is" and "as available" basis. We disclaim all warranties of any kind. In no event shall we be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website.
          </p>

          <h2>7. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. We will notify you of any changes by posting the new Terms of Service on this page. Your continued use of the Service after such changes constitutes your acceptance of the new Terms.
          </p>
          
          <h2>8. Contact Us</h2>
          <p>If you have any questions about these Terms, please <a href="/contact">contact us</a>.</p>
        </article>
      </div>
    </div>
  );
}
