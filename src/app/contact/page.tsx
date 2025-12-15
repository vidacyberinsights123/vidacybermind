
import { ContactForm } from '@/components/contact-form';
import { Mail, Phone, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export const metadata = {
    title: 'Contact Us',
    description: 'Get in touch with the Vidacyberinsights team.',
};

export default function ContactPage() {
    return (
        <div className="container py-12 md:py-16">
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline">
                        Contact Us
                    </h1>
                    <p className="max-w-2xl mx-auto mt-4 text-lg text-muted-foreground">
                        Have a question, feedback, or a partnership inquiry? We'd love to hear from you.
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="bg-card p-8 rounded-lg">
                        <h2 className="text-2xl font-bold font-headline mb-6">Send us a message</h2>
                        <ContactForm />
                    </div>
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-full">
                                <Mail className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold font-headline">Email Us</h3>
                                <p className="text-muted-foreground">For general inquiries and support.</p>
                                <a href="mailto:vidacyberinsights@gmail.com" className="text-primary hover:underline break-all">
                                    vidacyberinsights@gmail.com
                                </a>
                            </div>
                        </div>
                        <Alert>
                          <AlertTriangle className="h-4 w-4" />
                          <AlertTitle>Response Time</AlertTitle>
                          <AlertDescription>
                            We aim to respond within 2–3 business days. For urgent cybersecurity incidents, please contact your local IT administrator or CERT.
                          </AlertDescription>
                        </Alert>
                    </div>
                </div>

            </div>
        </div>
    );
}
