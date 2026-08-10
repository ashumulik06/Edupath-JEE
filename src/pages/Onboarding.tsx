import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { BookOpen, GraduationCap, Target, Clock } from 'lucide-react';

export default function Onboarding() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [classLevel, setClassLevel] = useState('');
  const [targetExam, setTargetExam] = useState('');
  const [studyHours, setStudyHours] = useState([6]);
  const [loading, setLoading] = useState(false);

  const handleComplete = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          class: classLevel as any,
          target_exam: targetExam as any,
          daily_study_hours: studyHours[0],
          onboarding_completed: true,
        })
        .eq('user_id', user.id);

      if (error) throw error;
      toast({ title: 'Profile set up!' });
      navigate('/diagnostic-quiz');
    } catch (err: any) {
      console.error('Onboarding error:', err);
      toast({ title: 'Error', description: 'Failed to save profile. Please try again.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    {
      icon: GraduationCap,
      title: 'What class are you in?',
      content: (
        <Select value={classLevel} onValueChange={setClassLevel}>
          <SelectTrigger><SelectValue placeholder="Select your class" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="11th">Class 11th</SelectItem>
            <SelectItem value="12th">Class 12th</SelectItem>
            <SelectItem value="Repeater">Repeater / Dropper</SelectItem>
          </SelectContent>
        </Select>
      ),
      valid: !!classLevel,
    },
    {
      icon: Target,
      title: 'Target exam?',
      content: (
        <Select value={targetExam} onValueChange={setTargetExam}>
          <SelectTrigger><SelectValue placeholder="Select target" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="JEE Main">JEE Main</SelectItem>
            <SelectItem value="JEE Advanced">JEE Advanced</SelectItem>
          </SelectContent>
        </Select>
      ),
      valid: !!targetExam,
    },
    {
      icon: Clock,
      title: `How many hours can you study daily?`,
      content: (
        <div className="space-y-4">
          <Slider value={studyHours} onValueChange={setStudyHours} min={1} max={14} step={1} />
          <div className="text-center text-3xl font-heading font-bold text-primary">
            {studyHours[0]} hours
          </div>
        </div>
      ),
      valid: true,
    },
  ];

  const current = steps[step];
  const Icon = current.icon;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? 'gradient-hero' : 'bg-muted'}`} />
          ))}
        </div>

        <div className="glass rounded-2xl p-8 animate-fade-in" key={step}>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-12 w-12 rounded-xl gradient-hero flex items-center justify-center">
              <Icon className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Step {step + 1} of {steps.length}</p>
              <h2 className="text-xl font-heading font-bold">{current.title}</h2>
            </div>
          </div>

          <div className="mb-8">{current.content}</div>

          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep(s => s - 1)} disabled={step === 0}>
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep(s => s + 1)} disabled={!current.valid}>
                Next
              </Button>
            ) : (
              <Button onClick={handleComplete} disabled={loading}>
                {loading ? 'Saving...' : 'Continue to Quiz'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
