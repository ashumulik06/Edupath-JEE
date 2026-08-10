import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/integrations/supabase/client';
import AppLayout from '@/components/AppLayout';
import { TrendingUp, Target, Zap, BookOpen, Calendar } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--destructive))', 'hsl(var(--physics))'];

export default function Analytics() {
  const { user } = useAuth();
  const [performance, setPerformance] = useState<any[]>([]);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [quizResults, setQuizResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    loadData();
  }, [user]);

  async function loadData() {
    if (!user) return;
    const [perfRes, testRes, quizRes] = await Promise.all([
      supabase.from('performance').select('*').eq('user_id', user.id),
      supabase.from('test_results').select('*').eq('user_id', user.id).order('created_at', { ascending: true }),
      supabase.from('quiz_results').select('*').eq('user_id', user.id).order('created_at', { ascending: true }),
    ]);
    setPerformance(perfRes.data || []);
    setTestResults(testRes.data || []);
    setQuizResults(quizRes.data || []);
    setLoading(false);
  }

  // Subject-wise accuracy for radar chart
  const subjectAccuracy = ['Physics', 'Chemistry', 'Mathematics'].map(sub => {
    const entries = performance.filter(p => p.subject === sub);
    const avg = entries.length > 0 ? Math.round(entries.reduce((s, e) => s + (e.accuracy || 0), 0) / entries.length) : 0;
    return { subject: sub, accuracy: avg };
  });

  // Test score trend over time
  const testTrend = testResults.map((t, i) => ({
    test: `Test ${i + 1}`,
    score: Math.round((t.score / t.total_marks) * 100),
    date: new Date(t.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
  }));

  // Chapter-wise strength breakdown
  const chapterStrength = performance.map(p => ({
    chapter: p.chapter,
    subject: p.subject,
    accuracy: p.accuracy || 0,
    tag: p.strength_tag,
  }));

  const weakAreas = chapterStrength.filter(c => c.tag === 'Weak');
  const strongAreas = chapterStrength.filter(c => c.tag === 'Strong');

  // Subject distribution pie
  const subjectDistribution = ['Physics', 'Chemistry', 'Mathematics'].map((sub, i) => {
    const count = quizResults.filter(q => q.subject === sub).length + testResults.filter(t => t.subject === sub).length;
    return { name: sub, value: count || 1, fill: COLORS[i] };
  });

  // Quiz score trend
  const quizTrend = quizResults.map((q, i) => ({
    quiz: `Q${i + 1}`,
    score: Math.round((q.score / q.total_questions) * 100),
    subject: q.subject,
  }));

  if (loading) {
    return <AppLayout><div className="flex items-center justify-center h-64"><div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" /></div></AppLayout>;
  }

  const hasData = performance.length > 0 || testResults.length > 0 || quizResults.length > 0;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-heading font-bold">Performance Analytics</h1>
          <p className="text-muted-foreground mt-1">Track your progress across subjects and tests</p>
        </div>

        {!hasData ? (
          <div className="glass rounded-xl p-12 text-center">
            <TrendingUp className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="font-heading font-semibold text-lg mb-2">No Analytics Data Yet</h3>
            <p className="text-muted-foreground">Complete quizzes and tests to see your performance analytics here.</p>
          </div>
        ) : (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <SummaryCard icon={Target} label="Avg Accuracy" value={`${subjectAccuracy.length > 0 ? Math.round(subjectAccuracy.reduce((s, a) => s + a.accuracy, 0) / subjectAccuracy.length) : 0}%`} color="text-primary" />
              <SummaryCard icon={BookOpen} label="Chapters Practiced" value={performance.length.toString()} color="text-accent" />
              <SummaryCard icon={Zap} label="Tests Taken" value={testResults.length.toString()} color="text-physics" />
              <SummaryCard icon={Calendar} label="Quizzes Completed" value={quizResults.length.toString()} color="text-destructive" />
            </div>

            {/* Radar Chart - Subject Mastery */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-lg font-heading font-semibold mb-4">Subject Mastery Radar</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={subjectAccuracy}>
                    <PolarGrid stroke="hsl(var(--border))" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} />
                    <Radar name="Accuracy" dataKey="accuracy" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Test Score Trend */}
              {testTrend.length > 0 && (
                <div className="glass rounded-xl p-6">
                  <h2 className="text-lg font-heading font-semibold mb-4">Test Score Trend</h2>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={testTrend}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                        <YAxis domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                        <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                        <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: 'hsl(var(--primary))' }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Subject Distribution */}
              <div className="glass rounded-xl p-6">
                <h2 className="text-lg font-heading font-semibold mb-4">Practice Distribution</h2>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={subjectDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={5} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {subjectDistribution.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Quiz Score Trend */}
            {quizTrend.length > 0 && (
              <div className="glass rounded-xl p-6">
                <h2 className="text-lg font-heading font-semibold mb-4">Quiz Performance Over Time</h2>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={quizTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="quiz" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                      <YAxis domain={[0, 100]} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} />
                      <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                      <Bar dataKey="score" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Chapter Strength Table */}
            {chapterStrength.length > 0 && (
              <div className="glass rounded-xl p-6">
                <h2 className="text-lg font-heading font-semibold mb-4">Chapter-wise Analysis</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-2 text-muted-foreground font-medium">Chapter</th>
                        <th className="text-left py-3 px-2 text-muted-foreground font-medium">Subject</th>
                        <th className="text-left py-3 px-2 text-muted-foreground font-medium">Accuracy</th>
                        <th className="text-left py-3 px-2 text-muted-foreground font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {chapterStrength.map((ch, i) => (
                        <tr key={i} className="border-b border-border/50">
                          <td className="py-3 px-2 font-medium">{ch.chapter}</td>
                          <td className="py-3 px-2 text-muted-foreground">{ch.subject}</td>
                          <td className="py-3 px-2">
                            <div className="flex items-center gap-2">
                              <div className="w-20 bg-muted rounded-full h-2">
                                <div className={`h-2 rounded-full ${ch.accuracy >= 80 ? 'bg-primary' : ch.accuracy >= 50 ? 'bg-accent' : 'bg-destructive'}`} style={{ width: `${ch.accuracy}%` }} />
                              </div>
                              <span className="text-xs">{ch.accuracy}%</span>
                            </div>
                          </td>
                          <td className="py-3 px-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              ch.tag === 'Strong' ? 'bg-primary/10 text-primary' :
                              ch.tag === 'Weak' ? 'bg-destructive/10 text-destructive' :
                              'bg-accent/10 text-accent'
                            }`}>{ch.tag}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Weak/Strong Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass rounded-xl p-6">
                <h3 className="font-heading font-semibold text-destructive mb-3">⚠️ Weak Areas ({weakAreas.length})</h3>
                {weakAreas.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No weak areas identified yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {weakAreas.map((a, i) => (
                      <li key={i} className="text-sm flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-destructive" />
                        {a.chapter} ({a.subject}) — {a.accuracy}%
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="glass rounded-xl p-6">
                <h3 className="font-heading font-semibold text-primary mb-3">✅ Strong Areas ({strongAreas.length})</h3>
                {strongAreas.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No strong areas identified yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {strongAreas.map((a, i) => (
                      <li key={i} className="text-sm flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        {a.chapter} ({a.subject}) — {a.accuracy}%
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}

function SummaryCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) {
  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <Icon className={`h-5 w-5 ${color}`} />
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <div className="text-2xl font-heading font-bold">{value}</div>
    </div>
  );
}
