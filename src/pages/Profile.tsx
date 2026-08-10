import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/integrations/supabase/client';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, Shield, Bell, HelpCircle, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [name, setName] = useState('');
  const [classLevel, setClassLevel] = useState('');
  const [targetExam, setTargetExam] = useState('');
  const [studyHours, setStudyHours] = useState('6');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) loadProfile();
  }, [user]);

  async function loadProfile() {
    if (!user) return;
    const { data } = await supabase.from('profiles').select('*').eq('user_id', user.id).single();
    if (data) {
      setProfile(data);
      setName(data.name || '');
      setClassLevel(data.class || '');
      setTargetExam(data.target_exam || '');
      setStudyHours((data.daily_study_hours || 6).toString());
    }
    setLoading(false);
  }

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from('profiles').update({
      name,
      class: classLevel as any,
      target_exam: targetExam as any,
      daily_study_hours: parseInt(studyHours),
    }).eq('user_id', user.id);

    if (error) toast({ title: 'Error', description: 'Failed to update profile. Please try again.', variant: 'destructive' });
    else toast({ title: 'Profile updated!' });
    setSaving(false);
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  if (loading) return <AppLayout><div className="flex justify-center py-12"><div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" /></div></AppLayout>;

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-2xl">
        <div>
          <h1 className="text-3xl font-heading font-bold">Profile & Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
        </div>

        {/* Account info */}
        <div className="glass rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <User className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-heading font-semibold">Account</h2>
          </div>

          <div>
            <Label>Name</Label>
            <Input value={name} onChange={e => setName(e.target.value)} className="mt-1" />
          </div>
          <div>
            <Label>Email</Label>
            <Input value={user?.email || ''} disabled className="mt-1" />
          </div>
          <div>
            <Label>Class</Label>
            <Select value={classLevel} onValueChange={setClassLevel}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="11th">Class 11th</SelectItem>
                <SelectItem value="12th">Class 12th</SelectItem>
                <SelectItem value="Repeater">Repeater</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Target Exam</Label>
            <Select value={targetExam} onValueChange={setTargetExam}>
              <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="JEE Main">JEE Main</SelectItem>
                <SelectItem value="JEE Advanced">JEE Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Daily Study Hours</Label>
            <Input type="number" value={studyHours} onChange={e => setStudyHours(e.target.value)} min="1" max="14" className="mt-1" />
          </div>
          <Button onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button>
        </div>

        {/* Other sections */}
        {[
          { icon: Shield, title: 'Privacy & Security', desc: 'Your data is stored securely. We never share your information.' },
          { icon: Bell, title: 'Notifications', desc: 'Email notifications for study reminders and test results.' },
          { icon: HelpCircle, title: 'Help Center', desc: 'Need help? Contact us at support@edupathjee.com' },
        ].map(section => (
          <div key={section.title} className="glass rounded-xl p-6">
            <div className="flex items-center gap-3">
              <section.icon className="h-5 w-5 text-primary" />
              <div>
                <h3 className="font-heading font-semibold">{section.title}</h3>
                <p className="text-sm text-muted-foreground">{section.desc}</p>
              </div>
            </div>
          </div>
        ))}

        <Button variant="destructive" onClick={handleLogout} className="w-full">
          <LogOut className="h-4 w-4 mr-2" /> Logout
        </Button>
      </div>
    </AppLayout>
  );
}
