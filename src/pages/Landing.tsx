import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookOpen, Brain, Target, TrendingUp, Zap, BarChart3, ArrowRight } from 'lucide-react';

const features = [
  { icon: Brain, title: 'AI-Powered Analysis', desc: 'Smart diagnostics identify your weak areas instantly', color: 'text-primary' },
  { icon: Target, title: 'Personalized Plans', desc: 'Custom study schedules based on your performance', color: 'text-accent' },
  { icon: TrendingUp, title: 'Progress Tracking', desc: 'Real-time analytics to monitor your growth', color: 'text-physics' },
  { icon: Zap, title: 'Habit Builder', desc: 'Build consistency with streaks and daily tracking', color: 'text-primary' },
  { icon: BarChart3, title: 'Mock Tests', desc: 'JEE-pattern tests with detailed analysis', color: 'text-accent' },
  { icon: BookOpen, title: 'Structured Learning', desc: 'Chapter-wise notes, videos, and practice', color: 'text-physics' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-hero flex items-center justify-center">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-heading font-bold text-foreground">EduPath JEE</span>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" asChild><Link to="/auth">Log in</Link></Button>
            <Button asChild><Link to="/auth?mode=signup">Get Started</Link></Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium">
            ✨ Your JEE Success Starts Here
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight">
            Master JEE with{' '}
            <span className="text-gradient">Personalized</span>{' '}
            Learning
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            AI-powered study plans, real-time performance tracking, and habit building — everything you need to crack JEE in one platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6 shadow-glow animate-pulse-glow" asChild>
              <Link to="/auth?mode=signup">
                Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6" asChild>
              <Link to="/auth">I have an account</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
            Everything You Need to <span className="text-gradient">Succeed</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            A complete ecosystem designed to take you from preparation to selection.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((f, i) => (
              <div
                key={i}
                className="glass rounded-xl p-6 hover:border-primary/40 transition-all duration-300 group animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <f.icon className={`h-10 w-10 ${f.color} mb-4 group-hover:scale-110 transition-transform`} />
                <h3 className="text-lg font-heading font-semibold mb-2 text-foreground">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <div className="glass rounded-2xl p-12 shadow-glow">
            <h2 className="text-3xl font-heading font-bold mb-4">Ready to crack JEE?</h2>
            <p className="text-muted-foreground mb-8">Join thousands of aspirants already using EduPath JEE to ace their exams.</p>
            <Button size="lg" className="px-10 py-6 text-lg" asChild>
              <Link to="/auth?mode=signup">Create Free Account <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>© 2026 EduPath JEE. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
