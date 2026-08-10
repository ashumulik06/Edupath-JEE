interface SubjectScore {
  subject: string;
  score: number;
  total: number;
  percentage: number;
}

interface StudyTask {
  subject: string;
  chapter: string;
  task_title: string;
  scheduled_date: string;
  week_number: number;
}

const chapters: Record<string, string[]> = {
  Physics: ['Kinematics', 'Laws of Motion', 'Work, Energy & Power', 'Thermodynamics'],
  Chemistry: ['Atomic Structure', 'Chemical Bonding', 'Organic Chemistry Basics', 'Thermochemistry'],
  Mathematics: ['Algebra', 'Trigonometry', 'Calculus', 'Coordinate Geometry'],
};

export function generateStudyPlan(
  scores: SubjectScore[],
  dailyHours: number
): StudyTask[] {
  const tasks: StudyTask[] = [];
  const today = new Date();

  // Calculate time allocation based on weakness
  const totalScore = scores.reduce((sum, s) => sum + s.percentage, 0);
  const avgScore = totalScore / scores.length;

  const timeAllocation = scores.map(s => {
    const weakness = 100 - s.percentage;
    return { subject: s.subject, weight: weakness + 20 }; // base 20 + weakness
  });

  const totalWeight = timeAllocation.reduce((sum, t) => sum + t.weight, 0);

  let dayOffset = 0;

  // Generate 2 weeks of tasks
  for (let week = 1; week <= 2; week++) {
    for (let day = 0; day < 7; day++) {
      const date = new Date(today);
      date.setDate(today.getDate() + dayOffset);
      const dateStr = date.toISOString().split('T')[0];

      timeAllocation.forEach(alloc => {
        const hours = (alloc.weight / totalWeight) * dailyHours;
        const subjectChapters = chapters[alloc.subject] || [];
        const chapterIndex = (day + (week - 1) * 2) % subjectChapters.length;
        const chapter = subjectChapters[chapterIndex];

        if (hours >= 1) {
          tasks.push({
            subject: alloc.subject,
            chapter,
            task_title: `Study ${chapter} (${Math.round(hours)}h) - ${getTaskType(day)}`,
            scheduled_date: dateStr,
            week_number: week,
          });
        }
      });

      dayOffset++;
    }
  }

  return tasks;
}

function getTaskType(day: number): string {
  const types = ['Theory & Notes', 'Problem Solving', 'Practice Quiz', 'Revision', 'Numerical Practice', 'Concept Review', 'Mock Test Prep'];
  return types[day % types.length];
}
