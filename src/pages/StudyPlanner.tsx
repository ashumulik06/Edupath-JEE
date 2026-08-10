import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/integrations/supabase/client';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { CheckCircle, Calendar, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';

export default function StudyPlanner() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadTasks();
  }, [user, selectedDate]);

  async function loadTasks() {
    if (!user) return;
    const dateStr = selectedDate.toISOString().split('T')[0];
    const { data } = await supabase
      .from('study_plans')
      .select('*')
      .eq('user_id', user.id)
      .eq('scheduled_date', dateStr)
      .order('subject');
    setTasks(data || []);
    setLoading(false);
  }

  const toggleTask = async (id: string, completed: boolean) => {
    await supabase.from('study_plans').update({ completed: !completed }).eq('id', id);
    loadTasks();
  };

  const shiftDate = (days: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + days);
    setSelectedDate(d);
  };

  const isToday = selectedDate.toDateString() === new Date().toDateString();
  const completed = tasks.filter(t => t.completed).length;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-heading font-bold">Study Planner</h1>
          <p className="text-muted-foreground mt-1">Track your daily tasks and weekly goals</p>
        </div>

        {/* Date selector */}
        <div className="flex items-center justify-between glass rounded-xl p-4">
          <Button variant="ghost" size="icon" onClick={() => shiftDate(-1)}>
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <div className="flex items-center gap-2 justify-center">
              <Calendar className="h-4 w-4 text-primary" />
              <span className="font-heading font-semibold">
                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </span>
            </div>
            {isToday && <span className="text-xs text-primary">Today</span>}
          </div>
          <Button variant="ghost" size="icon" onClick={() => shiftDate(1)}>
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Progress */}
        {tasks.length > 0 && (
          <div className="glass rounded-xl p-5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">{completed}/{tasks.length} tasks</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div className="gradient-hero h-3 rounded-full transition-all" style={{ width: `${tasks.length > 0 ? (completed / tasks.length) * 100 : 0}%` }} />
            </div>
          </div>
        )}

        {/* Tasks */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="glass rounded-xl p-12 text-center">
            <AlertCircle className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
            <h3 className="font-heading font-semibold mb-1">No tasks for this day</h3>
            <p className="text-sm text-muted-foreground">Complete the diagnostic quiz to generate your personalized study plan.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {tasks.map(task => (
              <div key={task.id} className="glass rounded-xl p-4 flex items-center gap-4 hover:border-primary/30 transition-all">
                <button
                  onClick={() => toggleTask(task.id, task.completed)}
                  className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
                    task.completed ? 'bg-primary border-primary' : 'border-muted-foreground hover:border-primary'
                  }`}
                >
                  {task.completed && <CheckCircle className="h-4 w-4 text-primary-foreground" />}
                </button>
                <div className="flex-1">
                  <span className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                    {task.task_title}
                  </span>
                  <div className="flex gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      task.subject === 'Physics' ? 'bg-physics/20 text-physics' :
                      task.subject === 'Chemistry' ? 'bg-primary/20 text-primary' :
                      'bg-accent/20 text-accent'
                    }`}>{task.subject}</span>
                    <span className="text-xs text-muted-foreground">{task.chapter}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
