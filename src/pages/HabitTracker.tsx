import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/integrations/supabase/client';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Flame, Plus, Trash2, Check, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function HabitTracker() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [habits, setHabits] = useState<any[]>([]);
  const [todayLogs, setTodayLogs] = useState<Set<string>>(new Set());
  const [newHabit, setNewHabit] = useState('');
  const [loading, setLoading] = useState(true);
  const [weeklyData, setWeeklyData] = useState<{ day: string; completed: number }[]>([]);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (user) loadData();
  }, [user]);

  async function loadData() {
    if (!user) return;
    const [habitsRes, logsRes] = await Promise.all([
      supabase.from('habits').select('*').eq('user_id', user.id).order('created_at'),
      supabase.from('habit_logs').select('habit_id').eq('user_id', user.id).eq('completed_date', today),
    ]);
    setHabits(habitsRes.data || []);
    setTodayLogs(new Set((logsRes.data || []).map(l => l.habit_id)));

    // Load 7-day analytics
    const days: { day: string; date: string }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      days.push({ day: d.toLocaleDateString('en', { weekday: 'short' }), date: d.toISOString().split('T')[0] });
    }
    const { data: weekLogs } = await supabase.from('habit_logs').select('completed_date')
      .eq('user_id', user.id).gte('completed_date', days[0].date).lte('completed_date', days[6].date);

    const countMap: Record<string, number> = {};
    (weekLogs || []).forEach(l => { countMap[l.completed_date] = (countMap[l.completed_date] || 0) + 1; });
    setWeeklyData(days.map(d => ({ day: d.day, completed: countMap[d.date] || 0 })));
    setLoading(false);
  }

  const addHabit = async () => {
    if (!user || !newHabit.trim()) return;
    await supabase.from('habits').insert({ user_id: user.id, name: newHabit.trim() });
    setNewHabit('');
    loadData();
    toast({ title: 'Habit added!' });
  };

  const deleteHabit = async (id: string) => {
    await supabase.from('habits').delete().eq('id', id);
    loadData();
  };

  const toggleHabit = async (habitId: string) => {
    if (!user) return;
    if (todayLogs.has(habitId)) {
      await supabase.from('habit_logs').delete().eq('habit_id', habitId).eq('completed_date', today);
      const habit = habits.find(h => h.id === habitId);
      if (habit) await supabase.from('habits').update({ streak: Math.max(0, (habit.streak || 0) - 1) }).eq('id', habitId);
    } else {
      await supabase.from('habit_logs').insert({ habit_id: habitId, user_id: user.id, completed_date: today });
      const habit = habits.find(h => h.id === habitId);
      if (habit) await supabase.from('habits').update({ streak: (habit.streak || 0) + 1, last_completed: today }).eq('id', habitId);
    }
    loadData();
  };

  const completedCount = habits.filter(h => todayLogs.has(h.id)).length;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-heading font-bold">Habit Tracker</h1>
          <p className="text-muted-foreground mt-1">Build consistency with daily habits</p>
        </div>

        <div className="glass rounded-xl p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-destructive/10 flex items-center justify-center">
            <Flame className="h-6 w-6 text-destructive" />
          </div>
          <div className="flex-1">
            <h3 className="font-heading font-semibold">Today's Habits</h3>
            <p className="text-sm text-muted-foreground">
              {habits.length === 0 ? 'Add habits to start tracking' : `${completedCount}/${habits.length} completed`}
            </p>
          </div>
          {habits.length > 0 && (
            <div className="text-right">
              <span className="text-2xl font-heading font-bold text-primary">
                {Math.round((completedCount / habits.length) * 100)}%
              </span>
            </div>
          )}
        </div>

        {/* Weekly Chart */}
        {weeklyData.some(d => d.completed > 0) && (
          <div className="glass rounded-xl p-5">
            <h3 className="font-heading font-semibold mb-4">Weekly Habit Completion</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                <Bar dataKey="completed" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="flex gap-3">
          <Input placeholder="Add a new habit (e.g., Solve 10 problems)" value={newHabit}
            onChange={e => setNewHabit(e.target.value)} onKeyDown={e => e.key === 'Enter' && addHabit()} />
          <Button onClick={addHabit} disabled={!newHabit.trim()}>
            <Plus className="h-4 w-4 mr-1" /> Add
          </Button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        ) : habits.length === 0 ? (
          <div className="glass rounded-xl p-12 text-center">
            <Flame className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
            <h3 className="font-heading font-semibold mb-1">No habits yet</h3>
            <p className="text-sm text-muted-foreground">Add your first habit to start building consistency.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {habits.map(habit => {
              const done = todayLogs.has(habit.id);
              return (
                <div key={habit.id} className="glass rounded-xl p-4 flex items-center gap-4">
                  <button onClick={() => toggleHabit(habit.id)}
                    className={`h-8 w-8 rounded-lg flex items-center justify-center transition-all ${
                      done ? 'bg-primary text-primary-foreground' : 'border-2 border-muted-foreground hover:border-primary'
                    }`}>
                    {done && <Check className="h-5 w-5" />}
                  </button>
                  <div className="flex-1">
                    <span className={`font-medium ${done ? 'text-muted-foreground' : ''}`}>{habit.name}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Flame className="h-3 w-3 text-destructive" />
                      <span className="text-xs text-muted-foreground">{habit.streak || 0} day streak</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => deleteHabit(habit.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
