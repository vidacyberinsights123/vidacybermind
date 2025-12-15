
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BookCheck, ShieldCheck, User, Briefcase, BookUser, Users, BookHeart } from 'lucide-react';
import type { Metadata } from 'next';
import { books } from '@/lib/books';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Start Here - Your Cybersecurity Learning Path',
  description: 'Choose your role and follow a guided path to build strong cybersecurity habits with CyberMind.',
};

const foundations = [
  {
    title: 'What is Cybersecurity?',
    slug: 'what-is-cybersecurity',
    summary: 'Start with the basics. Understand what cybersecurity is and why it’s important for everyone.',
    read_time: 3,
  },
  {
    title: 'Mastering Password Hygiene',
    slug: 'password-hygiene-guide',
    summary: 'Learn how to create and manage strong, unique passwords to protect your accounts.',
    read_time: 4,
  },
  {
    title: 'What is Multi-Factor Authentication (MFA)?',
    slug: 'what-is-mfa',
    summary: 'Discover how MFA adds a crucial layer of security to your online life.',
    read_time: 4,
  },
  {
    title: 'Phishing 101: Spot the Scam',
    slug: 'phishing-101',
    summary: 'Learn to identify and avoid phishing attacks to protect your personal information.',
    read_time: 5,
  },
  {
    title: 'Secure Your Router in 5 Steps',
    slug: 'secure-your-router',
    summary: 'Your home router is the gateway to your digital world. Learn how to secure it.',
    read_time: 6,
  },
];

const rolePaths = [
  {
    role: 'Student',
    icon: User,
    description: 'As a student, you live online. Learn to protect your social media, academic accounts, and personal data from common threats like cyberbullying and scams.',
    steps: [
      { step: 1, title: 'Social Media Safety', slug: 'social-media-safety-for-students', summary: 'Tips for managing your digital footprint and privacy settings.', read_time: 5 },
      { step: 2, title: 'Avoiding Plagiarism & Copyright Issues', slug: 'academic-integrity-online', summary: 'Understand the rules of using online resources for your schoolwork.', read_time: 4 },
      { step: 3, title: 'Securing Your Devices on Campus', slug: 'campus-device-security', summary: 'How to safely use public Wi-Fi and protect your laptop and phone.', read_time: 4 },
      { step: 4, title: 'Mastering Password Hygiene', slug: 'password-hygiene-guide', summary: 'A deep dive into creating strong passwords for all your accounts.', read_time: 4 },
    ],
  },
  {
    role: 'Parent',
    icon: ShieldCheck,
    description: "Protecting your family in the digital age is a top priority. This path will guide you through setting up parental controls, talking to your kids about online risks, and creating a safe home network.",
    steps: [
      { step: 1, title: "Protecting Your Family Online: A Parent's Guide", slug: 'protecting-your-family-online', summary: 'An overview of the key conversations and tools for family safety.', read_time: 5 },
      { step: 2, title: 'Understanding Parental Controls', slug: 'understanding-parental-controls', summary: 'A practical guide to using the features on devices, apps, and routers.', read_time: 6 },
      { step: 3, title: 'Talking to Your Kids About Cyberbullying', slug: 'talking-about-cyberbullying', summary: 'How to spot the signs and support your child.', read_time: 5 },
      { step: 4, title: 'Managing Screen Time Effectively', slug: 'managing-screen-time', summary: 'Strategies for balancing digital life with family well-being.', read_time: 4 },
    ],
  },
  {
    role: 'Business Owner',
    icon: Briefcase,
    description: "Your business is a target, no matter its size. This path covers the essential steps to protect your data, employees, and finances from cyber threats like ransomware and data breaches.",
    steps: [
      { step: 1, title: 'Cybersecurity Best Practices for Business Owners', slug: 'cybersecurity-for-business-owners', summary: 'The foundational security measures every business needs to implement.', read_time: 6 },
      { step: 2, title: 'Training Your Employees to be a Human Firewall', slug: 'employee-security-training', summary: 'How to build a culture of security and reduce human error.', read_time: 5 },
      { step: 3, title: 'Responding to a Data Breach', slug: 'data-breach-response-plan', summary: 'A step-by-step guide on what to do when a breach occurs.', read_time: 7 },
      { step: 4, title: 'Understanding Cloud Security', slug: 'cloud-security-for-business', summary: 'Key considerations for securing your data in the cloud.', read_time: 6 },
    ],
  },
  {
    role: 'Educator',
    icon: BookUser,
    description: "As an educator, you are shaping the next generation of digital citizens. This path provides resources for teaching cybersecurity concepts in the classroom and protecting student data.",
    steps: [
      { step: 1, title: 'Teaching Digital Citizenship in the Classroom', slug: 'teaching-digital-citizenship', summary: 'Curriculum ideas and resources for all age levels.', read_time: 6 },
      { step: 2, title: 'Protecting Student Data Privacy', slug: 'protecting-student-data-privacy', summary: 'Understanding your responsibilities under regulations like FERPA and COPPA.', read_time: 7 },
      { step: 3, title: 'Identifying and Responding to Cyberbullying in Schools', slug: 'school-cyberbullying-response', summary: 'Policies and procedures for creating a safe learning environment.', read_time: 5 },
      { step: 4, title: 'Using EdTech Securely', slug: 'secure-edtech-integration', summary: 'How to vet and securely integrate new educational technologies.', read_time: 5 },
    ],
  },
];

