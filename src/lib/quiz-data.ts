export interface QuizQuestion {
  id: number;
  subject: 'Physics' | 'Chemistry' | 'Mathematics';
  question: string;
  options: string[];
  correct: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const diagnosticQuestions: QuizQuestion[] = [
  // Physics - 5 questions
  {
    id: 1, subject: 'Physics', difficulty: 'Easy',
    question: 'A body is thrown vertically upward with velocity u. The distance traveled by it in the 5th and 6th seconds are equal. The velocity u is:',
    options: ['24.5 m/s', '49 m/s', '50 m/s', '19.6 m/s'],
    correct: 1,
  },
  {
    id: 2, subject: 'Physics', difficulty: 'Easy',
    question: 'The SI unit of force is:',
    options: ['Dyne', 'Newton', 'Pascal', 'Joule'],
    correct: 1,
  },
  {
    id: 3, subject: 'Physics', difficulty: 'Medium',
    question: 'A block of mass 2 kg is on a frictionless inclined plane of angle 30°. The acceleration of the block is:',
    options: ['4.9 m/s²', '9.8 m/s²', '2.45 m/s²', '3.2 m/s²'],
    correct: 0,
  },
  {
    id: 4, subject: 'Physics', difficulty: 'Medium',
    question: 'The work done in moving a charge of 2C across two points having a potential difference of 12V is:',
    options: ['6 J', '12 J', '24 J', '48 J'],
    correct: 2,
  },
  {
    id: 5, subject: 'Physics', difficulty: 'Hard',
    question: 'In an adiabatic process, the relation between pressure P and volume V is (γ = ratio of specific heats):',
    options: ['PV^γ = constant', 'PV = constant', 'P/V = constant', 'P²V = constant'],
    correct: 0,
  },
  // Chemistry - 5 questions
  {
    id: 6, subject: 'Chemistry', difficulty: 'Easy',
    question: 'The maximum number of electrons in a subshell with l = 3 is:',
    options: ['6', '10', '14', '18'],
    correct: 2,
  },
  {
    id: 7, subject: 'Chemistry', difficulty: 'Easy',
    question: 'Which of the following is an ionic compound?',
    options: ['HCl', 'NaCl', 'CO₂', 'H₂O'],
    correct: 1,
  },
  {
    id: 8, subject: 'Chemistry', difficulty: 'Medium',
    question: 'The hybridization of carbon in ethylene (C₂H₄) is:',
    options: ['sp', 'sp²', 'sp³', 'sp³d'],
    correct: 1,
  },
  {
    id: 9, subject: 'Chemistry', difficulty: 'Medium',
    question: 'Which functional group is present in carboxylic acids?',
    options: ['-OH', '-CHO', '-COOH', '-NH₂'],
    correct: 2,
  },
  {
    id: 10, subject: 'Chemistry', difficulty: 'Hard',
    question: 'For an exothermic reaction at constant pressure, which is true?',
    options: ['ΔH > 0', 'ΔH < 0', 'ΔH = 0', 'ΔH = ΔU'],
    correct: 1,
  },
  // Mathematics - 5 questions
  {
    id: 11, subject: 'Mathematics', difficulty: 'Easy',
    question: 'The value of log₂(8) is:',
    options: ['2', '3', '4', '8'],
    correct: 1,
  },
  {
    id: 12, subject: 'Mathematics', difficulty: 'Easy',
    question: 'sin(90°) equals:',
    options: ['0', '0.5', '1', '√2/2'],
    correct: 2,
  },
  {
    id: 13, subject: 'Mathematics', difficulty: 'Medium',
    question: 'The derivative of sin(x) is:',
    options: ['-sin(x)', 'cos(x)', 'tan(x)', '-cos(x)'],
    correct: 1,
  },
  {
    id: 14, subject: 'Mathematics', difficulty: 'Medium',
    question: 'The distance between points (1,2) and (4,6) is:',
    options: ['3', '4', '5', '7'],
    correct: 2,
  },
  {
    id: 15, subject: 'Mathematics', difficulty: 'Hard',
    question: 'The integral of 1/x dx is:',
    options: ['x²/2 + C', 'ln|x| + C', '1/x² + C', 'e^x + C'],
    correct: 1,
  },
];
