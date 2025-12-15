'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Bot,
  Languages,
  Book,
  Type,
  Volume2,
  X,
  Loader2,
  ScanText,
  Play,
  Pause,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { summarizeArticle } from '@/ai/flows/summarize-article-flow';
import { explainSelection } from '@/ai/flows/explain-selection-flow';
import { translateContentToMultipleLanguages } from '@/ai/flows/translate-content-to-multiple-languages';
import { textToSpeech } from '@/ai/flows/text-to-speech-flow';

type Language = 'en' | 'sw' | 'fr' | 'es' | 'hi' | 'de';

type ReaderAssistantProps = {
  articleContent: string;
  articleTitle: string;
};

export function ReaderAssistant({
  articleContent,
  articleTitle,
}: ReaderAssistantProps) {
  const [activeTool, setActiveTool] = useState<
    'summary' | 'explain' | 'translate' | 'tts' | null
  >(null);
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('en');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { toast } = useToast();

  const handleSummarize = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const { summary } = await summarizeArticle({ content: articleContent, language: selectedLanguage });
      setResult(summary);
    } catch (e) {
      console.error(e);
      toast({
        title: 'Error',
        description: 'Could not generate summary.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplain = useCallback(async () => {
    const selection = window.getSelection()?.toString().trim();
    if (!selection) {
      toast({
        title: 'No Text Selected',
        description: 'Please select a piece of text on the page to explain.',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);
    try {
      const { explanation } = await explainSelection({
        selection,
        context: articleContent,
        language: selectedLanguage,
      });
      setResult(explanation);
    } catch (e) {
      console.error(e);
      toast({
        title: 'Error',
        description: 'Could not generate explanation.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }, [articleContent, selectedLanguage, toast]);

  const handleTranslate = async () => {
    if (selectedLanguage === 'en') {
      setResult(articleContent);
      return;
    }
    setIsLoading(true);
    setResult(null);
    try {
      const { translations } = await translateContentToMultipleLanguages({
        content: articleContent,
        targetLanguages: [selectedLanguage],
      });
      setResult(translations[selectedLanguage]);
    } catch (e) {
      console.error(e);
      toast({
        title: 'Error',
        description: 'Could not translate content.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTts = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      // Use a smaller chunk of text for TTS to avoid hitting limits.
      const textToSpeak = articleContent.substring(0, 1000);
      const { audio } = await textToSpeech({ text: textToSpeak });
      if (audioRef.current) {
        audioRef.current.src = audio;
        audioRef.current.play();
        setIsSpeaking(true);
      }
    } catch (e) {
      console.error(e);
      toast({
        title: 'Error',
        description: 'Could not generate audio.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlayback = () => {
    if (audioRef.current) {
      if (isSpeaking) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsSpeaking(!isSpeaking);
    }
  };
  
  useEffect(() => {
    const audio = audioRef.current;
    const handleEnd = () => setIsSpeaking(false);
    audio?.addEventListener('ended', handleEnd);
    return () => {
      audio?.removeEventListener('ended', handleEnd);
    }
  }, []);

  const renderToolContent = () => {
    const languageSelector = (
        <Select
            onValueChange={(value: Language) => setSelectedLanguage(value)}
            defaultValue={selectedLanguage}
        >
            <SelectTrigger>
            <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="sw">Swahili</SelectItem>
            <SelectItem value="fr">French</SelectItem>
            <SelectItem value="es">Spanish</SelectItem>
            <SelectItem value="hi">Hindi</SelectItem>
            <SelectItem value="de">German</SelectItem>
            </SelectContent>
        </Select>
    );

    switch (activeTool) {
      case 'summary':
        return (
          <div className="space-y-4">
            {languageSelector}
            <Button
              onClick={handleSummarize}
              disabled={isLoading}
              className="w-full"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Summary
            </Button>
            {result && (
              <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: result }}
              />
            )}
          </div>
        );
      case 'explain':
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Select any text on the page, then click the button below.
            </p>
            {languageSelector}
            <Button
              onClick={handleExplain}
              disabled={isLoading}
              className="w-full"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              <ScanText className="mr-2 h-4 w-4" />
              Explain Selected Text
            </Button>
            {result && (
              <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: result }}
              />
            )}
          </div>
        );
      case 'translate':
        return (
          <div className="space-y-4">
            {languageSelector}
            <Button
              onClick={handleTranslate}
              disabled={isLoading}
              className="w-full"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Translate
            </Button>
            {result && (
              <div
                className="prose prose-sm dark:prose-invert max-w-none max-h-60 overflow-y-auto"
                dangerouslySetInnerHTML={{ __html: result }}
              />
            )}
          </div>
        );
        case 'tts':
          return (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Listen to the beginning of this article.
              </p>
              <div className="flex items-center gap-4">
                <Button
                  onClick={handleTts}
                  disabled={isLoading || isSpeaking}
                  className="w-full"
                >
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Generate Audio
                </Button>
                {audioRef.current?.src && (
                  <Button onClick={togglePlayback} variant="outline" size="icon">
                    {isSpeaking ? <Pause /> : <Play />}
                  </Button>
                )}
              </div>
            </div>
          );
      default:
        return null;
    }
  };

  const closePanel = () => {
    setActiveTool(null);
    setResult(null);
    if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setIsSpeaking(false);
    }
  };

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          <CardTitle className="font-headline text-lg">
            Reader Assistant
          </CardTitle>
        </div>
        {activeTool && (
          <Button variant="ghost" size="icon" onClick={closePanel}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {activeTool ? (
          renderToolContent()
        ) : (
          <div className="grid grid-cols-2 gap-2 text-center">
            <Button
              variant="outline"
              className="flex-col h-20"
              onClick={() => setActiveTool('summary')}
            >
              <Book className="h-6 w-6 mb-1" />
              Summarize
            </Button>
            <Button
              variant="outline"
              className="flex-col h-20"
              onClick={() => setActiveTool('explain')}
            >
              <Type className="h-6 w-6 mb-1" />
              Explain
            </Button>
            <Button
              variant="outline"
              className="flex-col h-20"
              onClick={() => setActiveTool('translate')}
            >
              <Languages className="h-6 w-6 mb-1" />
              Translate
            </Button>
            <Button
              variant="outline"
              className="flex-col h-20"
              onClick={() => setActiveTool('tts')}
            >
              <Volume2 className="h-6 w-6 mb-1" />
              Listen
            </Button>
          </div>
        )}
        <audio ref={audioRef} className="hidden" />
      </CardContent>
    </Card>
  );
}
