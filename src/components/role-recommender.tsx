
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { recommendContentForUserRole } from '@/ai/flows/recommend-content-based-on-user-role';
import type { RecommendContentOutput, RecommendContentInput } from '@/ai/flows/recommend-content-based-on-user-role';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { Loader2, User, Briefcase, Shield, BookUser, Users } from 'lucide-react';
import { ArticleCard } from './article-card';
import { articles } from '@/lib/blog';

type UserRole = 'Student' | 'Parent' | 'Business' | 'Educator' | 'All';

const roleConfig = {
  Student: { icon: User, description: "I'm a student looking to stay safe online." },
  Parent: { icon: Shield, description: "I'm a parent protecting my family." },
  Business: { icon: Briefcase, description: "I'm a business owner securing my assets." },
  Educator: { icon: BookUser, description: "I'm an educator teaching digital citizenship." },
  All: { icon: Users, description: "I'm interested in general cybersecurity topics." },
};

export function RoleRecommender() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendContentOutput['recommendations'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleRoleSelect = async (role: UserRole) => {
    setSelectedRole(role);
    setIsLoading(true);
    setRecommendations(null);

    // This is a mock user profile. In a real app, this would come from an authentication context.
    const mockUserInput: RecommendContentInput = {
      user: {
        id: 'user-123-abc',
        role: role,
        language: 'en',
        level: 'simple',
        saved_topics: [],
        completed_articles: [],
        quiz_scores: {},
      },
    };

    try {
      const result = await recommendContentForUserRole(mockUserInput);
      setRecommendations(result.recommendations);
    } catch (error) {
      console.error('Failed to get recommendations:', error);
      toast({
        title: 'Error',
        description: 'Could not fetch recommendations. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const recommendedFullArticles = recommendations?.map(rec => {
      return articles.find(a => a.id === rec.id);
  }).filter((a): a is NonNullable<typeof a> => !!a);


  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        {(Object.keys(roleConfig) as UserRole[]).map((role) => {
          const Icon = roleConfig[role].icon;
          return (
            <Card
              key={role}
              onClick={() => handleRoleSelect(role)}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                selectedRole === role ? 'ring-2 ring-primary shadow-lg' : ''
              }`}
            >
              <CardHeader className="flex flex-col items-center text-center gap-4 p-4">
                <Icon className="w-8 h-8 text-primary" />
                <div>
                  <CardTitle className="font-headline text-lg">{role}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-center">
                  <CardDescription>{roleConfig[role].description}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {isLoading && (
        <div className="flex justify-center items-center py-10">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="ml-4 text-muted-foreground">Finding the best content for you...</p>
        </div>
      )}

      {recommendations && recommendedFullArticles && (
        <div className="mt-8">
            <h3 className="text-2xl font-headline font-bold mb-4 text-center">Recommended For You</h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendedFullArticles.map(article => (
                    <div key={article.id}>
                        <ArticleCard article={article} />
                        <Alert className="mt-4 bg-primary/10 border-primary/20">
                            <AlertTitle className="font-semibold text-sm">Why we recommend this:</AlertTitle>
                            <AlertDescription className="text-xs">
                                {recommendations.find(r => r.id === article.id)?.reason}
                            </AlertDescription>
                        </Alert>
                    </div>
                ))}
            </div>
        </div>
      )}
    </section>
  );
}
