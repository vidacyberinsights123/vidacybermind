
import { CyberMindLogo } from '@/components/icons';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';


export const metadata = {
  title: 'About CyberMind',
  description: 'Learn more about the mission and vision of Vidacyberinsights, a global cybersecurity awareness platform founded by David Ndolo.',
};

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

  return (
    <div className="container py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
            <CyberMindLogo className="h-16 w-16 mx-auto text-primary mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            About Vidacyberinsights
          </h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
            Vidacyberinsights is a global cybersecurity awareness platform dedicated to educating individuals, families, and organizations on digital safety.
          </p>
        </header>
        
        {aboutImage && (
          <div className="relative w-full h-64 md:h-96 mb-12 rounded-lg overflow-hidden">
              <Image 
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
              />
          </div>
        )}

        <article className="prose prose-lg dark:prose-invert max-w-none mx-auto">
          <h2>Our Founder's Mission</h2>
          <p>
            Vidacyberinsights was founded by <strong>David Ndolo</strong>, a Cybersecurity Analyst and Ethical Hacker based in Kenya. David’s mission is to make cybersecurity education accessible, inclusive, and actionable for everyone.
          </p>
          <p>
            He believes that in our increasingly connected world, knowledge is the most powerful tool for protection. The platform aims to break down complex cybersecurity topics into clear, practical guidance that empowers users to navigate the online landscape securely.
          </p>
          
          <h2>The Vidacyberinsights Project</h2>
          <p>
            This platform is a demonstration of how AI can be leveraged to create high-quality, structured, and accessible educational content at scale. Our goal is to build a trusted, global resource for digital safety.
          </p>
          
          <h3>Platform Goals:</h3>
          <ul>
            <li><strong>Global Reach:</strong> With AI-powered translation, we aim to make cybersecurity knowledge available in multiple languages, including English, Swahili, French, Spanish, Hindi, and German.</li>
            <li><strong>Role-Based Learning:</strong> Content is tailored to the unique challenges of different audiences—from students and parents to business owners and educators.</li>
            <li><strong>AI-Powered Personalization:</strong> We use AI to recommend relevant articles and create personalized learning experiences that adapt to your needs.</li>
            <li><strong>Trust & Accessibility:</strong> We are committed to WCAG 2.1 AA standards and providing transparent, reliable information to build a safer digital world for everyone.</li>
          </ul>

          <p>
            Thank you for being part of our community.
          </p>
        </article>
      </div>
    </div>
  );
}
