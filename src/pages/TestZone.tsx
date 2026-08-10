import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/integrations/supabase/client';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { FileText, Clock, Award, BarChart3, BookOpen } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { mockTestQuestions, type MockQuestion } from '@/lib/mock-test-data';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const subjectTestQuestions: Record<string, { q: string; options: string[]; correct: number }[]> = {
  Physics: [
    { q: 'A stone is dropped from a height. Its velocity after 3s is approximately:', options: ['10 m/s', '20 m/s', '30 m/s', '40 m/s'], correct: 2 },
    { q: 'Unit of impulse is:', options: ['N·s', 'N/s', 'J', 'W'], correct: 0 },
    { q: 'Kinetic energy depends on:', options: ['Velocity only', 'Mass only', 'Both mass and velocity', 'Neither'], correct: 2 },
    { q: 'Sound waves are:', options: ['Transverse', 'Longitudinal', 'Both', 'Neither'], correct: 1 },
    { q: "Ohm's law relates:", options: ['V, I, R', 'F, m, a', 'P, V, T', 'E, m, c'], correct: 0 },
    { q: 'SI unit of power is:', options: ['Joule', 'Newton', 'Watt', 'Pascal'], correct: 2 },
    { q: 'Acceleration is rate of change of:', options: ['Distance', 'Displacement', 'Speed', 'Velocity'], correct: 3 },
    { q: 'A body in circular motion has:', options: ['Constant velocity', 'Constant speed', 'Constant acceleration', 'No acceleration'], correct: 1 },
    { q: 'Momentum = ?', options: ['mv²', 'mv', '½mv²', 'ma'], correct: 1 },
    { q: 'Pressure is force per unit:', options: ['Volume', 'Area', 'Length', 'Mass'], correct: 1 },
    { q: 'Convex lens forms real image when object is beyond:', options: ['F', '2F', 'Center', 'Infinity'], correct: 0 },
    { q: 'Coulomb\'s law force is proportional to:', options: ['q₁+q₂', 'q₁×q₂', 'q₁/q₂', 'q₁−q₂'], correct: 1 },
    { q: 'Magnetic field unit is:', options: ['Coulomb', 'Tesla', 'Farad', 'Henry'], correct: 1 },
    { q: 'Wavelength × frequency =', options: ['Amplitude', 'Speed', 'Energy', 'Power'], correct: 1 },
    { q: 'Nuclear fission releases energy because:', options: ['Mass increases', 'Mass defect', 'Charge changes', 'Volume increases'], correct: 1 },
    { q: 'Terminal velocity is reached when:', options: ['Acceleration is max', 'Net force is zero', 'Gravity is zero', 'Mass is zero'], correct: 1 },
    { q: 'Kirchhoff\'s current law is based on:', options: ['Energy conservation', 'Charge conservation', 'Mass conservation', 'Momentum conservation'], correct: 1 },
    { q: 'Focal length of plane mirror is:', options: ['Zero', 'Infinity', 'f/2', 'Cannot define'], correct: 1 },
    { q: 'Which is not a vector?', options: ['Force', 'Velocity', 'Speed', 'Acceleration'], correct: 2 },
    { q: 'In SHM, acceleration is proportional to:', options: ['Velocity', 'Displacement', 'Time', 'Frequency'], correct: 1 },
  ],
  Chemistry: [
    { q: 'pH of pure water at 25°C is:', options: ['0', '7', '14', '1'], correct: 1 },
    { q: 'Number of electrons in Na⁺:', options: ['11', '10', '12', '23'], correct: 1 },
    { q: 'Benzene formula is:', options: ['C₆H₆', 'C₆H₁₂', 'C₆H₁₂O₆', 'CH₄'], correct: 0 },
    { q: 'Noble gases have:', options: ['Full valence shell', 'One electron', 'No electrons', 'Half shell'], correct: 0 },
    { q: "Avogadro's number is approximately:", options: ['6.02×10²³', '3.14×10²³', '6.02×10²⁰', '1.6×10⁻¹⁹'], correct: 0 },
    { q: 'Which is strongest acid?', options: ['HF', 'HCl', 'HBr', 'HI'], correct: 3 },
    { q: 'Oxidation involves:', options: ['Gain of electrons', 'Loss of electrons', 'Gain of protons', 'Loss of neutrons'], correct: 1 },
    { q: 'Molality is moles of solute per:', options: ['Liter of solution', 'Kg of solvent', 'Liter of solvent', 'Kg of solution'], correct: 1 },
    { q: 'Diamond is allotrope of:', options: ['Nitrogen', 'Carbon', 'Silicon', 'Oxygen'], correct: 1 },
    { q: 'Le Chatelier\'s principle applies to:', options: ['Equilibrium systems', 'Irreversible reactions', 'Nuclear reactions', 'Combustion'], correct: 0 },
    { q: 'Electrolysis of water gives:', options: ['H₂ and O₂', 'H₂ and Cl₂', 'O₂ and N₂', 'H₂O₂'], correct: 0 },
    { q: 'sp³ hybridization gives shape:', options: ['Linear', 'Trigonal', 'Tetrahedral', 'Octahedral'], correct: 2 },
    { q: 'Amino acid contains:', options: ['-NH₂ and -COOH', '-OH and -CHO', '-SH and -NH₂', '-COOH only'], correct: 0 },
    { q: 'Rate of reaction increases with:', options: ['Decrease in temperature', 'Increase in temperature', 'Decrease in concentration', 'Increase in volume'], correct: 1 },
    { q: 'Isomers have same:', options: ['Structure', 'Molecular formula', 'Properties', 'Boiling point'], correct: 1 },
    { q: 'Which is a buffer?', options: ['NaCl + HCl', 'CH₃COOH + CH₃COONa', 'NaOH + HCl', 'H₂SO₄ + NaOH'], correct: 1 },
    { q: 'Vapour pressure depends on:', options: ['Volume', 'Temperature', 'Container shape', 'Pressure'], correct: 1 },
    { q: 'Polymer of glucose is:', options: ['Sucrose', 'Starch', 'Protein', 'Fat'], correct: 1 },
    { q: 'Henry\'s law relates to:', options: ['Gas solubility', 'Osmosis', 'Boiling point', 'Freezing point'], correct: 0 },
    { q: 'Which metal is liquid at room temperature?', options: ['Sodium', 'Mercury', 'Aluminum', 'Iron'], correct: 1 },
  ],
  Mathematics: [
    { q: 'Value of i² is:', options: ['1', '-1', 'i', '-i'], correct: 1 },
    { q: 'd/dx (eˣ) =', options: ['eˣ', 'xeˣ⁻¹', 'ln(x)', '1/x'], correct: 0 },
    { q: 'Sum of angles in a triangle:', options: ['90°', '180°', '270°', '360°'], correct: 1 },
    { q: 'log₁₀(100) =', options: ['1', '2', '10', '100'], correct: 1 },
    { q: 'Area of circle with radius r:', options: ['πr', '2πr', 'πr²', '2πr²'], correct: 2 },
    { q: 'Derivative of sin(x):', options: ['cos(x)', '-cos(x)', 'sin(x)', '-sin(x)'], correct: 0 },
    { q: '∫x dx =', options: ['x', 'x²', 'x²/2 + C', '2x + C'], correct: 2 },
    { q: 'Slope of y = 3x + 2:', options: ['2', '3', '5', '6'], correct: 1 },
    { q: 'sin²θ + cos²θ =', options: ['0', '1', '2', 'sin2θ'], correct: 1 },
    { q: 'Determinant of [[a,b],[c,d]] =', options: ['ac-bd', 'ad-bc', 'ab-cd', 'ad+bc'], correct: 1 },
    { q: 'nth term of AP: a + ?', options: ['nd', '(n+1)d', '(n-1)d', 'n²d'], correct: 2 },
    { q: 'If f(x)=x³, then f\'(x)=', options: ['x²', '3x²', '3x', 'x³'], correct: 1 },
    { q: 'Median of 1,3,5,7,9:', options: ['3', '5', '7', '25'], correct: 1 },
    { q: 'tan(0°) =', options: ['0', '1', '∞', 'Undefined'], correct: 0 },
    { q: 'C(n,0) =', options: ['0', '1', 'n', 'n!'], correct: 1 },
    { q: 'Distance between (0,0) and (3,4):', options: ['3', '4', '5', '7'], correct: 2 },
    { q: 'A function is continuous if:', options: ['Differentiable', 'lim exists and equals f(a)', 'Increasing', 'Bounded'], correct: 1 },
    { q: 'Period of cos(x):', options: ['π', '2π', 'π/2', '4π'], correct: 1 },
    { q: 'If P(A)=0.3, P(A\')=', options: ['0.3', '0.7', '1.3', '0'], correct: 1 },
    { q: 'Equation of circle with center origin, radius 5:', options: ['x²+y²=5', 'x²+y²=25', 'x+y=5', 'x²-y²=25'], correct: 1 },
  ],
};

