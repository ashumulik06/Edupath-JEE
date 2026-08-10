import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/integrations/supabase/client';
import { Link, useNavigate } from 'react-router-dom';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import {
  TrendingUp, BookOpen, Flame, Target, Brain, ArrowRight,
  BarChart3, CheckCircle, AlertCircle
} from 'lucide-react';

interface Profile {
  name: string | null;
  quiz_completed: boolean | null;
  daily_study_hours: number | null;
}

interface SubjectScore {
  subject: string;
  score: number;
  total_questions: number;
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [quizResults, setQuizResults] = useState<SubjectScore[]>([]);
  const [todayTasks, setTodayTasks] = useState<any[]>([]);
  const [habits, setHabits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    loadData();
  }, [user]);

  async function loadData() {
    if (!user) return;
    const today = new Date().toISOString().split('T')[0];

    const [profileRes, quizRes, tasksRes, habitsRes] = await Promise.all([
      supabase.from('profiles').select('name, quiz_completed, daily_study_hours').eq('user_id', user.id).single(),
      supabase.from('quiz_results').select('subject, score, total_questions').eq('user_id', user.id),
      supabase.from('study_plans').select('*').eq('user_id', user.id).eq('scheduled_date', today),
      supabase.from('habits').select('*').eq('user_id', user.id),
    ]);

    setProfile(profileRes.data);
    setQuizResults(quizRes.data || []);
    setTodayTasks(tasksRes.data || []);
    setHabits(habitsRes.data || []);
    setLoading(false);
  }

  const toggleTask = async (id: string, completed: boolean) => {
    await supabase.from('study_plans').update({ completed: !completed }).eq('id', id);
    loadData();
  };

  const quizDone = profile?.quiz_completed;
  const totalScore = quizResults.reduce((s, q) => s + q.score, 0);
  const totalQ = quizResults.reduce((s, q) => s + q.total_questions, 0);
  const completedTasks = todayTasks.filter(t => t.completed).length;

  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-heading font-bold">
            Welcome back, <span className="text-gradient">{profile?.name || 'Student'}</span>
          </h1>
          <p className="text-muted-foreground mt-1">Here's your learning overview</p>
        </div>

        {/* Quiz CTA if not done */}
        {!quizDone && (
          <div className="glass rounded-xl p-6 border-accent/30 shadow-glow">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl gradient-accent flex items-center justify-center">
                <Brain className="h-6 w-6 text-accent-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-lg">Complete Your Diagnostic Quiz</h3>
                <p className="text-muted-foreground text-sm">Take the quiz to unlock personalized study plans and analytics</p>
              </div>
              <Button onClick={() => navigate('/diagnostic-quiz')}>
                Take Quiz <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={Target}
            label="Quiz Score"
            value={quizDone ? `${totalScore}/${totalQ}` : '—'}
            sub={quizDone ? `${Math.round((totalScore / totalQ) * 100)}% accuracy` : 'Complete quiz first'}
            color="text-primary"
          />
          <StatCard
            icon={CheckCircle}
            label="Today's Tasks"
            value={`${completedTasks}/${todayTasks.length}`}
            sub={todayTasks.length > 0 ? `${Math.round((completedTasks / todayTasks.length) * 100)}% done` : 'No tasks today'}
            color="text-accent"
          />
          <StatCard
            icon={Flame}
            label="Active Habits"
            value={habits.length.toString()}
            sub={habits.length > 0 ? `Best streak: ${Math.max(...habits.map(h => h.streak || 0))} days` : 'Add habits to track'}
            color="text-destructive"
          />
          <StatCard
            icon={TrendingUp}
            label="Study Hours"
            value={`${profile?.daily_study_hours || 0}h`}
            sub="daily target"
            color="text-physics"
          />
        </div>

        {/* Subject Performance */}
        {quizDone && quizResults.length > 0 && (
          <div className="glass rounded-xl p-6">
            <h2 className="text-lg font-heading font-semibold mb-4">Subject Performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quizResults.map(q => {
                const pct = Math.round((q.score / q.total_questions) * 100);
                const color = q.subject === 'Physics' ? 'bg-physics' : q.subject === 'Chemistry' ? 'bg-primary' : 'bg-accent';
                return (
                  <div key={q.subject} className="bg-muted/30 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-sm">{q.subject}</span>
                      <span className={`text-sm font-bold ${pct >= 80 ? 'text-primary' : pct >= 50 ? 'text-accent' : 'text-destructive'}`}>
                        {pct}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${pct}%` }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{q.score}/{q.total_questions} correct</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Today's Tasks */}
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-heading font-semibold">Today's Study Plan</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/planner">View all <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          {todayTasks.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>{quizDone ? 'No tasks scheduled for today' : 'Complete the diagnostic quiz to generate your study plan'}</p>
            </div>
          ) : (
            <div className="space-y-2">
              {todayTasks.slice(0, 5).map(task => (
                <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <button
                    onClick={() => toggleTask(task.id, task.completed)}
                    className={`h-5 w-5 rounded border-2 flex items-center justify-center transition-colors ${
                      task.completed ? 'bg-primary border-primary' : 'border-muted-foreground'
                    }`}
                  >
                    {task.completed && <CheckCircle className="h-3 w-3 text-primary-foreground" />}
                  </button>
                  <div className="flex-1">
                    <span className={`text-sm ${task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                      {task.task_title}
                    </span>
                    <span className="text-xs text-muted-foreground ml-2">{task.subject}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { to: '/learning', icon: BookOpen, label: 'Study Now', color: 'border-primary/30 hover:border-primary/60' },
            { to: '/tests', icon: BarChart3, label: 'Take Test', color: 'border-accent/30 hover:border-accent/60' },
            { to: '/habits', icon: Flame, label: 'Log Habits', color: 'border-destructive/30 hover:border-destructive/60' },
            { to: '/assistant', icon: Brain, label: 'Ask AI', color: 'border-physics/30 hover:border-physics/60' },
          ].map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`glass rounded-xl p-4 text-center border ${item.color} transition-all hover:scale-[1.02]`}
            >
              <item.icon className="h-6 w-6 mx-auto mb-2 text-foreground" />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

function StatCard({ icon: Icon, label, value, sub, color }: {
  icon: any; label: string; value: string; sub: string; color: string;
}) {
  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <Icon className={`h-5 w-5 ${color}`} />
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <div className="text-2xl font-heading font-bold">{value}</div>
      <p className="text-xs text-muted-foreground mt-1">{sub}</p>
    </div>
  );
}
