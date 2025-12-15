
import type { Book } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getBookCover = (hint: string) => {
    const image = PlaceHolderImages.find(img => img.imageHint.includes(hint));
    if (!image) {
      return {
        src: 'https://picsum.photos/seed/book-placeholder/400/600',
        hint: 'placeholder book',
        width: 400,
        height: 600,
      };
    }
    const url = new URL(image.imageUrl);
    const pathParts = url.pathname.split('/');
    const width = Number(pathParts[pathParts.length - 2]) || 400;
    const height = Number(pathParts[pathParts.length - 1]) || 600;
  
    return {
      src: image.imageUrl,
      hint: image.imageHint,
      width,
      height,
    };
};

export const books: Book[] = [
    {
        id: 'book-001',
        slug: 'tech-evolution-humanity-in-the-digital-age',
        title: 'Tech Evolution: Humanity in the Digital Age',
        author: 'David Ndolo',
        description_short: 'A deep, human-centered exploration of how technology—from the Industrial Revolution to AI—reshapes how we live, work, and connect.',
        description_long: 'Tech Evolution is a comprehensive exploration of technology\'s profound impact on humanity. Spanning from the gears of the Industrial Revolution to the neural networks of modern AI, this book examines how technological shifts redefine our societies, cultures, and daily lives. It confronts the critical questions of our time: How do we foster human connection in a world of digital interfaces? What ethical frameworks must we build around AI and automation? How can we ensure technology serves social justice and sustainability? This is not just a history of machines, but a story about us—our challenges, our resilience, and our future in a world we are actively building.',
        learning_outcomes: [
            'Understand the historical context of major technological shifts.',
            'Analyze the ethical implications of AI and automation.',
            'Evaluate technology\'s role in social justice and sustainability.',
            'Develop strategies for maintaining digital wellbeing.',
            'Explore future trends in work, education, and healthcare.',
            'Gain a human-centric perspective on technological progress.',
        ],
        table_of_contents: [
            { chapter: 1, title: 'The Dawn of Machines: From Steam to Silicon' },
            { chapter: 2, title: 'The Information Age: Connecting a Billion Minds' },
            { chapter: 3, title: 'The Double-Edged Sword: Social Media and Human Connection' },
            { chapter: 4, title: 'The Rise of AI: Promise and Peril' },
            { chapter: 5, title: 'Work in the Age of Automation' },
            { chapter: 6, title: 'Tech for Good: Sustainability and Social Justice' },
            { chapter: 7, title: 'Digital Wellbeing: Thriving in a Connected World' },
            { chapter: 8, title: 'Building a Human-Centric Digital Future' },
        ],
        tags: ["Digital Age", "Ethics", "Technology & Society", "Future of Work", "Sustainability", "Digital Wellbeing"],
        cover_image: getBookCover('evolution book'),
        price: { amount: 8.00, currency: 'USD' },
        is_paid: true,
        purchase_options: [
            {
                label: 'Buy for $8',
                type: 'external_link',
                url: 'TO_BE_CONFIGURED_BY_INSTRUCTOR',
            },
        ],
        seo_meta: {
            meta_title: 'Tech Evolution: Humanity in the Digital Age | by David Ndolo',
            meta_description: 'Explore the impact of technology on society, ethics, and our future in this book by David Ndolo.',
            keywords: ['technology', 'society', 'ai ethics', 'digital age', 'david ndolo'],
        },
        author_bio: "David Ndolo is a cybersecurity expert and ethical hacker passionate about the social, ethical, and transformative aspects of the digital age. He founded Vidacyberinsights to make cybersecurity and digital literacy accessible for everyone.",
        author_site: "https://www.davidndolo.com",
        accessibility_pass: true,
    },
];