type TestState = 'select' | 'taking' | 'result';
type TestMode = 'subject' | 'mock';

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--destructive))'];

export default function TestZone() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [testState, setTestState] = useState<TestState>('select');
  const [testMode, setTestMode] = useState<TestMode>('subject');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [pastTests, setPastTests] = useState<any[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [subjectScores, setSubjectScores] = useState<{ name: string; value: number }[]>([]);

  useEffect(() => { if (user) loadPastTests(); }, [user]);

  useEffect(() => {
    if (testState === 'taking' && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    }
    if (timeLeft === 0 && testState === 'taking') submitTest();
  }, [timeLeft, testState]);

  async function loadPastTests() {
    if (!user) return;
    const { data } = await supabase.from('test_results').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10);
    setPastTests(data || []);
  }

  const startSubjectTest = (subject: string) => {
    setTestMode('subject');
    setSelectedSubject(subject);
    setAnswers({});
    setCurrentQ(0);
    setTimeLeft(20 * 60);
    setTestState('taking');
  };

  const startMockTest = () => {
    setTestMode('mock');
    setSelectedSubject('Full Mock');
    setAnswers({});
    setCurrentQ(0);
    setTimeLeft(180 * 60);
    setTestState('taking');
  };

  const questions: { q: string; options: string[]; correct: number }[] =
    testMode === 'mock' ? mockTestQuestions : (subjectTestQuestions[selectedSubject] || []);

  const submitTest = async () => {
    if (!user) return;
    let total = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correct) total += 4;
      else if (answers[i] !== undefined) total -= 1;
    });
    setScore(total);

    // Subject-wise breakdown for mock
    if (testMode === 'mock') {
      const subScores: Record<string, { correct: number; total: number }> = { Physics: { correct: 0, total: 0 }, Chemistry: { correct: 0, total: 0 }, Mathematics: { correct: 0, total: 0 } };
      (mockTestQuestions as MockQuestion[]).forEach((q, i) => {
        subScores[q.subject].total++;
        if (answers[i] === q.correct) subScores[q.subject].correct++;
      });
      setSubjectScores(Object.entries(subScores).map(([name, s]) => ({ name, value: s.correct })));
    }

    await supabase.from('test_results').insert({
      user_id: user.id,
      test_type: testMode as any,
      subject: testMode === 'mock' ? 'Full Mock' : selectedSubject,
      score: total,
      total_marks: questions.length * 4,
      duration_minutes: Math.round(((testMode === 'mock' ? 180 : 20) * 60 - timeLeft) / 60),
      answers: questions.map((q, i) => ({ question: q.q, selected: answers[i], correct: q.correct })),
    });

    setTestState('result');
    loadPastTests();
  };

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return h > 0 ? `${h}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}` : `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-heading font-bold">Test Zone</h1>
          <p className="text-muted-foreground mt-1">Subject tests & full mock tests with JEE marking (+4/-1)</p>
        </div>

        {testState === 'select' && (
          <>
            {/* Full Mock Test */}
            <div className="glass rounded-xl p-6 border-2 border-accent/30">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-lg">Full Mock Test</h3>
                  <p className="text-sm text-muted-foreground">75 Questions • 3 Hours • 300 Marks • +4/-1 Marking</p>
                </div>
                <Button onClick={startMockTest} className="bg-accent hover:bg-accent/90 text-accent-foreground">Start Mock Test</Button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {['Physics', 'Chemistry', 'Mathematics'].map(sub => (
                <div key={sub} className="glass rounded-xl p-6 text-center">
                  <FileText className={`h-8 w-8 mx-auto mb-3 ${sub === 'Physics' ? 'text-physics' : sub === 'Chemistry' ? 'text-primary' : 'text-accent'}`} />
                  <h3 className="font-heading font-semibold mb-1">{sub} Test</h3>
                  <p className="text-sm text-muted-foreground mb-4">20 MCQs • +4/-1 • 20 min</p>
                  <Button onClick={() => startSubjectTest(sub)} className="w-full">Start Test</Button>
                </div>
              ))}
            </div>

            {pastTests.length > 0 && (
              <div className="glass rounded-xl p-6">
                <h2 className="text-lg font-heading font-semibold mb-4">Past Results</h2>
                <div className="space-y-2">
                  {pastTests.map(test => (
                    <div key={test.id} className="flex items-center justify-between bg-muted/30 rounded-lg p-3">
                      <div>
                        <span className="font-medium text-sm">{test.subject || 'Mock'} Test</span>
                        <span className="text-xs text-muted-foreground ml-2">{new Date(test.created_at).toLocaleDateString()}</span>
                        {test.duration_minutes && <span className="text-xs text-muted-foreground ml-2">• {test.duration_minutes} min</span>}
                      </div>
                      <span className="font-bold text-primary">{test.score}/{test.total_marks}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {testState === 'taking' && (
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-sm text-muted-foreground font-medium">{selectedSubject} • Q{currentQ + 1}/{questions.length}</span>
                {testMode === 'mock' && <span className="text-xs ml-2 px-2 py-0.5 rounded bg-muted text-muted-foreground">{(mockTestQuestions[currentQ] as MockQuestion)?.subject}</span>}
              </div>
              <div className="flex items-center gap-2 text-accent">
                <Clock className="h-4 w-4" />
                <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
              </div>
            </div>

            {/* Question navigator */}
            <div className="flex flex-wrap gap-1 mb-4">
              {questions.map((_, i) => (
                <button key={i} onClick={() => setCurrentQ(i)}
                  className={`w-8 h-8 rounded text-xs font-medium transition-all ${
                    currentQ === i ? 'bg-primary text-primary-foreground' :
                    answers[i] !== undefined ? 'bg-primary/20 text-primary' : 'bg-muted/50 text-muted-foreground'
                  }`}>{i + 1}</button>
              ))}
            </div>

            <div className="glass rounded-xl p-6">
              <h2 className="text-lg font-heading font-semibold mb-6">{questions[currentQ].q}</h2>
              <div className="space-y-3">
                {questions[currentQ].options.map((opt, i) => (
                  <button key={i} onClick={() => setAnswers(prev => ({ ...prev, [currentQ]: i }))}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      answers[currentQ] === i ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/40'
                    }`}>
                    {String.fromCharCode(65 + i)}. {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <Button variant="ghost" onClick={() => setCurrentQ(c => c - 1)} disabled={currentQ === 0}>Previous</Button>
              <p className="text-sm text-muted-foreground self-center">{Object.keys(answers).length}/{questions.length} answered</p>
              {currentQ < questions.length - 1 ? (
                <Button onClick={() => setCurrentQ(c => c + 1)}>Next</Button>
              ) : (
                <Button onClick={submitTest}>Submit Test</Button>
              )}
            </div>
          </div>
        )}

        {testState === 'result' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="glass rounded-xl p-8 text-center">
              <Award className="h-16 w-16 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold mb-2">Test Complete!</h2>
              <p className="text-4xl font-heading font-bold text-primary mb-2">{score}/{questions.length * 4}</p>
              <p className="text-muted-foreground mb-2">{selectedSubject} Test</p>
              <div className="flex justify-center gap-6 text-sm text-muted-foreground">
                <span>✅ Correct: {questions.filter((q, i) => answers[i] === q.correct).length}</span>
                <span>❌ Wrong: {questions.filter((q, i) => answers[i] !== undefined && answers[i] !== q.correct).length}</span>
                <span>⬜ Skipped: {questions.filter((_, i) => answers[i] === undefined).length}</span>
              </div>
            </div>

            {testMode === 'mock' && subjectScores.length > 0 && (
              <div className="glass rounded-xl p-6">
                <h3 className="font-heading font-semibold mb-4 text-center">Subject-wise Breakdown</h3>
                <div className="flex items-center justify-center gap-8">
                  <ResponsiveContainer width={200} height={200}>
                    <PieChart>
                      <Pie data={subjectScores} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                        {subjectScores.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2">
                    {subjectScores.map((s, i) => (
                      <div key={s.name} className="flex items-center gap-2 text-sm">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                        <span>{s.name}: {s.value}/25 correct</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="glass rounded-xl p-6">
              <h3 className="font-heading font-semibold mb-3">Question Review</h3>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {questions.map((q, i) => (
                  <div key={i} className={`p-3 rounded-lg text-sm flex justify-between ${
                    answers[i] === q.correct ? 'bg-primary/10' : answers[i] !== undefined ? 'bg-destructive/10' : 'bg-muted/30'
                  }`}>
                    <span className="font-medium">Q{i + 1}: {q.q.slice(0, 60)}...</span>
                    <span>{answers[i] === q.correct ? '+4' : answers[i] !== undefined ? '-1' : '0'}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button className="w-full" onClick={() => setTestState('select')}>Back to Tests</Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
