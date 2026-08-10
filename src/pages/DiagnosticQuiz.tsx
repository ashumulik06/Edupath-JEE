import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/integrations/supabase/client';
import { diagnosticQuestions, QuizQuestion } from '@/lib/quiz-data';
import { generateStudyPlan } from '@/lib/study-plan-generator';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Brain, CheckCircle, Clock, SkipForward } from 'lucide-react';

export default function DiagnosticQuiz() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const question = diagnosticQuestions[currentQ];

  const handleAnswer = (optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [question.id]: optionIndex }));
  };

  const handleSkipQuiz = async () => {
    navigate('/dashboard');
  };

  const handleSubmit = async () => {
    if (!user) return;
    setLoading(true);

    try {
      // Calculate scores per subject
      const subjects = ['Physics', 'Chemistry', 'Mathematics'] as const;
      const scores = subjects.map(subject => {
        const subjectQs = diagnosticQuestions.filter(q => q.subject === subject);
        const correct = subjectQs.filter(q => answers[q.id] === q.correct).length;
        return { subject, score: correct, total: subjectQs.length, percentage: (correct / subjectQs.length) * 100 };
      });

      // Store quiz results
      for (const s of scores) {
        await supabase.from('quiz_results').insert({
          user_id: user.id,
          subject: s.subject,
          score: s.score,
          total_questions: s.total,
          difficulty: 'Mixed',
          answers: diagnosticQuestions.filter(q => q.subject === s.subject).map(q => ({
            question_id: q.id,
            selected: answers[q.id] ?? -1,
            correct: q.correct,
            is_correct: answers[q.id] === q.correct,
          })),
        });
      }

      // Get profile for study hours
      const { data: profile } = await supabase.from('profiles').select('daily_study_hours').eq('user_id', user.id).single();
      const hours = profile?.daily_study_hours || 6;

      // Generate and store study plan
      const tasks = generateStudyPlan(scores, hours);
      for (const task of tasks) {
        await supabase.from('study_plans').insert({
          user_id: user.id,
          ...task,
        });
      }

      // Store performance
      for (const s of scores) {
        const tag = s.percentage >= 80 ? 'Strong' : s.percentage >= 50 ? 'Average' : 'Weak';
        await supabase.from('performance').insert({
          user_id: user.id,
          subject: s.subject,
          chapter: 'Diagnostic',
          score: s.score,
          total: s.total,
          accuracy: s.percentage,
          strength_tag: tag as any,
        });
      }

      // Mark quiz completed
      await supabase.from('profiles').update({ quiz_completed: true }).eq('user_id', user.id);

      setSubmitted(true);
      toast({ title: 'Quiz completed!', description: 'Your personalized study plan is ready.' });
    } catch (err: any) {
      console.error('Quiz submission error:', err);
      toast({ title: 'Error', description: 'Failed to submit quiz. Please try again.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    const subjects = ['Physics', 'Chemistry', 'Mathematics'];
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="w-full max-w-lg glass rounded-2xl p-8 text-center animate-fade-in">
          <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-2xl font-heading font-bold mb-2">Diagnostic Complete!</h1>
          <p className="text-muted-foreground mb-6">Here's your performance summary:</p>
          <div className="space-y-3 mb-8">
            {subjects.map(sub => {
              const qs = diagnosticQuestions.filter(q => q.subject === sub);
              const correct = qs.filter(q => answers[q.id] === q.correct).length;
              const pct = (correct / qs.length) * 100;
              return (
                <div key={sub} className="flex items-center justify-between bg-muted/50 rounded-lg p-3">
                  <span className="font-medium">{sub}</span>
                  <span className={`font-bold ${pct >= 80 ? 'text-primary' : pct >= 50 ? 'text-accent' : 'text-destructive'}`}>
                    {correct}/{qs.length} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
          <Button size="lg" className="w-full" onClick={() => navigate('/dashboard')}>
            Go to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground font-medium">Diagnostic Quiz</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{currentQ + 1} / {diagnosticQuestions.length}</span>
            <Button variant="ghost" size="sm" onClick={handleSkipQuiz}>
              <SkipForward className="h-4 w-4 mr-1" /> Skip Quiz
            </Button>
          </div>
        </div>

        <div className="w-full bg-muted rounded-full h-2 mb-8">
          <div className="gradient-hero h-2 rounded-full transition-all" style={{ width: `${((currentQ + 1) / diagnosticQuestions.length) * 100}%` }} />
        </div>

        <div className="glass rounded-2xl p-8 animate-fade-in" key={currentQ}>
          <div className="flex items-center gap-2 mb-4">
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
              question.subject === 'Physics' ? 'bg-physics/20 text-physics' :
              question.subject === 'Chemistry' ? 'bg-primary/20 text-primary' :
              'bg-accent/20 text-accent'
            }`}>
              {question.subject}
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">{question.difficulty}</span>
          </div>

          <h2 className="text-lg font-heading font-semibold mb-6">{question.question}</h2>

          <div className="space-y-3">
            {question.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  answers[question.id] === i
                    ? 'border-primary bg-primary/10 text-foreground'
                    : 'border-border bg-muted/30 text-foreground hover:border-primary/40'
                }`}
              >
                <span className="font-medium mr-3 text-muted-foreground">{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between mt-6">
          <Button variant="ghost" onClick={() => setCurrentQ(c => c - 1)} disabled={currentQ === 0}>
            Previous
          </Button>
          {currentQ < diagnosticQuestions.length - 1 ? (
            <Button onClick={() => setCurrentQ(c => c + 1)} disabled={answers[question.id] === undefined}>
              Next
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={loading || Object.keys(answers).length < diagnosticQuestions.length}>
              {loading ? 'Analyzing...' : 'Submit Quiz'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
