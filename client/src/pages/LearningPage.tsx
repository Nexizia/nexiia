import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Progress } from '@/components/ui/Progress';
import { BookOpen, Clock, Target } from 'lucide-react';

// Mock data for MVP
const learningPaths = [
  {
    id: '1',
    title: 'Introduction to Stoicism',
    description: 'Master the art of self-control, resilience, and inner peace through Stoic philosophy.',
    philosophy: 'Stoicism',
    difficulty: 'Beginner',
    estimatedDuration: 30,
    modules: 12,
    progress: 65,
  },
  {
    id: '2',
    title: 'Existentialist Foundations',
    description: 'Explore freedom, authenticity, and the creation of meaning in your life.',
    philosophy: 'Existentialism',
    difficulty: 'Intermediate',
    estimatedDuration: 45,
    modules: 15,
    progress: 30,
  },
  {
    id: '3',
    title: 'Buddhist Mindfulness',
    description: 'Cultivate awareness, compassion, and presence through Buddhist practices.',
    philosophy: 'Buddhism',
    difficulty: 'Beginner',
    estimatedDuration: 30,
    modules: 10,
    progress: 0,
  },
  {
    id: '4',
    title: 'Epicurean Wisdom',
    description: 'Discover the art of finding joy in simple pleasures and living well.',
    philosophy: 'Epicureanism',
    difficulty: 'Beginner',
    estimatedDuration: 21,
    modules: 8,
    progress: 0,
  },
  {
    id: '5',
    title: 'Pragmatic Philosophy',
    description: 'Learn to solve real-world problems with practical philosophical tools.',
    philosophy: 'Pragmatism',
    difficulty: 'Intermediate',
    estimatedDuration: 35,
    modules: 14,
    progress: 0,
  },
  {
    id: '6',
    title: 'Humanist Values',
    description: 'Explore human dignity, reason, and the pursuit of human flourishing.',
    philosophy: 'Humanism',
    difficulty: 'Beginner',
    estimatedDuration: 28,
    modules: 11,
    progress: 0,
  },
];

export default function LearningPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Learning Paths</h1>
        <p className="text-muted-foreground">
          Explore structured journeys through different philosophical traditions
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {learningPaths.map((path) => (
          <Card key={path.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                  {path.philosophy}
                </span>
                <span className="text-xs text-muted-foreground">{path.difficulty}</span>
              </div>
              <CardTitle>{path.title}</CardTitle>
              <CardDescription>{path.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4" />
                  <span>{path.modules} modules</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{path.estimatedDuration} days</span>
                </div>
                {path.progress > 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span className="text-muted-foreground">{path.progress}%</span>
                    </div>
                    <Progress value={path.progress} />
                  </div>
                )}
              </div>
              <Button className="w-full">
                {path.progress > 0 ? 'Continue' : 'Start Learning'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
