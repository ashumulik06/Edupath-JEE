import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/integrations/supabase/client';
import AppLayout from '@/components/AppLayout';
import { BookOpen, ChevronRight, Atom, FlaskConical, Calculator, Play, FileText, ClipboardList, BarChart3, Lightbulb, ExternalLink, CheckCircle, XCircle, Globe, Link2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { learningContent } from '@/lib/learning-content';
import ReactMarkdown from 'react-markdown';
import VideoPlayer from '@/components/VideoPlayer';

const subjects = [
  {
    name: 'Physics', icon: Atom, colorClass: 'text-physics', bgClass: 'bg-physics/10', borderClass: 'border-physics/30',
    chapters: ['Kinematics', 'Laws of Motion', 'Work, Energy & Power', 'Thermodynamics'],
  },
  {
    name: 'Chemistry', icon: FlaskConical, colorClass: 'text-primary', bgClass: 'bg-primary/10', borderClass: 'border-primary/30',
    chapters: ['Atomic Structure', 'Chemical Bonding', 'Organic Chemistry Basics', 'Thermochemistry'],
  },
  {
    name: 'Mathematics', icon: Calculator, colorClass: 'text-accent', bgClass: 'bg-accent/10', borderClass: 'border-accent/30',
    chapters: ['Algebra', 'Trigonometry', 'Calculus', 'Coordinate Geometry'],
  },
];

export default function LearningPath() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedSubject, setSelectedSubject] = useState(0);
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'notes' | 'videos' | 'practice' | 'resources' | 'analysis'>('notes');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const subject = subjects[selectedSubject];
  const content = selectedChapter ? learningContent[subject.name]?.[selectedChapter] : null;
  const topics = content ? Object.keys(content.notes) : [];

  const handleQuizSubmit = async () => {
    if (!content || !user) return;
    setQuizSubmitted(true);
    let score = 0;
    content.mcqs.forEach((q, i) => { if (quizAnswers[i] === q.correct) score++; });

    await supabase.from('quiz_results').insert({
      user_id: user.id, subject: subject.name, score,
      total_questions: content.mcqs.length,
      answers: content.mcqs.map((q, i) => ({ question: q.q, selected: quizAnswers[i], correct: q.correct })),
    });

    const accuracy = Math.round((score / content.mcqs.length) * 100);
    const tag = accuracy >= 80 ? 'Strong' : accuracy >= 50 ? 'Average' : 'Weak';
    await supabase.from('performance').upsert({
      user_id: user.id, subject: subject.name, chapter: selectedChapter!,
      score, total: content.mcqs.length, accuracy, strength_tag: tag,
    }, { onConflict: 'user_id,subject,chapter' }).select();

    toast({ title: `Quiz Complete! ${score}/${content.mcqs.length}` });
  };

  const resetQuiz = () => { setQuizAnswers({}); setQuizSubmitted(false); };

  const sourceColor = (source: string) => {
    if (source.includes('PhysicsWallah') || source.includes('PW')) return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
    if (source.includes('Unacademy')) return 'bg-green-500/10 text-green-400 border-green-500/30';
    if (source.includes('Next Toppers')) return 'bg-pink-500/10 text-pink-400 border-pink-500/30';
    if (source.includes('Vedantu')) return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
    if (source.includes('BYJU')) return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    if (source.includes('GFG')) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    if (source.includes('Khan')) return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
    return 'bg-muted text-muted-foreground border-border';
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-heading font-bold">Learning Path</h1>
          <p className="text-muted-foreground mt-1">Structured content for JEE preparation</p>
        </div>

        <div className="flex gap-3">
          {subjects.map((sub, i) => (
            <button key={sub.name}
              onClick={() => { setSelectedSubject(i); setSelectedChapter(null); resetQuiz(); }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all font-medium text-sm ${
                selectedSubject === i ? `${sub.bgClass} ${sub.borderClass} ${sub.colorClass}` : 'border-border text-muted-foreground hover:border-border/80'
              }`}>
              <sub.icon className="h-4 w-4" />{sub.name}
            </button>
          ))}
        </div>

        {selectedChapter === null ? (
          <div className="grid gap-3">
            {subject.chapters.map((ch, i) => (
              <button key={ch}
                onClick={() => { setSelectedChapter(ch); setActiveTab('notes'); resetQuiz(); }}
                className={`glass rounded-xl p-5 text-left hover:${subject.borderClass} border transition-all group`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-lg ${subject.bgClass} flex items-center justify-center`}>
                      <span className={`text-lg font-bold ${subject.colorClass}`}>{i + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold">{ch}</h3>
                      <p className="text-sm text-muted-foreground">
                        {Object.keys(learningContent[subject.name]?.[ch]?.notes || {}).length} topics • {learningContent[subject.name]?.[ch]?.mcqs?.length || 0} MCQs • {learningContent[subject.name]?.[ch]?.resources?.length || 0} resources
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <Button variant="ghost" onClick={() => { setSelectedChapter(null); resetQuiz(); }} className="mb-2">
              ← Back to {subject.name}
            </Button>

            <div className="glass rounded-xl p-6">
              <h2 className="text-2xl font-heading font-bold mb-1">{selectedChapter}</h2>
              <p className="text-muted-foreground text-sm mb-4">{subject.name} • {topics.length} topics</p>

              <div className="flex gap-2 mb-6 flex-wrap">
                {([
                  { key: 'notes', label: 'Notes', icon: FileText },
                  { key: 'videos', label: 'Videos', icon: Play },
                  { key: 'practice', label: 'Practice MCQs', icon: ClipboardList },
                  { key: 'resources', label: 'Resources', icon: Globe },
                  { key: 'analysis', label: 'Analysis', icon: BarChart3 },
                ] as const).map(tab => (
                  <button key={tab.key}
                    onClick={() => { setActiveTab(tab.key); if (tab.key === 'practice') resetQuiz(); }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.key ? `${subject.bgClass} ${subject.colorClass}` : 'text-muted-foreground hover:bg-muted/50'
                    }`}>
                    <tab.icon className="h-4 w-4" />{tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'notes' && content && (
                <div className="space-y-4">
                  {topics.map((topic, i) => (
                    <details key={i} className="bg-muted/30 rounded-lg group" open={i === 0}>
                      <summary className="p-4 cursor-pointer font-medium flex items-center gap-2">
                        <BookOpen className={`h-4 w-4 ${subject.colorClass}`} />
                        {topic}
                      </summary>
                      <div className="px-4 pb-4 prose prose-sm dark:prose-invert max-w-none">
                        <ReactMarkdown>{content.notes[topic]}</ReactMarkdown>
                      </div>
                    </details>
                  ))}
                </div>
              )}

              {activeTab === 'videos' && content && (
                <div className="space-y-6">
                  <p className="text-xs text-muted-foreground bg-muted/30 rounded-lg p-3 flex items-center gap-2">
                    <Play className="h-3.5 w-3.5 shrink-0" />
                    Videos play inline when allowed. If a video is restricted, the player auto-switches to a "Watch on YouTube" link.
                  </p>
                  {topics.map((topic, i) => {
                    const video = content.videos[topic];
                    if (!video) return null;
                    return (
                      <div key={i} className="bg-muted/30 rounded-xl overflow-hidden border border-border">
                        <div className="p-4 flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium truncate">{video.title}</h4>
                            <p className="text-sm text-muted-foreground truncate">
                              {topic} • <span className="text-primary">{video.channel}</span>
                            </p>
                          </div>
                          <a href={video.watchUrl} target="_blank" rel="noopener noreferrer"
                            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                            <ExternalLink className="h-3.5 w-3.5" />
                            YouTube
                          </a>
                        </div>
                        <VideoPlayer
                          url={video.embedUrl}
                          watchUrl={video.watchUrl}
                          thumbnail={video.thumbnail}
                          title={video.title}
                        />
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'practice' && content && (
                <div className="space-y-4">
                  {content.mcqs.map((q, i) => (
                    <div key={i} className="bg-muted/30 rounded-lg p-4">
                      <p className="font-medium mb-3">Q{i + 1}. {q.q}</p>
                      <div className="space-y-2">
                        {q.options.map((opt, j) => {
                          let cls = 'border-border hover:border-primary/40';
                          if (quizSubmitted) {
                            if (j === q.correct) cls = 'border-primary bg-primary/10';
                            else if (quizAnswers[i] === j) cls = 'border-destructive bg-destructive/10';
                          } else if (quizAnswers[i] === j) {
                            cls = 'border-primary bg-primary/10';
                          }
                          return (
                            <button key={j} disabled={quizSubmitted}
                              onClick={() => setQuizAnswers(prev => ({ ...prev, [i]: j }))}
                              className={`w-full text-left p-3 rounded-lg border text-sm transition-all flex items-center gap-2 ${cls}`}>
                              {quizSubmitted && j === q.correct && <CheckCircle className="h-4 w-4 text-primary shrink-0" />}
                              {quizSubmitted && quizAnswers[i] === j && j !== q.correct && <XCircle className="h-4 w-4 text-destructive shrink-0" />}
                              {String.fromCharCode(65 + j)}. {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-3">
                    {!quizSubmitted ? (
                      <Button onClick={handleQuizSubmit} disabled={Object.keys(quizAnswers).length < content.mcqs.length}>
                        Submit Quiz ({Object.keys(quizAnswers).length}/{content.mcqs.length} answered)
                      </Button>
                    ) : (
                      <Button onClick={resetQuiz} variant="outline">Retry Quiz</Button>
                    )}
                  </div>
                  {quizSubmitted && (
                    <div className="bg-primary/10 rounded-lg p-4 text-center">
                      <p className="text-lg font-bold text-primary">
                        Score: {content.mcqs.filter((q, i) => quizAnswers[i] === q.correct).length}/{content.mcqs.length}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'resources' && content && (
                <div className="space-y-6">
                  {/* Notes & PDFs */}
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">📚 Study Notes & References</h3>
                    <div className="space-y-2">
                      {content.resources.filter(r => r.type === 'notes').map((r, i) => (
                        <a key={i} href={r.url} target="_blank" rel="noopener noreferrer"
                          className="bg-muted/30 rounded-lg p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors block">
                          <FileText className="h-5 w-5 text-muted-foreground shrink-0" />
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{r.title}</h4>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${sourceColor(r.source)}`}>{r.source}</span>
                          <ExternalLink className="h-4 w-4 text-muted-foreground shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Video Lectures */}
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">🎥 Video Lectures</h3>
                    <div className="space-y-2">
                      {content.resources.filter(r => r.type === 'video').map((r, i) => (
                        <a key={i} href={r.url} target="_blank" rel="noopener noreferrer"
                          className="bg-muted/30 rounded-lg p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors block">
                          <Play className="h-5 w-5 text-muted-foreground shrink-0" />
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{r.title}</h4>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${sourceColor(r.source)}`}>{r.source}</span>
                          <ExternalLink className="h-4 w-4 text-muted-foreground shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Practice */}
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">✍️ Practice & Assignments</h3>
                    <div className="space-y-2">
                      {content.resources.filter(r => r.type === 'practice').map((r, i) => (
                        <a key={i} href={r.url} target="_blank" rel="noopener noreferrer"
                          className="bg-muted/30 rounded-lg p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors block">
                          <ClipboardList className="h-5 w-5 text-muted-foreground shrink-0" />
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{r.title}</h4>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${sourceColor(r.source)}`}>{r.source}</span>
                          <ExternalLink className="h-4 w-4 text-muted-foreground shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'analysis' && (
                <div className="space-y-4">
                  <div className="bg-muted/30 rounded-lg p-4">
                    <p className="text-muted-foreground text-sm mb-4">Complete the practice quiz to generate analysis for this chapter.</p>
                    <div className="flex items-start gap-3">
                      <Lightbulb className="h-5 w-5 text-accent mt-0.5" />
                      <div>
                        <h4 className="font-medium text-sm">Improvement Suggestions</h4>
                        <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                          <li>• Revise key formulas in {selectedChapter}</li>
                          <li>• Practice more numerical problems</li>
                          <li>• Watch video lectures for weak topics</li>
                          <li>• Attempt previous year JEE questions on this chapter</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
