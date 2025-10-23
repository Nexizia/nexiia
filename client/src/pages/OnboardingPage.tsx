import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate('/assessment');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-muted-foreground">Step {step} of 3</div>
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-2 w-12 rounded-full ${
                    i <= step ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
          <CardTitle className="text-2xl">
            {step === 1 && 'Welcome to VirtuFutura'}
            {step === 2 && 'Your Philosophical Journey'}
            {step === 3 && 'Ready to Begin'}
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Let\'s get you started on your path to self-mastery'}
            {step === 2 && 'Discover how philosophy can transform your life'}
            {step === 3 && 'Complete a brief assessment to personalize your experience'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-muted-foreground">
                VirtuFutura is your personal AI-powered philosophical companion. We help you:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Explore timeless philosophical wisdom tailored to your life</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Develop practical tools for navigating modern challenges</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Connect with a community of thoughtful individuals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Track your growth and celebrate your progress</span>
                </li>
              </ul>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Your journey will include:
              </p>
              <div className="grid gap-4">
                <div className="p-4 rounded-lg border">
                  <h3 className="font-semibold mb-2">Personalized Learning Paths</h3>
                  <p className="text-sm text-muted-foreground">
                    Structured courses in Stoicism, Existentialism, Buddhism, and more
                  </p>
                </div>
                <div className="p-4 rounded-lg border">
                  <h3 className="font-semibold mb-2">AI Philosophical Assistant</h3>
                  <p className="text-sm text-muted-foreground">
                    Have meaningful conversations and get personalized guidance
                  </p>
                </div>
                <div className="p-4 rounded-lg border">
                  <h3 className="font-semibold mb-2">Practical Tools & Exercises</h3>
                  <p className="text-sm text-muted-foreground">
                    Daily reflections, journaling prompts, and mindful practices
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 text-center">
              <p className="text-lg">
                Before we begin, we'd like to understand your philosophical alignment
                and personal goals.
              </p>
              <p className="text-muted-foreground">
                This brief assessment (5-10 minutes) will help us personalize your
                learning experience and recommend the best paths for you.
              </p>
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">
                  Your responses are private and can be updated anytime
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button onClick={handleNext} className="gap-2">
              {step === 3 ? 'Start Assessment' : 'Next'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
