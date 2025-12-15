'use client';

import { useState, useMemo } from 'react';
import type { QuizQuestion } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle2, XCircle, Award, RefreshCw } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

type QuizProps = {
  quizData: QuizQuestion[];
  articleId: string;
};

type ScoreCategory = 'low' | 'medium' | 'high';

export function Quiz({ quizData, articleId }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = quizData[currentQuestionIndex];
  const progress = useMemo(() => {
    return ((currentQuestionIndex + (isFinished ? 1 : 0)) / quizData.length) * 100;
  }, [currentQuestionIndex, isFinished, quizData.length]);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: answer,
    }));
  };

  const getScoreCategory = (finalScore: number): ScoreCategory => {
    const percentage = (finalScore / quizData.length) * 100;
    if (percentage < 50) return 'low';
    if (percentage < 80) return 'medium';
    return 'high';
  }

  const handleNext = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateScore();
    }
  };

  const calculateScore = () => {
    let correctAnswers = 0;
    quizData.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    setIsFinished(true);
    // In a real app, you would save this score to the user's profile
    console.log(`Quiz for article ${articleId} finished. Score: ${correctAnswers}/${quizData.length}. Category: ${getScoreCategory(correctAnswers)}`);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsFinished(false);
    setScore(0);
  };
  
  if (!quizData || quizData.length === 0) {
    return null;
  }

  const scoreCategory = getScoreCategory(score);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Award className="h-6 w-6 text-primary"/>
            Knowledge Check
        </CardTitle>
        <CardDescription>Test your understanding of the material.</CardDescription>
        <Progress value={progress} className="mt-2" />
      </CardHeader>

      {!isFinished ? (
        <>
          <CardContent>
            <p className="font-semibold text-lg mb-4">
              {currentQuestionIndex + 1}. {currentQuestion.question}
            </p>
            <RadioGroup onValueChange={handleAnswerSelect} value={selectedAnswers[currentQuestionIndex]}>
              {currentQuestion.options.map((option) => (
                <div key={option} className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted/50">
                  <RadioGroupItem value={option} id={option} />
                  <Label htmlFor={option} className="flex-1 cursor-pointer">{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
          <CardFooter>
            <Button onClick={handleNext} disabled={!selectedAnswers[currentQuestionIndex]} className="ml-auto">
              {currentQuestionIndex < quizData.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
          </CardFooter>
        </>
      ) : (
        <CardContent>
          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">Quiz Complete!</h3>
            <p className="text-2xl font-bold text-primary mb-4">
              Your Score: {score} / {quizData.length}
            </p>
            <p className={`font-semibold capitalize p-2 rounded-md ${scoreCategory === 'high' ? 'bg-green-100 text-green-800' : scoreCategory === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
              Your knowledge level is {scoreCategory}.
            </p>
          </div>
          <div className="space-y-4 my-6">
            {quizData.map((question, index) => (
              <div key={index} className="p-3 border rounded-md">
                <p className="font-semibold">{question.question}</p>
                <p className={`flex items-center gap-2 mt-2 text-sm ${
                    selectedAnswers[index] === question.correctAnswer ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedAnswers[index] === question.correctAnswer ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                  Your answer: {selectedAnswers[index] || 'Not answered'}
                </p>
                {selectedAnswers[index] !== question.correctAnswer && (
                  <p className="flex items-center gap-2 mt-1 text-sm text-green-600">
                    <CheckCircle2 className="h-4 w-4" />
                    Correct answer: {question.correctAnswer}
                  </p>
                )}
              </div>
            ))}
          </div>
            <Button onClick={handleRestart} className="w-full">
                <RefreshCw className="mr-2 h-4 w-4"/>
                Restart Quiz
            </Button>
        </CardContent>
      )}
    </Card>
  );
}
