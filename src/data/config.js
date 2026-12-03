// ============================================================
// EDIT EVERYTHING HERE. Drop these files into /public:
//   profile.jpg
//   Akash_P_Resume.pdf
//   cert-internship.jpg
// ============================================================

export const profile = {
  name: 'Akash P',
  title: 'Software Developer | UI/UX Designer',
  location: 'Arakkonam, Tamil Nadu, India',
  email: 'mrakashp0507@gmail.com',
  phone: '6385557748',
  photo: '/profile.jpg',
  resume: '/Akash_P_Resume.pdf',
  profileText:
    'Third-year Information Technology student with an interest in software development, ' +
    'full-stack development, artificial intelligence and UI/UX design. I enjoy building ' +
    'practical solutions, learning modern tools, and growing by contributing to a ' +
    'collaborative team.',
};

export const socials = {
  github: 'https://github.com/mrakashp0507-creator',
  linkedin: 'https://www.linkedin.com/in/akash-p-12a062349/',
  leetcode: '', // paste profile URL to enable the icon
};

export const education = [
  {
    school: 'Prathyusha Engineering College',
    degree: 'B.Tech — Information Technology',
    period: 'Third Year • Expected Graduation 2028',
  },
  {
    school: 'Government Higher Secondary School, Kumpinipet',
    degree: 'Class XII',
    period: '2022 – 2024',
    score: '67%',
  },
];

export const skills = {
  Programming: ['Python', 'Java', 'HTML', 'CSS'],
  Design: ['UI Design', 'UX Design', 'Figma'],
};

export const strengths = [
  'Self-Motivated',
  'Quick Learner',
  'Problem Solving',
  'Team Collaboration',
  'Responsibility',
  'Adaptability',
];

export const interests = [
  { title: 'Software Development', desc: 'Building useful software with clean, maintainable code.' },
  { title: 'Full-Stack Development', desc: 'Working across the frontend and backend of web applications.' },
  { title: 'Artificial Intelligence', desc: 'Exploring applied ML and AI for practical, everyday problems.' },
  { title: 'UI/UX Design', desc: 'Designing intuitive interfaces grounded in real user needs.' },
];

export const codeSnippet = {
  language: 'python',
  filename: 'interest.py',
  lines: [
    '# a quick note in Python',
    'class Developer:',
    '    def __init__(self, name):',
    '        self.name = name',
    '        self.stack = ["Python", "Java", "HTML", "CSS"]',
    '        self.design = ["UI", "UX", "Figma"]',
    '',
    '    def introduce(self):',
    '        return f"Hi, I am {self.name} — learning, building, iterating."',
    '',
    'me = Developer("Akash P")',
    'print(me.introduce())',
  ],
};

export const projects = [
  {
    id: 'rootwise-ai',
    name: 'ROOTWISE AI',
    category: 'AI / Machine Learning',
    subtitle: 'Campus Causal Anomaly & Root-Cause Intelligence Platform',
    status: 'Prototype (synthetic data)',
    short:
      'An AI-powered campus intelligence platform that detects unusual operational issues, ' +
      'analyses possible root causes and provides predictions and recommendations.',
    workflow: ['DETECT', 'DIAGNOSE', 'EXPLAIN', 'PREDICT', 'SIMULATE', 'RECOMMEND', 'FEEDBACK'],
    overview:
      'A campus decision-support concept that tracks operational signals, flags unusual patterns ' +
      'and surfaces likely root causes, using a synthetic-data prototype for demonstration.',
    problem:
      'Administrators often notice campus problems late — after impact — and without a clear view of ' +
      'which underlying cause is responsible.',
    solution:
      'A workflow that turns raw signals into evidence-based explanations, then simulates what-if ' +
      'scenarios and recommends actions.',
    technologies: ['Python', 'Machine Learning concepts', 'Data Analysis', 'Synthetic datasets'],
    features: [
      'Anomaly detection on campus operational signals',
      'Root-cause analysis with explanations',
      'Impact prediction and what-if simulation',
      'Recommendations + feedback loop',
    ],
    screenshots: [],
    github: '',
    demo: '',
  },
  {
    id: 'lifora-ai',
    name: 'LIFORA AI',
    category: 'AI / Digital Life Management / FinTech',
    subtitle: 'Financial Continuity Platform',
    status: 'Concept',
    short:
      'A platform concept for secure financial information management and authorised nominee ' +
      'access during emergencies.',
    workflow: ['ORGANISE', 'SECURE', 'AUTHORISE', 'EMERGENCY ACCESS', 'NOTIFY'],
    overview:
      'A concept for helping individuals keep financial and personal documents organised and ' +
      'shareable with trusted nominees during a verified emergency.',
    problem:
      'Important financial information is often scattered and difficult for family members to ' +
      'locate in an emergency.',
    solution:
      'A secure vault with nominated-access flows, reminders, and a multilingual interface.',
    technologies: ['Concept design', 'UI/UX flows', 'Security model (planned)'],
    features: [
      'Digital document vault',
      'Financial information management',
      'Nominee management',
      'Emergency access flow',
      'Diary and reminders',
      'Multilingual interface',
    ],
    screenshots: [],
    github: '',
    demo: '',
  },
  {
    id: 'branchsync-ai',
    name: 'BranchSync AI',
    category: 'AI / Software Development',
    subtitle: 'Project in progress — details will be added as the project takes shape.',
    status: 'Concept',
    short: 'Additional project details will be added here as the work progresses.',
    workflow: [],
    overview: '[Placeholder] Overview will be added.',
    problem: '[Placeholder] Problem statement will be added.',
    solution: '[Placeholder] Solution description will be added.',
    technologies: ['[Placeholder]'],
    features: ['[Placeholder]'],
    screenshots: [],
    github: '',
    demo: '',
  },
];

export const certifications = {
  roleBased: [
    {
      title: 'Frontend Developer (React)',
      level: 'Role-based',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/03e965444531',
    },
  ],
  skillBased: [
    { title: 'Python (Basic)', level: 'Basic', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/0f3e5b805e42' },
    { title: 'Java (Basic)', level: 'Basic', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/e4cccbcafe54' },
    { title: 'JavaScript (Intermediate)', level: 'Intermediate', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/0f608d68f402' },
  ],
  sql: [
    { title: 'SQL (Basic)', level: 'Basic', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/a2bb8d88ed68' },
    { title: 'SQL (Intermediate)', level: 'Intermediate', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/a05b9f863c9f' },
    { title: 'SQL (Advanced)', level: 'Advanced', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/6ee473697505' },
  ],
  internship: [
    {
      title: 'Certificate of Internship',
      issuer: 'Plant Green Inertia Private Limited',
      period: '06 June 2026 – 19 June 2026',
      note: 'Overall outstanding performance',
      preview: '/cert-internship.jpg',
    },
  ],
};