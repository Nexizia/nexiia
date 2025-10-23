import { Link } from 'react-router-dom';
import { Brain, BookOpen, Users, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Brain className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            VirtuFutura
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your AI-powered philosophical companion for personal growth and self-mastery
          </p>
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
            Discover and apply timeless wisdom to navigate modern life's complexities.
            Connect with like-minded individuals and achieve genuine fulfillment.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="gap-2">
                Start Your Journey <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            What VirtuFutura Offers
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Brain className="h-12 w-12 text-primary mb-4" />
                <CardTitle>AI Philosophical Assistant</CardTitle>
                <CardDescription>
                  Engage in meaningful conversations with an AI trained in various philosophical traditions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Personalized philosophical guidance</li>
                  <li>• Context-aware responses</li>
                  <li>• Practical wisdom application</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BookOpen className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Learning Paths</CardTitle>
                <CardDescription>
                  Structured journeys through different philosophical schools of thought
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Stoicism, Existentialism, Buddhism</li>
                  <li>• Interactive exercises</li>
                  <li>• Progress tracking</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Community</CardTitle>
                <CardDescription>
                  Connect with a community of individuals on the path to self-mastery
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Discussion forums</li>
                  <li>• Study groups</li>
                  <li>• Community challenges</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Philosophical Approaches */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Explore Philosophical Wisdom
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Stoicism', desc: 'Master self-control and resilience' },
              { name: 'Existentialism', desc: 'Create meaning and live authentically' },
              { name: 'Epicureanism', desc: 'Find joy in simple pleasures' },
              { name: 'Buddhism', desc: 'Cultivate mindfulness and compassion' },
              { name: 'Humanism', desc: 'Celebrate human dignity and reason' },
              { name: 'Pragmatism', desc: 'Focus on practical problem-solving' },
            ].map((philosophy) => (
              <Card key={philosophy.name} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{philosophy.name}</CardTitle>
                  <CardDescription>{philosophy.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <Sparkles className="h-12 w-12 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Begin Your Philosophical Journey Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of individuals on the path to self-mastery and genuine fulfillment
          </p>
          <Link to="/signup">
            <Button size="lg" variant="secondary" className="gap-2">
              Create Free Account <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
