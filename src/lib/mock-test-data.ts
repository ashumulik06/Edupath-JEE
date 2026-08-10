export interface MockQuestion {
  id: number;
  subject: 'Physics' | 'Chemistry' | 'Mathematics';
  q: string;
  options: string[];
  correct: number;
  type: 'mcq' | 'numerical';
  numericalAnswer?: number;
}

// 75 questions: 25 per subject (20 MCQ + 5 numerical-style as MCQ for simplicity)
export const mockTestQuestions: MockQuestion[] = [
  // PHYSICS (25)
  { id: 1, subject: 'Physics', q: 'A ball is thrown vertically upward with velocity 20 m/s. Maximum height reached is:', options: ['10 m', '20 m', '40 m', '5 m'], correct: 1, type: 'mcq' },
  { id: 2, subject: 'Physics', q: 'SI unit of force is:', options: ['Dyne', 'Newton', 'Joule', 'Watt'], correct: 1, type: 'mcq' },
  { id: 3, subject: 'Physics', q: 'Acceleration due to gravity on moon is approximately:', options: ['9.8 m/s²', '1.6 m/s²', '3.2 m/s²', '6.4 m/s²'], correct: 1, type: 'mcq' },
  { id: 4, subject: 'Physics', q: 'Work done by friction is always:', options: ['Positive', 'Negative', 'Zero', 'Depends on direction'], correct: 1, type: 'mcq' },
  { id: 5, subject: 'Physics', q: 'Which quantity is conserved in elastic collision?', options: ['Only momentum', 'Only KE', 'Both momentum and KE', 'Neither'], correct: 2, type: 'mcq' },
  { id: 6, subject: 'Physics', q: 'Dimensional formula of momentum is:', options: ['MLT⁻¹', 'MLT⁻²', 'ML²T⁻¹', 'ML²T⁻²'], correct: 0, type: 'mcq' },
  { id: 7, subject: 'Physics', q: 'Escape velocity from Earth is approximately:', options: ['7.9 km/s', '11.2 km/s', '15 km/s', '3 km/s'], correct: 1, type: 'mcq' },
  { id: 8, subject: 'Physics', q: 'Total internal reflection occurs when light travels from:', options: ['Rarer to denser', 'Denser to rarer', 'Same medium', 'Vacuum to air'], correct: 1, type: 'mcq' },
  { id: 9, subject: 'Physics', q: 'Resistance of a conductor is proportional to:', options: ['Length', 'Area', 'Volume', 'Temperature only'], correct: 0, type: 'mcq' },
  { id: 10, subject: 'Physics', q: 'Magnetic field inside a solenoid is:', options: ['Zero', 'Non-uniform', 'Uniform', 'Infinite'], correct: 2, type: 'mcq' },
  { id: 11, subject: 'Physics', q: 'EMF of a cell is measured by:', options: ['Ammeter', 'Voltmeter', 'Potentiometer', 'Galvanometer'], correct: 2, type: 'mcq' },
  { id: 12, subject: 'Physics', q: 'Photoelectric effect proves light is:', options: ['Wave', 'Particle', 'Both', 'Neither'], correct: 1, type: 'mcq' },
  { id: 13, subject: 'Physics', q: 'De Broglie wavelength λ = ?', options: ['h/p', 'h/E', 'p/h', 'E/h'], correct: 0, type: 'mcq' },
  { id: 14, subject: 'Physics', q: 'Nuclear force is:', options: ['Long range', 'Short range', 'Infinite range', 'Zero range'], correct: 1, type: 'mcq' },
  { id: 15, subject: 'Physics', q: 'Capacitance of parallel plate capacitor:', options: ['εA/d', 'εd/A', 'A/εd', 'd/εA'], correct: 0, type: 'mcq' },
  { id: 16, subject: 'Physics', q: 'Time period of simple pendulum: T = ?', options: ['2π√(l/g)', '2π√(g/l)', 'π√(l/g)', '2π(l/g)'], correct: 0, type: 'mcq' },
  { id: 17, subject: 'Physics', q: 'Young\'s modulus has dimensions of:', options: ['Force', 'Pressure', 'Energy', 'Power'], correct: 1, type: 'mcq' },
  { id: 18, subject: 'Physics', q: 'Bernoulli\'s theorem is based on:', options: ['Conservation of mass', 'Conservation of energy', 'Conservation of momentum', 'Newton\'s law'], correct: 1, type: 'mcq' },
  { id: 19, subject: 'Physics', q: 'Induced EMF in a coil is proportional to:', options: ['Flux', 'Rate of change of flux', 'Current', 'Resistance'], correct: 1, type: 'mcq' },
  { id: 20, subject: 'Physics', q: 'Which radiation has highest penetrating power?', options: ['Alpha', 'Beta', 'Gamma', 'All same'], correct: 2, type: 'mcq' },
  { id: 21, subject: 'Physics', q: 'A projectile is launched at 45° with 20 m/s. Range is approximately:', options: ['20 m', '40 m', '60 m', '80 m'], correct: 1, type: 'mcq' },
  { id: 22, subject: 'Physics', q: 'Two resistors 3Ω and 6Ω in parallel give:', options: ['9Ω', '2Ω', '4.5Ω', '1Ω'], correct: 1, type: 'mcq' },
  { id: 23, subject: 'Physics', q: 'Energy stored in capacitor: E = ?', options: ['½CV²', 'CV²', '½CV', 'CV'], correct: 0, type: 'mcq' },
  { id: 24, subject: 'Physics', q: 'Moment of inertia of solid sphere about diameter:', options: ['MR²', '2MR²/5', 'MR²/2', '2MR²/3'], correct: 1, type: 'mcq' },
  { id: 25, subject: 'Physics', q: 'Speed of light in vacuum is approximately:', options: ['3×10⁶ m/s', '3×10⁸ m/s', '3×10¹⁰ m/s', '3×10⁴ m/s'], correct: 1, type: 'mcq' },

  // CHEMISTRY (25)
  { id: 26, subject: 'Chemistry', q: 'Atomic number of Carbon is:', options: ['5', '6', '7', '8'], correct: 1, type: 'mcq' },
  { id: 27, subject: 'Chemistry', q: 'Oxidation state of Mn in KMnO₄:', options: ['+4', '+5', '+6', '+7'], correct: 3, type: 'mcq' },
  { id: 28, subject: 'Chemistry', q: 'Which is a noble gas?', options: ['Nitrogen', 'Oxygen', 'Neon', 'Chlorine'], correct: 2, type: 'mcq' },
  { id: 29, subject: 'Chemistry', q: 'pH of 0.01 M HCl solution:', options: ['1', '2', '3', '4'], correct: 1, type: 'mcq' },
  { id: 30, subject: 'Chemistry', q: 'Hybridization of C in ethylene:', options: ['sp', 'sp²', 'sp³', 'sp³d'], correct: 1, type: 'mcq' },
  { id: 31, subject: 'Chemistry', q: 'IUPAC name of acetone:', options: ['Propanone', 'Propanal', 'Propanol', 'Propanoic acid'], correct: 0, type: 'mcq' },
  { id: 32, subject: 'Chemistry', q: 'Which has highest electronegativity?', options: ['Na', 'Cl', 'F', 'O'], correct: 2, type: 'mcq' },
  { id: 33, subject: 'Chemistry', q: 'Molarity is expressed as:', options: ['mol/L', 'mol/kg', 'g/L', 'g/mol'], correct: 0, type: 'mcq' },
  { id: 34, subject: 'Chemistry', q: 'Number of bonds in N₂:', options: ['1', '2', '3', '4'], correct: 2, type: 'mcq' },
  { id: 35, subject: 'Chemistry', q: 'Catalyst changes:', options: ['Equilibrium position', 'Rate of reaction', 'ΔH', 'Products'], correct: 1, type: 'mcq' },
  { id: 36, subject: 'Chemistry', q: 'Ideal gas law: PV = ?', options: ['nRT', 'nR/T', 'RT/n', 'mRT'], correct: 0, type: 'mcq' },
  { id: 37, subject: 'Chemistry', q: 'Strongest reducing agent among alkali metals:', options: ['Li', 'Na', 'K', 'Cs'], correct: 0, type: 'mcq' },
  { id: 38, subject: 'Chemistry', q: 'Tautomerism is exhibited by:', options: ['Ethanol', 'Acetaldehyde', 'Methane', 'Benzene'], correct: 1, type: 'mcq' },
  { id: 39, subject: 'Chemistry', q: 'Crystal field theory explains:', options: ['Ionic bonding', 'Color of coordination compounds', 'Covalent bonding', 'Nuclear reactions'], correct: 1, type: 'mcq' },
  { id: 40, subject: 'Chemistry', q: 'Coordination number of Fe in [Fe(CN)₆]³⁻:', options: ['3', '4', '6', '8'], correct: 2, type: 'mcq' },
  { id: 41, subject: 'Chemistry', q: 'Rate law for first order: r = ?', options: ['k[A]', 'k[A]²', 'k', 'k[A]⁰'], correct: 0, type: 'mcq' },
  { id: 42, subject: 'Chemistry', q: 'Half-life of first order reaction:', options: ['0.693/k', 'k/0.693', '1/k', '2/k'], correct: 0, type: 'mcq' },
  { id: 43, subject: 'Chemistry', q: 'Colligative property depends on:', options: ['Nature of solute', 'Number of particles', 'Mass of solute', 'Size of particles'], correct: 1, type: 'mcq' },
  { id: 44, subject: 'Chemistry', q: 'Which is an electrophile?', options: ['NH₃', 'BF₃', 'H₂O', 'CH₃OH'], correct: 1, type: 'mcq' },
  { id: 45, subject: 'Chemistry', q: 'Grignard reagent is:', options: ['RMgX', 'RLi', 'RNa', 'RCu'], correct: 0, type: 'mcq' },
  { id: 46, subject: 'Chemistry', q: 'Dehydration of ethanol gives:', options: ['Ethane', 'Ethene', 'Ethanal', 'Ethanoic acid'], correct: 1, type: 'mcq' },
  { id: 47, subject: 'Chemistry', q: 'ΔG < 0 means reaction is:', options: ['Non-spontaneous', 'At equilibrium', 'Spontaneous', 'Impossible'], correct: 2, type: 'mcq' },
  { id: 48, subject: 'Chemistry', q: 'Buffer solution resists change in:', options: ['Temperature', 'pH', 'Volume', 'Pressure'], correct: 1, type: 'mcq' },
  { id: 49, subject: 'Chemistry', q: 'Fajan\'s rules predict:', options: ['Ionic character', 'Covalent character', 'Metallic character', 'Hydrogen bonding'], correct: 1, type: 'mcq' },
  { id: 50, subject: 'Chemistry', q: 'Number of isomers of C₄H₁₀:', options: ['1', '2', '3', '4'], correct: 1, type: 'mcq' },

  // MATHEMATICS (25)
  { id: 51, subject: 'Mathematics', q: 'Value of sin(90°):', options: ['0', '1', '-1', '1/2'], correct: 1, type: 'mcq' },
  { id: 52, subject: 'Mathematics', q: 'Derivative of cos(x):', options: ['sin(x)', '-sin(x)', 'cos(x)', '-cos(x)'], correct: 1, type: 'mcq' },
  { id: 53, subject: 'Mathematics', q: '∫sin(x)dx =', options: ['cos(x)+C', '-cos(x)+C', 'sin(x)+C', '-sin(x)+C'], correct: 1, type: 'mcq' },
  { id: 54, subject: 'Mathematics', q: 'Determinant of [[1,2],[3,4]] is:', options: ['-2', '2', '10', '-10'], correct: 0, type: 'mcq' },
  { id: 55, subject: 'Mathematics', q: 'Number of ways to arrange 4 letters:', options: ['4', '12', '24', '16'], correct: 2, type: 'mcq' },
  { id: 56, subject: 'Mathematics', q: 'P(A∪B) = P(A) + P(B) − ?', options: ['P(A)P(B)', 'P(A∩B)', 'P(A|B)', '0'], correct: 1, type: 'mcq' },
  { id: 57, subject: 'Mathematics', q: 'Eccentricity of parabola:', options: ['0', '0.5', '1', '2'], correct: 2, type: 'mcq' },
  { id: 58, subject: 'Mathematics', q: 'If f(x)=x², then f\'(3)=', options: ['3', '6', '9', '12'], correct: 1, type: 'mcq' },
  { id: 59, subject: 'Mathematics', q: 'log₂(8) =', options: ['2', '3', '4', '8'], correct: 1, type: 'mcq' },
  { id: 60, subject: 'Mathematics', q: 'A matrix with equal rows and columns is:', options: ['Rectangular', 'Square', 'Diagonal', 'Scalar'], correct: 1, type: 'mcq' },
  { id: 61, subject: 'Mathematics', q: 'Solution set of |x| < 3:', options: ['x < 3', '-3 < x < 3', 'x > -3', 'x < -3 or x > 3'], correct: 1, type: 'mcq' },
  { id: 62, subject: 'Mathematics', q: 'lim(x→0) (1+x)^(1/x) =', options: ['1', 'e', '∞', '0'], correct: 1, type: 'mcq' },
  { id: 63, subject: 'Mathematics', q: 'Rank of identity matrix of order 3:', options: ['0', '1', '2', '3'], correct: 3, type: 'mcq' },
  { id: 64, subject: 'Mathematics', q: '∫₀¹ x² dx =', options: ['1', '1/2', '1/3', '1/4'], correct: 2, type: 'mcq' },
  { id: 65, subject: 'Mathematics', q: 'General solution of sin(x)=0:', options: ['nπ', '2nπ', 'nπ/2', '(2n+1)π'], correct: 0, type: 'mcq' },
  { id: 66, subject: 'Mathematics', q: 'dy/dx of e^(2x):', options: ['e^(2x)', '2e^(2x)', 'e^(2x)/2', '2xe^(2x)'], correct: 1, type: 'mcq' },
  { id: 67, subject: 'Mathematics', q: 'Vector perpendicular to both a and b is:', options: ['a·b', 'a×b', 'a+b', 'a−b'], correct: 1, type: 'mcq' },
  { id: 68, subject: 'Mathematics', q: 'If A = {1,2,3}, number of subsets:', options: ['3', '6', '7', '8'], correct: 3, type: 'mcq' },
  { id: 69, subject: 'Mathematics', q: 'Mean of 2,4,6,8,10 is:', options: ['4', '5', '6', '7'], correct: 2, type: 'mcq' },
  { id: 70, subject: 'Mathematics', q: 'C(5,2) =', options: ['5', '10', '20', '25'], correct: 1, type: 'mcq' },
  { id: 71, subject: 'Mathematics', q: 'Equation of line with slope 2, y-intercept 3:', options: ['y=2x+3', 'y=3x+2', '2y=x+3', 'y=2x−3'], correct: 0, type: 'mcq' },
  { id: 72, subject: 'Mathematics', q: 'If z = 3+4i, |z| =', options: ['3', '4', '5', '7'], correct: 2, type: 'mcq' },
  { id: 73, subject: 'Mathematics', q: 'Sum of roots of x²−7x+12=0:', options: ['7', '-7', '12', '-12'], correct: 0, type: 'mcq' },
  { id: 74, subject: 'Mathematics', q: 'Area between y=x² and x-axis from 0 to 1:', options: ['1', '1/2', '1/3', '1/4'], correct: 2, type: 'mcq' },
  { id: 75, subject: 'Mathematics', q: 'tan(45°) =', options: ['0', '1', '√3', '1/√3'], correct: 1, type: 'mcq' },
];