const LessonCard = ({ lesson, isStep, stepNumber }: { lesson: { slug: string; title: string; summary: string; read_time: number }, isStep?: boolean, stepNumber?: number }) => (
  <Card className="flex flex-col">
    <CardHeader>
      {isStep && <p className="text-sm font-semibold text-primary">Step {stepNumber}</p>}
      <CardTitle className="font-headline text-xl">{lesson.title}</CardTitle>
      <CardDescription>{lesson.summary}</CardDescription>
    </CardHeader>
    <CardContent className="flex-grow flex items-end justify-between">
      <p className="text-sm text-muted-foreground">{lesson.read_time} min read</p>
      <Button asChild variant="ghost" size="sm" className="text-primary">
        <Link href={`/articles/${lesson.slug}`}>
          Start Lesson <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </CardContent>
  </Card>
);

export default function StartHerePage() {
  const recommendedBook = books[0];
  return (
    <div className="bg-secondary/30">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            Start Here: Your Cybersecurity Learning Path
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
            Whether you're new to cybersecurity or an expert, follow a guided path to build strong security habits. Start with the foundations, then choose a role for tailored advice.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="#role-paths">
                Choose Your Role <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/articles">View All Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Foundations Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <header className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline flex items-center justify-center gap-3">
              <BookCheck className="h-8 w-8 text-primary" />
              Foundations for Everyone
            </h2>
            <p className="max-w-3xl mx-auto mt-4 text-lg text-muted-foreground">
              These are the essential first steps for anyone looking to improve their digital security. We recommend starting here before moving to a role-specific path.
            </p>
          </header>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {foundations.map(lesson => (
              <LessonCard key={lesson.slug} lesson={lesson} />
            ))}
          </div>
        </div>
      </section>
      
      {recommendedBook && (
          <section className="py-16 md:py-24 bg-primary/5">
              <div className="container">
                <header className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline flex items-center justify-center gap-3">
                        <BookHeart className="h-8 w-8 text-primary" />
                        Recommended Reading
                    </h2>
                    <p className="max-w-3xl mx-auto mt-4 text-lg text-muted-foreground">
                        For a deeper dive into technology's impact on society, explore our featured book.
                    </p>
                </header>
                <Card className="max-w-4xl mx-auto overflow-hidden md:grid md:grid-cols-3 items-center">
                    <div className="h-64 md:h-full w-full md:col-span-1">
                        <Image
                            src={recommendedBook.cover_image.src}
                            alt={`Cover of ${recommendedBook.title}`}
                            width={recommendedBook.cover_image.width}
                            height={recommendedBook.cover_image.height}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="md:col-span-2 p-8">
                        <h3 className="text-2xl font-bold font-headline mb-2">{recommendedBook.title}</h3>
                        <p className="text-muted-foreground mb-4">{recommendedBook.description_short}</p>
                        <Button asChild>
                            <Link href={`/books/${recommendedBook.slug}`}>
                                View Book Details <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </Card>
              </div>
          </section>
      )}

      {/* Role-Based Paths Section */}
      <section id="role-paths" className="py-16 md:py-24 bg-background">
        <div className="container">
          <header className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Role-Based Learning Paths
            </h2>
            <p className="max-w-3xl mx-auto mt-4 text-lg text-muted-foreground">
              Select your role to find a curated learning path that addresses your specific cybersecurity needs and challenges.
            </p>
          </header>
          <div className="space-y-16">
            {rolePaths.map(({ role, icon: Icon, description, steps }) => (
              <div key={role}>
                <div className="flex items-center gap-4 mb-6">
                  <Icon className="h-10 w-10 text-primary" />
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold font-headline">{role} Path</h3>
                    <p className="text-muted-foreground max-w-3xl">{description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {steps.map(lesson => (
                    <LessonCard key={lesson.slug} lesson={lesson} isStep stepNumber={lesson.step} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
