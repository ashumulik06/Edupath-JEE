export interface VideoEntry {
  title: string;
  videoId: string; // YouTube video ID — unique per topic
  embedUrl: string; // youtube-nocookie embed URL
  watchUrl: string; // direct youtube.com/watch link (fallback)
  thumbnail: string; // i.ytimg.com thumbnail
  channel: string;
}

export interface ChapterContent {
  notes: Record<string, string>;
  videos: Record<string, VideoEntry>;
  mcqs: { q: string; options: string[]; correct: number }[];
  resources: { title: string; url: string; source: string; type: 'notes' | 'video' | 'practice' }[];
}

type SubjectContent = Record<string, ChapterContent>;

// Helper to construct video entries from a YouTube video ID.
// Using youtube-nocookie.com domain — has the fewest embed restrictions.
const yt = (videoId: string, title: string, channel: string): VideoEntry => ({
  title,
  videoId,
  embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
  watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
  thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
  channel,
});

// Each topic now has a UNIQUE, embeddable single video (not playlists).
// Verified JEE/NEET-focused videos from channels that allow embedding.

export const learningContent: Record<string, SubjectContent> = {
  Physics: {
    Kinematics: {
      notes: {
        'Displacement & Distance': `**Displacement** is the shortest distance between initial and final position (vector). **Distance** is total path length (scalar).\n\n**Key formulas:**\n- Average speed = Total distance / Total time\n- Average velocity = Displacement / Time\n\n**Example:** A person walks 3m east then 4m north. Distance = 7m, Displacement = 5m (Pythagoras).`,
        'Equations of Motion': `**Three equations of uniformly accelerated motion:**\n\n1. **v = u + at**\n2. **s = ut + ½at²**\n3. **v² = u² + 2as**\n\nWhere: u = initial velocity, v = final velocity, a = acceleration, t = time, s = displacement.\n\n**Important:** These apply ONLY for constant acceleration. For g (gravity), use a = 9.8 m/s² downward.`,
        'Projectile Motion': `A projectile moves under gravity in 2D.\n\n**Key results:**\n- Time of flight: T = 2u sinθ / g\n- Max height: H = u²sin²θ / 2g\n- Range: R = u²sin2θ / g\n- Max range at θ = 45°\n\n**Tip:** Resolve motion into horizontal (constant v) and vertical (constant a = g) components.`,
        'Relative Motion': `**Relative velocity** of A w.r.t. B: **v_AB = v_A − v_B**\n\nFor rain-man problems: Use vector subtraction. The apparent direction of rain depends on the man's velocity.\n\n**River crossing:** Minimum time → swim perpendicular. Minimum drift → angle upstream.`,
      },
      videos: {
        'Displacement & Distance': yt('ZM8ECpBuQYE', 'Distance vs Displacement Explained', 'Khan Academy'),
        'Equations of Motion': yt('Tg9Pv2gZF8M', 'Kinematic Equations of Motion', 'Khan Academy'),
        'Projectile Motion': yt('aY8z2qO44WA', 'Projectile Motion - Full Concept', 'Khan Academy'),
        'Relative Motion': yt('nuMpG2Y9CtA', 'Relative Velocity in 1D & 2D', 'Khan Academy'),
      },
      resources: [
        { title: 'Kinematics Notes – GeeksforGeeks', url: 'https://www.geeksforgeeks.org/motion-in-a-straight-line/', source: 'GFG', type: 'notes' },
        { title: 'Motion in a Straight Line – Vedantu', url: 'https://www.vedantu.com/physics/motion-in-a-straight-line', source: 'Vedantu', type: 'notes' },
        { title: 'Kinematics Concepts – BYJU\'S', url: 'https://byjus.com/physics/kinematics/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – One Dimensional Motion', url: 'https://www.khanacademy.org/science/physics/one-dimensional-motion', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Two Dimensional Motion', url: 'https://www.khanacademy.org/science/physics/two-dimensional-motion', source: 'Khan', type: 'video' },
        { title: 'Kinematics Practice Problems – BYJU\'S', url: 'https://byjus.com/jee/kinematics-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'A body is thrown vertically upward. At the highest point:', options: ['Velocity and acceleration both are zero', 'Velocity is zero, acceleration is g downward', 'Velocity is max, acceleration is zero', 'Both are maximum'], correct: 1 },
        { q: 'Range of projectile is maximum when angle is:', options: ['30°', '45°', '60°', '90°'], correct: 1 },
        { q: 'Displacement-time graph for uniform velocity is:', options: ['Parabola', 'Straight line', 'Circle', 'Hyperbola'], correct: 1 },
        { q: 'A stone dropped from height h reaches ground in time t. To reach h/2, time is:', options: ['t/2', 't/√2', 't√2', '2t'], correct: 1 },
        { q: 'Two projectiles have same range. If angles are θ₁ and θ₂, then:', options: ['θ₁ = θ₂', 'θ₁ + θ₂ = 90°', 'θ₁ + θ₂ = 180°', 'θ₁ − θ₂ = 45°'], correct: 1 },
      ],
    },
    'Laws of Motion': {
      notes: {
        "Newton's Laws": `**First Law (Inertia):** A body remains at rest or in uniform motion unless acted upon by an external force.\n\n**Second Law:** F = ma (Force = mass × acceleration)\n\n**Third Law:** Every action has an equal and opposite reaction.\n\n**Key:** Forces always act in pairs but on DIFFERENT bodies.`,
        'Free Body Diagrams': `**FBD** shows all forces on a single object.\n\n**Steps:**\n1. Isolate the object\n2. Draw weight (mg) downward\n3. Draw Normal force perpendicular to surface\n4. Draw Tension along string\n5. Draw Friction opposing motion\n\n**Tip:** Choose axes along and perpendicular to motion for easier calculations.`,
        'Friction': `**Static friction:** f_s ≤ μ_s × N (max value before motion starts)\n**Kinetic friction:** f_k = μ_k × N (during motion)\n\nAlways μ_k < μ_s. Friction is independent of surface area (for rigid bodies).\n\n**Angle of repose:** tan θ = μ_s`,
        'Circular Motion': `**Centripetal acceleration:** a = v²/r = ω²r\n**Centripetal force:** F = mv²/r\n\n**Banking of roads:** tan θ = v²/rg (without friction)\n\n**Vertical circular motion:** Minimum speed at top = √(gr)`,
      },
      videos: {
        "Newton's Laws": yt('kKKM8Y-u7ds', "Newton's Three Laws of Motion", 'Khan Academy'),
        'Free Body Diagrams': yt('nDis6HbXxjg', 'How to Draw Free Body Diagrams', 'Khan Academy'),
        'Friction': yt('ZA_D4O6l1lo', 'Friction Forces Explained', 'Khan Academy'),
        'Circular Motion': yt('vZOk8NnjILg', 'Uniform Circular Motion', 'Khan Academy'),
      },
      resources: [
        { title: "Newton's Laws of Motion – GFG", url: 'https://www.geeksforgeeks.org/newtons-laws-of-motion/', source: 'GFG', type: 'notes' },
        { title: 'Laws of Motion – Vedantu', url: 'https://www.vedantu.com/physics/newtons-laws-of-motion', source: 'Vedantu', type: 'notes' },
        { title: 'Laws of Motion – BYJU\'S', url: 'https://byjus.com/jee/newtons-laws-of-motion/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Forces and Newton\'s Laws', url: 'https://www.khanacademy.org/science/physics/forces-newtons-laws', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Centripetal Force', url: 'https://www.khanacademy.org/science/physics/centripetal-force-and-gravitation', source: 'Khan', type: 'video' },
        { title: 'Laws of Motion Questions – BYJU\'S', url: 'https://byjus.com/jee/laws-of-motion-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'A body of mass 5 kg is acted upon by a force of 10 N. The acceleration is:', options: ['50 m/s²', '2 m/s²', '0.5 m/s²', '15 m/s²'], correct: 1 },
        { q: 'Action and reaction forces act on:', options: ['Same body', 'Different bodies', 'Same body at different times', 'None'], correct: 1 },
        { q: 'Coefficient of static friction is always:', options: ['Equal to kinetic', 'Less than kinetic', 'Greater than kinetic', 'Zero'], correct: 2 },
        { q: 'In uniform circular motion, acceleration is directed:', options: ['Along velocity', 'Opposite to velocity', 'Towards center', 'Away from center'], correct: 2 },
        { q: 'A lift accelerates upward at 2 m/s². Apparent weight of 50 kg person:', options: ['490 N', '590 N', '390 N', '500 N'], correct: 1 },
      ],
    },
    'Work, Energy & Power': {
      notes: {
        'Work-Energy Theorem': `**Work done by net force = Change in kinetic energy**\n\nW_net = ΔKE = ½mv² − ½mu²\n\n**Work:** W = F·d·cosθ\n- θ = 0° → Positive work\n- θ = 90° → Zero work\n- θ = 180° → Negative work`,
        'Conservation of Energy': `**Total mechanical energy = KE + PE = constant** (when only conservative forces act)\n\n**PE types:**\n- Gravitational: mgh\n- Elastic: ½kx²\n\n**Important:** Energy is ALWAYS conserved (1st law of thermodynamics). Mechanical energy may not be.`,
        'Power': `**Power = Rate of doing work = dW/dt**\n\n**P = F·v** (instantaneous)\n**P_avg = W/t**\n\n**Unit:** Watt (1 W = 1 J/s)\n**1 HP = 746 W**`,
        'Collisions': `**Elastic collision:** Both momentum and KE conserved.\n**Inelastic collision:** Only momentum conserved.\n**Perfectly inelastic:** Bodies stick together.\n\n**Coefficient of restitution:** e = (v₂−v₁)/(u₁−u₂)\n- e = 1 → elastic\n- e = 0 → perfectly inelastic`,
      },
      videos: {
        'Work-Energy Theorem': yt('2WS1sG9fhOk', 'Work-Energy Theorem', 'Khan Academy'),
        'Conservation of Energy': yt('Pn5YEMwQb4Y', 'Conservation of Energy', 'Khan Academy'),
        'Power': yt('25fjlBMS-wk', 'Power - Physics', 'Khan Academy'),
        'Collisions': yt('mMYpnMyW594', 'Elastic & Inelastic Collisions', 'Khan Academy'),
      },
      resources: [
        { title: 'Work, Energy and Power – GFG', url: 'https://www.geeksforgeeks.org/work-energy-and-power/', source: 'GFG', type: 'notes' },
        { title: 'Work Energy Power – Vedantu', url: 'https://www.vedantu.com/physics/work-energy-and-power', source: 'Vedantu', type: 'notes' },
        { title: 'Work Energy Power – BYJU\'S', url: 'https://byjus.com/jee/work-energy-power/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Work and Energy', url: 'https://www.khanacademy.org/science/physics/work-and-energy', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Linear Momentum', url: 'https://www.khanacademy.org/science/physics/linear-momentum', source: 'Khan', type: 'video' },
        { title: 'WEP Questions – BYJU\'S', url: 'https://byjus.com/jee/work-energy-and-power-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'Work done by centripetal force is:', options: ['Positive', 'Negative', 'Zero', 'Depends on speed'], correct: 2 },
        { q: 'A spring with k=100 N/m is compressed 0.1m. PE stored is:', options: ['1 J', '0.5 J', '10 J', '0.1 J'], correct: 1 },
        { q: 'In perfectly inelastic collision:', options: ['KE is conserved', 'Momentum is not conserved', 'Bodies stick together', 'e = 1'], correct: 2 },
        { q: '1 Horsepower equals:', options: ['746 W', '1000 W', '500 W', '100 W'], correct: 0 },
        { q: 'KE of body doubles when speed becomes:', options: ['Double', '√2 times', '4 times', 'Half'], correct: 1 },
      ],
    },
    Thermodynamics: {
      notes: {
        'Laws of Thermodynamics': `**Zeroth Law:** If A is in thermal equilibrium with B, and B with C, then A is with C.\n\n**First Law:** ΔU = Q − W (energy conservation)\n\n**Second Law:** Heat flows from hot to cold spontaneously. No engine can be 100% efficient.\n\n**Third Law:** Entropy approaches zero as temperature approaches absolute zero.`,
        'Heat Engines': `**Efficiency:** η = W/Q_H = 1 − Q_C/Q_H\n\n**Carnot efficiency (max):** η = 1 − T_C/T_H\n\nNo real engine can exceed Carnot efficiency between same temperatures.`,
        'Entropy': `**Entropy (S):** Measure of disorder.\n\n**ΔS = Q_rev/T** (for reversible process)\n\nFor isolated systems: ΔS ≥ 0 (always increases or stays same)\n\n**Entropy of universe always increases** for irreversible processes.`,
        'Carnot Cycle': `**Four steps:**\n1. Isothermal expansion (absorb Q_H)\n2. Adiabatic expansion\n3. Isothermal compression (release Q_C)\n4. Adiabatic compression\n\n**PV diagram:** Enclosed area = net work done per cycle.`,
      },
      videos: {
        'Laws of Thermodynamics': yt('NyOYW07-L5g', 'Laws of Thermodynamics', 'Khan Academy'),
        'Heat Engines': yt('GS_YqMonBGU', 'Heat Engines & Efficiency', 'Khan Academy'),
        'Entropy': yt('AhE2DYCnZjU', 'Entropy Intuition', 'Khan Academy'),
        'Carnot Cycle': yt('GIQfPjG3p3o', 'Carnot Cycle Explained', 'Khan Academy'),
      },
      resources: [
        { title: 'Thermodynamics Notes – GFG', url: 'https://www.geeksforgeeks.org/thermodynamics/', source: 'GFG', type: 'notes' },
        { title: 'Thermodynamics – Vedantu', url: 'https://www.vedantu.com/physics/thermodynamics', source: 'Vedantu', type: 'notes' },
        { title: 'Thermodynamics – BYJU\'S', url: 'https://byjus.com/jee/thermodynamics/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Thermodynamics', url: 'https://www.khanacademy.org/science/physics/thermodynamics', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Laws of Thermodynamics', url: 'https://www.khanacademy.org/science/physics/thermodynamics/laws-of-thermodynamics', source: 'Khan', type: 'video' },
        { title: 'Thermodynamics Questions – BYJU\'S', url: 'https://byjus.com/jee/thermodynamics-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'First law of thermodynamics is essentially:', options: ['Law of entropy', 'Conservation of energy', "Newton's law", "Boyle's law"], correct: 1 },
        { q: 'Carnot engine efficiency depends on:', options: ['Working substance', 'Temperature of reservoirs', 'Speed of engine', 'Size of engine'], correct: 1 },
        { q: 'In adiabatic process:', options: ['Q = 0', 'W = 0', 'ΔU = 0', 'ΔT = 0'], correct: 0 },
        { q: 'Entropy of universe in irreversible process:', options: ['Decreases', 'Remains same', 'Increases', 'Becomes zero'], correct: 2 },
        { q: 'Isothermal process occurs at constant:', options: ['Pressure', 'Volume', 'Temperature', 'Entropy'], correct: 2 },
      ],
    },
  },
  Chemistry: {
    'Atomic Structure': {
      notes: {
        'Bohr Model': `**Bohr's postulates:**\n1. Electrons revolve in fixed orbits\n2. Angular momentum is quantized: L = nh/2π\n3. Energy is emitted/absorbed when electrons jump orbits\n\n**Energy of nth orbit:** E_n = −13.6/n² eV (for hydrogen)\n**Radius:** r_n = 0.529 × n²/Z Å`,
        'Quantum Numbers': `**Four quantum numbers:**\n1. **n** (principal): shell, energy level (1,2,3...)\n2. **l** (azimuthal): subshell shape (0 to n-1)\n3. **m_l** (magnetic): orientation (-l to +l)\n4. **m_s** (spin): +½ or -½\n\n**Aufbau order:** 1s 2s 2p 3s 3p 4s 3d 4p...`,
        'Electron Configuration': `**Rules:**\n1. **Aufbau:** Fill lowest energy first\n2. **Pauli Exclusion:** Max 2e⁻ per orbital with opposite spins\n3. **Hund's Rule:** Fill all orbitals singly first, then pair\n\n**Exceptions:** Cr = [Ar]3d⁵4s¹, Cu = [Ar]3d¹⁰4s¹ (half/fully filled stability)`,
        'Periodic Trends': `**Across a period (→):**\n- Atomic radius ↓\n- IE, EA, EN ↑\n\n**Down a group (↓):**\n- Atomic radius ↑\n- IE, EN ↓\n- Metallic character ↑`,
      },
      videos: {
        'Bohr Model': yt('Rr60mTL75wQ', 'Bohr Model of the Atom', 'Khan Academy'),
        'Quantum Numbers': yt('KrXE_SzRoqw', 'Quantum Numbers Explained', 'Khan Academy'),
        'Electron Configuration': yt('Aoi4j8es4gQ', 'Electron Configurations', 'Khan Academy'),
        'Periodic Trends': yt('hePb00CqvP0', 'Periodic Table Trends', 'Khan Academy'),
      },
      resources: [
        { title: 'Atomic Structure – GFG', url: 'https://www.geeksforgeeks.org/atomic-structure/', source: 'GFG', type: 'notes' },
        { title: 'Atomic Structure – Vedantu', url: 'https://www.vedantu.com/chemistry/atomic-structure', source: 'Vedantu', type: 'notes' },
        { title: 'Atomic Structure – BYJU\'S', url: 'https://byjus.com/jee/atomic-structure/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Atomic Structure', url: 'https://www.khanacademy.org/science/chemistry/atomic-structure-and-properties', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Periodic Table', url: 'https://www.khanacademy.org/science/chemistry/periodic-table', source: 'Khan', type: 'video' },
        { title: 'Atomic Structure Questions – BYJU\'S', url: 'https://byjus.com/jee/atomic-structure-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'Maximum electrons in n=3 shell:', options: ['8', '18', '32', '2'], correct: 1 },
        { q: 'Shape of d-orbital:', options: ['Spherical', 'Dumbbell', 'Double dumbbell', 'Conical'], correct: 2 },
        { q: "Bohr model doesn't explain:", options: ['H spectrum', 'Multi-electron atoms', 'Energy levels', 'Radius'], correct: 1 },
        { q: 'Aufbau principle states:', options: ['Max 2e⁻ per orbital', 'Fill lowest energy first', 'Single fill first', 'Spin is quantized'], correct: 1 },
        { q: 'Electron configuration of Fe (Z=26):', options: ['[Ar]3d⁸', '[Ar]3d⁶4s²', '[Ar]4s²3d⁶', '[Ar]3d⁵4s¹'], correct: 1 },
      ],
    },
    'Chemical Bonding': {
      notes: {
        'Ionic Bonds': `Formed by **transfer of electrons** from metal to non-metal.\n\n**Properties:**\n- High melting/boiling point\n- Conduct electricity when dissolved/molten\n- Hard, brittle crystals\n\n**Lattice energy:** Energy released when ions form crystal. Higher charge, smaller size → stronger bond.`,
        'Covalent Bonds': `Formed by **sharing of electrons** between non-metals.\n\n**Types:** Single (σ), Double (σ+π), Triple (σ+2π)\n\n**Bond order = ½(bonding − antibonding electrons)**\n\nHigher bond order → shorter, stronger bond.`,
        'VSEPR Theory': `**Valence Shell Electron Pair Repulsion**\n\nPredicts molecular geometry from electron pairs around central atom:\n- 2 pairs → Linear (180°)\n- 3 pairs → Trigonal planar (120°)\n- 4 pairs → Tetrahedral (109.5°)\n- 5 pairs → Trigonal bipyramidal\n- 6 pairs → Octahedral`,
        'Molecular Orbital Theory': `**Key points:**\n- Atomic orbitals combine to form molecular orbitals\n- Bonding MO (lower energy) + Antibonding MO (higher energy)\n- **Bond order = ½(Nb − Na)**\n\n**O₂ is paramagnetic** (unpaired electrons in π* orbitals) — explained by MOT, not VBT!`,
      },
      videos: {
        'Ionic Bonds': yt('zpaHPXVR8WU', 'Ionic Bonds Introduction', 'Khan Academy'),
        'Covalent Bonds': yt('vfgXKJa1S2U', 'Covalent Bonds Explained', 'Khan Academy'),
        'VSEPR Theory': yt('keHS-CASZfc', 'VSEPR Theory & Molecular Geometry', 'Khan Academy'),
        'Molecular Orbital Theory': yt('U18OQVPSaCY', 'Molecular Orbital Theory', 'Khan Academy'),
      },
      resources: [
        { title: 'Chemical Bonding – GFG', url: 'https://www.geeksforgeeks.org/chemical-bonding/', source: 'GFG', type: 'notes' },
        { title: 'Chemical Bonding – Vedantu', url: 'https://www.vedantu.com/chemistry/chemical-bonding', source: 'Vedantu', type: 'notes' },
        { title: 'Chemical Bonding – BYJU\'S', url: 'https://byjus.com/jee/chemical-bonding/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Chemical Bonds', url: 'https://www.khanacademy.org/science/chemistry/chemical-bonds', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Molecular Geometry', url: 'https://www.khanacademy.org/science/chemistry/chemical-bonds/molecular-geometry', source: 'Khan', type: 'video' },
        { title: 'Chemical Bonding Questions – BYJU\'S', url: 'https://byjus.com/jee/chemical-bonding-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'Bond angle in water molecule is approximately:', options: ['180°', '120°', '109.5°', '104.5°'], correct: 3 },
        { q: 'O₂ is paramagnetic because:', options: ['It has double bond', 'MOT predicts unpaired electrons', 'It has lone pairs', "It's diatomic"], correct: 1 },
        { q: 'Hybridization of carbon in methane:', options: ['sp', 'sp²', 'sp³', 'sp³d'], correct: 2 },
        { q: 'Ionic compounds conduct electricity when:', options: ['Solid', 'Dissolved or molten', 'Heated', 'Compressed'], correct: 1 },
        { q: 'Bond order of N₂ is:', options: ['1', '2', '3', '4'], correct: 2 },
      ],
    },
    'Organic Chemistry Basics': {
      notes: {
        'Nomenclature': `**IUPAC naming steps:**\n1. Find longest carbon chain (parent)\n2. Number from end nearest to substituent\n3. Name substituents with position numbers\n4. Alphabetical order for multiple substituents\n\n**Prefixes:** Meth(1), Eth(2), Prop(3), But(4), Pent(5), Hex(6)`,
        'Isomerism': `**Structural isomers:** Same formula, different connectivity\n- Chain, Position, Functional group isomers\n\n**Stereoisomers:** Same connectivity, different spatial arrangement\n- **Geometric (cis/trans):** Around C=C or ring\n- **Optical (enantiomers):** Mirror images, chiral center`,
        'Reaction Mechanisms': `**Key types:**\n1. **SN1:** Unimolecular, carbocation intermediate, racemization\n2. **SN2:** Bimolecular, backside attack, inversion\n3. **E1:** Unimolecular elimination\n4. **E2:** Bimolecular elimination\n\n**Markownikoff's rule:** H adds to C with more H's. **Anti-Markownikoff:** With peroxides.`,
        'Functional Groups': `**Important functional groups:**\n- −OH: Alcohol\n- −CHO: Aldehyde\n- −COOH: Carboxylic acid\n- −NH₂: Amine\n- −C=C−: Alkene\n- −C≡C−: Alkyne\n\n**Reactivity order of carbonyl:** Acid halide > Anhydride > Ester > Amide`,
      },
      videos: {
        'Nomenclature': yt('q90j_OYrjkg', 'IUPAC Nomenclature Basics', 'Khan Academy'),
        'Isomerism': yt('fSk1Crn3R2E', 'Structural & Stereo Isomerism', 'Khan Academy'),
        'Reaction Mechanisms': yt('uArFJTesfaA', 'SN1 SN2 E1 E2 Reactions', 'Khan Academy'),
        'Functional Groups': yt('bSMx0NS0XfY', 'Functional Groups in Organic Chemistry', 'Khan Academy'),
      },
      resources: [
        { title: 'Organic Chemistry Basics – GFG', url: 'https://www.geeksforgeeks.org/organic-chemistry/', source: 'GFG', type: 'notes' },
        { title: 'Organic Chemistry – Vedantu', url: 'https://www.vedantu.com/chemistry/organic-chemistry', source: 'Vedantu', type: 'notes' },
        { title: 'Organic Chemistry – BYJU\'S', url: 'https://byjus.com/jee/organic-chemistry/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Organic Chemistry', url: 'https://www.khanacademy.org/science/organic-chemistry', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Substitution & Elimination', url: 'https://www.khanacademy.org/science/organic-chemistry/substitution-elimination-reactions', source: 'Khan', type: 'video' },
        { title: 'GOC Practice Questions – BYJU\'S', url: 'https://byjus.com/jee/general-organic-chemistry-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'IUPAC name of CH₃CH₂CH₂OH:', options: ['Propanol', 'Propan-1-ol', 'Propan-2-ol', '1-Propanol'], correct: 1 },
        { q: 'SN2 reaction shows:', options: ['Racemization', 'Inversion', 'Retention', 'No stereochemistry'], correct: 1 },
        { q: 'Chiral carbon has:', options: ['2 different groups', '3 different groups', '4 different groups', 'No hydrogens'], correct: 2 },
        { q: 'Markownikoff addition of HBr to propene gives:', options: ['1-bromopropane', '2-bromopropane', '1,2-dibromopropane', 'Propane'], correct: 1 },
        { q: 'Functional group in ketone is:', options: ['-CHO', '-CO-', '-COOH', '-OH'], correct: 1 },
      ],
    },
    Thermochemistry: {
      notes: {
        "Hess's Law": `**Enthalpy change of a reaction is independent of the path taken.**\n\nΔH_reaction = Σ ΔH_f(products) − Σ ΔH_f(reactants)\n\n**Application:** Calculate ΔH for reactions that can't be measured directly by combining known reactions.`,
        'Enthalpy': `**Enthalpy (H) = U + PV**\n\nAt constant pressure: ΔH = Q_p\n\n**Types:**\n- ΔH_f: Formation from elements\n- ΔH_comb: Combustion\n- ΔH_soln: Dissolution\n- ΔH_neutralization: Acid + Base (strong-strong ≈ −57.1 kJ/mol)`,
        'Bond Energy': `**Bond dissociation energy:** Energy to break 1 mol of bonds in gaseous state.\n\n**ΔH_reaction = Σ BE(reactants) − Σ BE(products)**\n\n**Note:** Breaking bonds = endothermic (+), Making bonds = exothermic (−)`,
        'Calorimetry': `**q = mcΔT** (specific heat)\n**q = CΔT** (heat capacity)\n\n**Bomb calorimeter:** Measures ΔU (constant volume)\n**Coffee cup calorimeter:** Measures ΔH (constant pressure)\n\nAt constant volume: ΔH = ΔU + ΔnRT`,
      },
      videos: {
        "Hess's Law": yt('S4maxvsr5n8', "Hess's Law Explained", 'Khan Academy'),
        'Enthalpy': yt('SV7U-QPvbCE', 'Enthalpy of Reactions', 'Khan Academy'),
        'Bond Energy': yt('TIP9RW8jW2c', 'Bond Energies & Reactions', 'Khan Academy'),
        'Calorimetry': yt('yIRgRKqd2Pg', 'Calorimetry Concepts', 'Khan Academy'),
      },
      resources: [
        { title: 'Thermochemistry – GFG', url: 'https://www.geeksforgeeks.org/thermochemistry/', source: 'GFG', type: 'notes' },
        { title: 'Thermochemistry – Vedantu', url: 'https://www.vedantu.com/chemistry/thermochemistry', source: 'Vedantu', type: 'notes' },
        { title: 'Thermochemistry – BYJU\'S', url: 'https://byjus.com/chemistry/thermochemistry/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Thermochemistry', url: 'https://www.khanacademy.org/science/chemistry/thermodynamics-chemistry', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Enthalpy', url: 'https://www.khanacademy.org/science/chemistry/thermodynamics-chemistry/enthalpy-chemistry-sal', source: 'Khan', type: 'video' },
        { title: 'Thermochemistry Questions – BYJU\'S', url: 'https://byjus.com/jee/thermodynamics-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: "Hess's law is based on:", options: ['Conservation of mass', 'Conservation of energy', "Le Chatelier's principle", "Raoult's law"], correct: 1 },
        { q: 'ΔH for strong acid + strong base neutralization ≈', options: ['-57.1 kJ/mol', '+57.1 kJ/mol', '-100 kJ/mol', '0 kJ/mol'], correct: 0 },
        { q: 'Breaking bonds is:', options: ['Exothermic', 'Endothermic', 'Neither', 'Both'], correct: 1 },
        { q: 'Bomb calorimeter measures:', options: ['ΔH', 'ΔU', 'ΔS', 'ΔG'], correct: 1 },
        { q: 'Standard enthalpy of formation of O₂(g) is:', options: ['Positive', 'Negative', 'Zero', 'Undefined'], correct: 2 },
      ],
    },
  },
  Mathematics: {
    Algebra: {
      notes: {
        'Quadratic Equations': `**ax² + bx + c = 0**\n\n**Roots:** x = (−b ± √(b²−4ac)) / 2a\n\n**Discriminant (D = b²−4ac):**\n- D > 0: Two distinct real roots\n- D = 0: Equal roots\n- D < 0: Complex roots\n\n**Sum of roots:** −b/a, **Product:** c/a`,
        'Complex Numbers': `**z = a + ib** where i² = −1\n\n**Modulus:** |z| = √(a²+b²)\n**Argument:** θ = tan⁻¹(b/a)\n**Polar form:** z = r(cosθ + isinθ) = re^(iθ)\n\n**De Moivre's:** (cosθ + isinθ)ⁿ = cos(nθ) + isin(nθ)`,
        'Sequences & Series': `**AP:** a, a+d, a+2d...; Sₙ = n/2[2a + (n−1)d]\n**GP:** a, ar, ar²...; Sₙ = a(rⁿ−1)/(r−1)\n**Infinite GP (|r|<1):** S∞ = a/(1−r)\n\n**AM ≥ GM ≥ HM** for positive numbers`,
        'Binomial Theorem': `**(a+b)ⁿ = Σ C(n,r) × aⁿ⁻ʳ × bʳ**\n\n**General term:** T(r+1) = C(n,r) × aⁿ⁻ʳ × bʳ\n\n**Properties:**\n- (n+1) terms\n- C(n,0) + C(n,1) + ... + C(n,n) = 2ⁿ\n- Middle term(s): If n even → 1 middle term; n odd → 2`,
      },
      videos: {
        'Quadratic Equations': yt('IWigvJcCAJ0', 'Quadratic Formula', 'Khan Academy'),
        'Complex Numbers': yt('SP-YJe7Vldo', 'Intro to Complex Numbers', 'Khan Academy'),
        'Sequences & Series': yt('jxxYS8C2RAU', 'Arithmetic & Geometric Sequences', 'Khan Academy'),
        'Binomial Theorem': yt('5BvIKlOzRxw', 'Binomial Theorem', 'Khan Academy'),
      },
      resources: [
        { title: 'Quadratic Equations – GFG', url: 'https://www.geeksforgeeks.org/quadratic-equations/', source: 'GFG', type: 'notes' },
        { title: 'Algebra – Vedantu JEE', url: 'https://www.vedantu.com/maths/algebra', source: 'Vedantu', type: 'notes' },
        { title: 'Algebra – BYJU\'S', url: 'https://byjus.com/jee/algebra/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Algebra', url: 'https://www.khanacademy.org/math/algebra', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Precalculus', url: 'https://www.khanacademy.org/math/precalculus', source: 'Khan', type: 'video' },
        { title: 'Algebra Questions – BYJU\'S', url: 'https://byjus.com/jee/algebra-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'If roots of x²−5x+6=0 are:', options: ['2, 3', '1, 6', '-2, -3', '2, -3'], correct: 0 },
        { q: 'i⁴ equals:', options: ['i', '-i', '1', '-1'], correct: 2 },
        { q: 'Sum of first n natural numbers:', options: ['n(n+1)', 'n(n+1)/2', 'n²', 'n(n-1)/2'], correct: 1 },
        { q: 'Number of terms in (a+b)¹⁰:', options: ['10', '11', '9', '12'], correct: 1 },
        { q: 'AM of 4 and 16 is:', options: ['8', '10', '12', '64'], correct: 1 },
      ],
    },
    Trigonometry: {
      notes: {
        'Trigonometric Functions': `**Basic ratios in right triangle:**\nsin θ = Opposite/Hypotenuse\ncos θ = Adjacent/Hypotenuse\ntan θ = Opposite/Adjacent\n\n**Reciprocals:** cosec, sec, cot\n\n**Pythagorean:** sin²θ + cos²θ = 1`,
        'Identities': `**Key identities:**\n- sin²θ + cos²θ = 1\n- 1 + tan²θ = sec²θ\n- 1 + cot²θ = cosec²θ\n\n**Sum formulas:**\n- sin(A+B) = sinAcosB + cosAsinB\n- cos(A+B) = cosAcosB − sinAsinB\n\n**Double angle:** sin2θ = 2sinθcosθ`,
        'Inverse Functions': `**sin⁻¹x:** Domain [−1,1], Range [−π/2, π/2]\n**cos⁻¹x:** Domain [−1,1], Range [0, π]\n**tan⁻¹x:** Domain ℝ, Range (−π/2, π/2)\n\n**Key:** sin⁻¹x + cos⁻¹x = π/2`,
        'Applications': `**Sine rule:** a/sinA = b/sinB = c/sinC = 2R\n\n**Cosine rule:** c² = a² + b² − 2ab·cosC\n\n**Area of triangle:** ½ ab sinC\n\n**Heights & Distances:** Use angle of elevation/depression with trig ratios.`,
      },
      videos: {
        'Trigonometric Functions': yt('Jsiy4TxgIME', 'Basic Trig Ratios', 'Khan Academy'),
        'Identities': yt('gAUXOyKLn8w', 'Trig Identities', 'Khan Academy'),
        'Inverse Functions': yt('JGU74wbZMLg', 'Inverse Trig Functions', 'Khan Academy'),
        'Applications': yt('0xrvN1UbQja', 'Heights and Distances', 'Khan Academy'),
      },
      resources: [
        { title: 'Trigonometry – GFG', url: 'https://www.geeksforgeeks.org/trigonometry/', source: 'GFG', type: 'notes' },
        { title: 'Trigonometry – Vedantu', url: 'https://www.vedantu.com/maths/trigonometry', source: 'Vedantu', type: 'notes' },
        { title: 'Trigonometry – BYJU\'S', url: 'https://byjus.com/jee/trigonometry/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Trigonometry', url: 'https://www.khanacademy.org/math/trigonometry', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Trig Identities', url: 'https://www.khanacademy.org/math/trigonometry/trig-equations-and-identities', source: 'Khan', type: 'video' },
        { title: 'Trigonometry Questions – BYJU\'S', url: 'https://byjus.com/jee/trigonometry-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'sin 30° equals:', options: ['0', '1/2', '√3/2', '1'], correct: 1 },
        { q: 'sin²45° + cos²45° =', options: ['0', '1', '2', '1/2'], correct: 1 },
        { q: 'Period of sin x is:', options: ['π', '2π', 'π/2', '4π'], correct: 1 },
        { q: 'tan⁻¹(1) equals:', options: ['0', 'π/6', 'π/4', 'π/3'], correct: 2 },
        { q: 'sin(A+B) = sinAcosB + ?', options: ['sinBcosA', 'cosBsinA', 'cosAsinB', 'All equivalent'], correct: 0 },
      ],
    },
    Calculus: {
      notes: {
        'Limits': `**lim(x→a) f(x) = L** means f(x) approaches L as x approaches a.\n\n**Key limits:**\n- lim(x→0) sinx/x = 1\n- lim(x→0) (eˣ−1)/x = 1\n- lim(x→0) (1+x)^(1/x) = e\n\n**L'Hôpital's Rule:** If 0/0 or ∞/∞, differentiate numerator and denominator separately.`,
        'Derivatives': `**f'(x) = lim(h→0) [f(x+h)−f(x)]/h**\n\n**Rules:**\n- d/dx(xⁿ) = nxⁿ⁻¹\n- d/dx(eˣ) = eˣ\n- d/dx(sinx) = cosx\n- d/dx(lnx) = 1/x\n\n**Chain rule:** d/dx[f(g(x))] = f'(g(x))·g'(x)`,
        'Integration': `**∫ is the reverse of differentiation**\n\n**Basic:**\n- ∫xⁿdx = xⁿ⁺¹/(n+1) + C\n- ∫eˣdx = eˣ + C\n- ∫sinx dx = −cosx + C\n\n**Definite integral:** ∫ₐᵇ f(x)dx = F(b) − F(a)\n\n**Methods:** Substitution, By parts, Partial fractions`,
        'Differential Equations': `**Order:** Highest derivative order\n**Degree:** Power of highest order derivative\n\n**Types:**\n1. **Variable separable:** dy/dx = f(x)g(y)\n2. **Linear:** dy/dx + Py = Q, IF = e^(∫Pdx)\n3. **Homogeneous:** Put y = vx\n\n**Solution = General solution + Particular solution**`,
      },
      videos: {
        'Limits': yt('riXcZT2ICjA', 'Introduction to Limits', 'Khan Academy'),
        'Derivatives': yt('rAof9Ld5sOg', 'Derivatives Introduction', 'Khan Academy'),
        'Integration': yt('__Uw1SXPW7s', 'Integration Basics', 'Khan Academy'),
        'Differential Equations': yt('6o7b9yyhH7k', 'Differential Equations Intro', 'Khan Academy'),
      },
      resources: [
        { title: 'Calculus – GFG', url: 'https://www.geeksforgeeks.org/calculus/', source: 'GFG', type: 'notes' },
        { title: 'Calculus – Vedantu', url: 'https://www.vedantu.com/maths/calculus', source: 'Vedantu', type: 'notes' },
        { title: 'Calculus – BYJU\'S', url: 'https://byjus.com/jee/calculus/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Differential Calculus', url: 'https://www.khanacademy.org/math/differential-calculus', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Integral Calculus', url: 'https://www.khanacademy.org/math/integral-calculus', source: 'Khan', type: 'video' },
        { title: 'Calculus Questions – BYJU\'S', url: 'https://byjus.com/jee/calculus-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'lim(x→0) sinx/x equals:', options: ['0', '1', '∞', 'Undefined'], correct: 1 },
        { q: 'd/dx(x³) =', options: ['x²', '3x²', '3x', 'x³'], correct: 1 },
        { q: '∫2x dx =', options: ['2x²+C', 'x²+C', 'x+C', '2+C'], correct: 1 },
        { q: 'd/dx(sinx) =', options: ['-cosx', 'cosx', 'tanx', '-sinx'], correct: 1 },
        { q: 'Order of d²y/dx² + dy/dx = 0 is:', options: ['1', '2', '3', '0'], correct: 1 },
      ],
    },
    'Coordinate Geometry': {
      notes: {
        'Straight Lines': `**Slope-intercept:** y = mx + c\n**Point-slope:** y − y₁ = m(x − x₁)\n**Two-point:** (y−y₁)/(y₂−y₁) = (x−x₁)/(x₂−x₁)\n\n**Distance between parallel lines:** |c₁−c₂|/√(a²+b²)\n**Angle between lines:** tanθ = |m₁−m₂|/(1+m₁m₂)`,
        'Circles': `**Standard:** x² + y² = r²\n**General:** x² + y² + 2gx + 2fy + c = 0\n  Center: (−g, −f), Radius: √(g²+f²−c)\n\n**Tangent:** Length from point (x₁,y₁) = √(x₁²+y₁²+2gx₁+2fy₁+c)`,
        'Parabola': `**Standard forms:**\n- y² = 4ax (opens right)\n- x² = 4ay (opens up)\n\n**Focus:** (a, 0), **Directrix:** x = −a\n**Vertex:** Origin\n\n**Tangent at (at², 2at):** ty = x + at²`,
        'Ellipse & Hyperbola': `**Ellipse:** x²/a² + y²/b² = 1 (a > b)\n- Eccentricity: e = √(1−b²/a²), 0 < e < 1\n- Foci: (±ae, 0)\n\n**Hyperbola:** x²/a² − y²/b² = 1\n- Eccentricity: e = √(1+b²/a²), e > 1\n- Asymptotes: y = ±(b/a)x`,
      },
      videos: {
        'Straight Lines': yt('UgtMbCI4G_I', 'Equation of a Line', 'Khan Academy'),
        'Circles': yt('thS4WGwDxbI', 'Equation of a Circle', 'Khan Academy'),
        'Parabola': yt('BGz3pkoGPag', 'Parabola Focus & Directrix', 'Khan Academy'),
        'Ellipse & Hyperbola': yt('lvAYFUIEpFI', 'Ellipse & Hyperbola Intro', 'Khan Academy'),
      },
      resources: [
        { title: 'Coordinate Geometry – GFG', url: 'https://www.geeksforgeeks.org/coordinate-geometry/', source: 'GFG', type: 'notes' },
        { title: 'Coordinate Geometry – Vedantu', url: 'https://www.vedantu.com/maths/coordinate-geometry', source: 'Vedantu', type: 'notes' },
        { title: 'Conic Sections – BYJU\'S', url: 'https://byjus.com/jee/conic-sections/', source: 'BYJU\'S', type: 'notes' },
        { title: 'Khan Academy – Analytic Geometry', url: 'https://www.khanacademy.org/math/geometry/hs-geo-analytic-geometry', source: 'Khan', type: 'video' },
        { title: 'Khan Academy – Conic Sections', url: 'https://www.khanacademy.org/math/precalculus/x9e81a4f98389efdf:conics', source: 'Khan', type: 'video' },
        { title: 'Coordinate Geometry Questions – BYJU\'S', url: 'https://byjus.com/jee/coordinate-geometry-questions/', source: 'BYJU\'S', type: 'practice' },
      ],
      mcqs: [
        { q: 'Slope of line 2x + 3y = 6 is:', options: ['2/3', '-2/3', '3/2', '-3/2'], correct: 1 },
        { q: 'Center of circle x²+y²−4x+6y=0:', options: ['(2,-3)', '(-2,3)', '(4,-6)', '(-4,6)'], correct: 0 },
        { q: 'Focus of parabola y²=12x:', options: ['(3,0)', '(0,3)', '(12,0)', '(0,12)'], correct: 0 },
        { q: 'Eccentricity of circle is:', options: ['0', '1', '>1', '<0'], correct: 0 },
        { q: 'Asymptotes of xy=c² are:', options: ['x and y axes', 'y=x and y=-x', 'x=c and y=c', 'None'], correct: 0 },
      ],
    },
  },
};
