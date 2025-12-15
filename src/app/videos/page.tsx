
import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlayCircle, Youtube, ListVideo, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Video Library',
  description: 'Explore our video library for tutorials, deep dives, and cybersecurity explainers.',
};

const channelInfo = {
  name: 'Vidacyberinsights',
  url: 'https://youtube.com/@vidacyberinsights?si=aogt-WMRVfcdC65D',
  id: 'UCcpaJ4G13TWcVYXklEkSGGA',
};

const placeholderPlaylists = [
  {
    title: "Foundations of Cybersecurity",
    description: "Learn the basics of digital safety, from passwords to phishing.",
    videos: [
      { title: "Sample: Understanding Password Hygiene", youtube_url: "TO_BE_CONFIGURED_BY_INSTRUCTOR" },
      { title: "Sample: What is MFA?", youtube_url: "TO_BE_CONFIGURED_BY_INSTRUCTOR" },
    ],
  },
  {
    title: "Security for Parents & Families",
    description: "Guides and tips for keeping your family safe online.",
    videos: [
      { title: "Sample: Setting Up Parental Controls", youtube_url: "TO_BE_CONFIGURED_BY_INSTRUCTOR" },
    ],
  },
  {
    title: "New Series Coming Soon",
    description: "We're currently producing new series on Ethical Hacking Basics, Digital Citizenship, and Small Business Security. Stay tuned!",
    videos: [],
  }
];

export default function VideosPage() {
  return (
    <div className="bg-secondary/30">
      <section className="py-16 md:py-24 bg-background">
        <div className="container text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
              Video Library
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8">
              Watch explainers, tutorials, and deep dives from the Vidacyberinsights channel to level up your cybersecurity knowledge.
            </p>
            <div className="flex gap-4 justify-center">
                <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white">
                    <Link href={channelInfo.url} target="_blank">
                        <Youtube className="mr-2 h-5 w-5" /> Watch on YouTube
                    </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                    <Link href="#playlists">
                        Browse Videos Here <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
            </div>
        </div>
      </section>

      <div id="playlists" className="container py-16 md:py-24">
        {placeholderPlaylists.map(playlist => (
          <section key={playlist.title} className="mb-12">
            <h2 className="text-3xl font-bold font-headline mb-2">{playlist.title}</h2>
            <p className="text-muted-foreground mb-6">{playlist.description}</p>
            {playlist.videos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {playlist.videos.map(video => (
                        <Card key={video.title}>
                            <CardHeader>
                                <div className="aspect-video bg-muted rounded-md flex items-center justify-center mb-4">
                                    <PlayCircle className="h-12 w-12 text-muted-foreground" />
                                </div>
                                <CardTitle className="font-headline text-lg">{video.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Button className="w-full" asChild disabled={video.youtube_url === "TO_BE_CONFIGURED_BY_INSTRUCTOR"}>
                                    <Link href={video.youtube_url} target="_blank">
                                        <Youtube className="mr-2 h-4 w-4" /> Watch
                                    </Link>
                                </Button>
                                {video.youtube_url === "TO_BE_CONFIGURED_BY_INSTRUCTOR" && (
                                    <p className="text-xs text-center mt-2 text-muted-foreground">Video coming soon.</p>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card className="flex flex-col items-center justify-center min-h-[200px] text-center p-8 bg-muted/50 border-dashed">
                    <ListVideo className="w-12 h-12 text-primary mb-4" />
                    <h3 className="text-xl font-bold font-headline mb-2">Content In Production</h3>
                    <p className="text-muted-foreground max-w-md">
                        New videos for this series are being filmed. Check back soon!
                    </p>
                </Card>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
