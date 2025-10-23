import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Label } from '@/components/ui/Label';

// Simplified assessment for MVP
const questions = [
  {
    id: 1,
    question: 'What aspect of life do you most want to improve?',
    options: [
      { value: 'emotional', label: 'Emotional resilience', alignment: { stoicism: 20, buddhism: 15 } },
      { value: 'meaning', label: 'Finding meaning and purpose', alignment: { existentialism: 20, humanism: 10 } },
      { value: 'relationships', label: 'Relationships and connection', alignment: { humanism: 20, epicureanism: 15 } },
      { value: 'productivity', label: 'Productivity and effectiveness', alignment: { pragmatism: 20, stoicism: 10 } },
    ],
  },
  {
    id: 2,
    question: 'How do you typically respond to challenges?',
    options: [
      { value: 'accept', label: 'Accept and adapt', alignment: { stoicism: 20, buddhism: 15 } },
      { value: 'analyze', label: 'Analyze and plan', alignment: { pragmatism: 20, humanism: 10 } },
      { value: 'question', label: 'Question the deeper meaning', alignment: { existentialism: 20 } },
      { value: 'seek', label: 'Seek support from others', alignment: { epicureanism: 15, humanism: 15 } },
    ],
  },
  {
    id: 3,
    question: 'What brings you the most satisfaction?',
    options: [
      { value: 'growth', label: 'Personal growth and self-improvement', alignment: { stoicism: 15, existentialism: 15 } },
      { value: 'helping', label: 'Helping others', alignment: { humanism: 20, buddhism: 15 } },
      { value: 'achievement', label: 'Achieving goals', alignment: { pragmatism: 20, stoicism: 10 } },
      { value: 'peace', label: 'Inner peace and contentment', alignment: { buddhism: 20, epicureanism: 15 } },
    ],
  },
];

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [scores, setScores] = useState({
    stoicism: 0,
    existentialism: 0,
    epicureanism: 0,
    buddhism: 0,
    humanism: 0,
    pragmatism: 0,
  });

  const handleAnswer = (value: string) => {
    const question = questions[currentQuestion];
    const option = question.options.find((opt) => opt.value === value);

    if (option) {
      // Update scores
      const newScores = { ...scores };
      Object.entries(option.alignment).forEach(([key, val]) => {
        newScores[key as keyof typeof scores] += val;
      });
      setScores(newScores);
    }

    setAnswers({ ...answers, [question.id]: value });

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Assessment complete - navigate to dashboard
      // In a real app, you would save the scores to the backend
      navigate('/dashboard');
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="mb-4">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <CardTitle className="text-2xl">{questions[currentQuestion].question}</CardTitle>
          <CardDescription>Select the option that best describes you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {questions[currentQuestion].options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(option.value)}
              className="w-full p-4 text-left rounded-lg border hover:border-primary hover:bg-muted/50 transition-all"
            >
              <div className="font-medium">{option.label}</div>
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
