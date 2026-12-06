export const PROFILE = {
  name: 'Sampreet Ghosh',
  initials: 'SG',
  roleHeadline: 'Software Developer & AI/ML Enthusiast',
  positioning: 'Building web applications and exploring intelligent solutions through software and AI.',
  tagline: "Final-year B.Tech CSE student at NSEC, Kolkata ('27 · CGPA 7.8/10). Focused on full-stack web engineering and applied machine learning. Open to software and AI/ML opportunities.",
  location: 'Kolkata, West Bengal, India',
  email: 'ghosh.sampreet@gmail.com',
  githubUsername: 'Sampreet-G',
  githubUrl: 'https://github.com/Sampreet-G',
  linkedinUrl: 'https://www.linkedin.com/in/sampreetghosh/',
  leetcodeUrl: 'https://www.leetcode.com/sampreetghosh',
  resumeUrl: `${import.meta.env.BASE_URL}Sampreet_Ghosh_Resume.pdf`,
  resumeFilename: 'Sampreet_Ghosh_Resume.pdf',
}

export const HERO_ROLES = [
  'Full Stack Developer',
  'AI / ML Enthusiast',
  'React & Next.js Builder',
  'Python & FastAPI Developer',
  'Open Source Contributor',
]

export const HERO_STATS = [
  { num: '290+', label: 'DSA Problems' },
  { num: '4', label: 'Key Projects' },
  { num: '17+', label: 'Open Source PRs' },
  { num: '1', label: 'AI Internship' },
]

export const EDUCATION = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Netaji Subhash Engineering College, Kolkata',
    period: '2023 – 2027',
    score: 'CGPA: 7.8 / 10',
  },
  {
    degree: 'Higher Secondary (Class XII)',
    institution: 'Delhi Public School Ruby Park, Kolkata',
    period: '2022 – 2023',
    score: '86.88%',
  },
  {
    degree: 'Matriculation (Class X)',
    institution: 'Don Bosco School, Siliguri',
    period: '2020 – 2021',
    score: '94.40%',
  },
]

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    tone: 'indigo',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Frontend',
    tone: 'blue',
    skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Monaco Editor', 'Figma'],
  },
  {
    title: 'Backend',
    tone: 'violet',
    skills: ['Node.js', 'Express.js', 'Django', 'Django REST Framework', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'AI / ML',
    tone: 'teal',
    skills: ['Scikit-learn', 'TF-IDF', 'Logistic Regression', 'Gemini API', 'LLM Applications', 'NumPy', 'Pandas'],
  },
  {
    title: 'Databases & DevOps',
    tone: 'amber',
    skills: ['PostgreSQL', 'MongoDB', 'Firebase', 'Redis', 'Celery', 'Docker', 'JWT'],
  },
  {
    title: 'CS Fundamentals & DSA',
    tone: 'rose',
    skills: ['290+ LeetCode', 'Data Structures', 'Algorithms', 'OOP', 'DBMS', 'OS', 'Computer Networks'],
  },
]

export const SPOKEN_LANGUAGES = ['English', 'Bengali', 'Hindi']
export const SOFT_SKILLS = ['Teamwork', 'Problem-Solving', 'Communication', 'Time Management']

export const PROJECT_CATEGORIES = ['All', 'Full Stack', 'AI/ML', 'Frontend']

export const PROJECTS = [
  {
    id: 'careercraft',
    title: 'CareerCraft',
    subtitle: 'AI-Powered Career & Interview Platform',
    tag: 'AI/ML + Full Stack',
    categories: ['Full Stack', 'AI/ML'],
    tone: 'violet',
    featured: true,
    description:
      'A full-stack career and interview preparation platform combining AI-powered career guidance, resume analysis, and interactive mock interviews with sandboxed coding assessments.',
    overview:
      'CareerCraft integrates AI-assisted interview preparation, resume evaluation, and live coding assessments into a unified platform built with Next.js, TypeScript, Django REST Framework, and PostgreSQL.',
    problem:
      'Students and job seekers often switch between separate platforms for resume reviews, AI mock interviews, and timed coding challenges without unified career context.',
    solution:
      'Engineered an integrated full-stack system backed by JWT-authenticated REST APIs, PostgreSQL user career state, asynchronous Redis/Celery job processing, and an embedded Monaco Editor connected to Judge0 for code execution.',
    features: [
      'AI-powered career guidance, resume analysis, and structured mock interview workflows',
      'REST APIs with JWT authentication and PostgreSQL persistence for interview generation, evaluation, and user career data',
      'Embedded Monaco Editor paired with Judge0 execution engine for coding assessments',
      'Asynchronous task handling with Redis/Celery and full Docker containerization',
    ],
    architecture: [
      { label: 'Client', detail: 'Next.js + TypeScript + Monaco Editor' },
      { label: 'API Layer', detail: 'Django REST Framework + JWT Auth' },
      { label: 'Async & Code Exec', detail: 'Redis + Celery + Judge0' },
      { label: 'Persistence & Infra', detail: 'PostgreSQL + Docker' },
    ],
    challenges:
      'Coordinating long-running AI evaluation and code execution workflows cleanly using asynchronous Redis/Celery workers while maintaining consistent JWT-scoped user state.',
    futureImprovements:
      'Public cloud deployment and expanded analytics tracking interview performance progression over time.',
    stack: ['Next.js', 'TypeScript', 'Django REST', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'JWT'],
    github: 'https://github.com/Sampreet-G/CareerCraft',
    live: null,
    previewMode: 'architecture',
  },
  {
    id: 'resumeai',
    title: 'ResumeAI',
    subtitle: 'AI Resume Analyzer',
    tag: 'AI/ML + Full Stack',
    categories: ['AI/ML', 'Full Stack'],
    tone: 'teal',
    featured: true,
    description:
      'An AI resume analyzer that extracts text from uploaded PDFs and predicts suitable software/tech job roles using TF-IDF vectorization and Logistic Regression via a FastAPI inference service.',
    overview:
      'ResumeAI bridges a React web interface with a Python FastAPI ML service to parse PDF resumes, vectorize extracted content, and predict aligned job roles.',
    problem:
      'Candidates frequently submit resumes without understanding how automated keyword parsers interpret their experience or which role families best fit their profile.',
    solution:
      'Built a lightweight ML inference pipeline in Python using PDF text extraction, TF-IDF feature representation, and a trained Logistic Regression classifier exposed through FastAPI REST endpoints.',
    features: [
      'Automated PDF text extraction and preprocessing pipeline in Python',
      'Role classification powered by TF-IDF vectorization and Logistic Regression in Scikit-learn',
      'Dedicated FastAPI backend handling file uploads, ML inference, and CORS-enabled REST APIs',
      'Deployed frontend on Vercel integrated with the backend inference API',
    ],
    architecture: [
      { label: 'Frontend UI', detail: 'React SPA deployed on Vercel' },
      { label: 'API Gateway', detail: 'FastAPI REST endpoints' },
      { label: 'NLP Pipeline', detail: 'PDF Text Extraction + TF-IDF' },
      { label: 'ML Model', detail: 'Scikit-learn Logistic Regression' },
    ],
    challenges:
      'Cleaning inconsistent formatting and multi-column layouts from uploaded PDFs so TF-IDF features generalize cleanly across varied resume templates.',
    futureImprovements:
      'Adding skill-gap comparison against target job descriptions and interactive section-by-section feedback.',
    stack: ['React', 'FastAPI', 'Python', 'TF-IDF', 'Scikit-learn', 'REST APIs'],
    github: 'https://github.com/Sampreet-G/AI-Resume-Analyzer',
    live: 'https://ai-resume-analyzer-two-nu.vercel.app/',
    previewMode: 'architecture',
  },
  {
    id: 'pocketpath',
    title: 'PocketPath',
    subtitle: 'Personal Finance Tracker',
    tag: 'Full Stack',
    categories: ['Full Stack'],
    tone: 'amber',
    featured: true,
    description:
      'A full-stack personal finance management platform featuring JWT authentication, Google OAuth sign-in, transaction tracking, and responsive spending analytics dashboards.',
    overview:
      'PocketPath is a MERN-stack finance tracker built for secure, user-scoped income and expense tracking with clear analytical views.',
    problem:
      'Manual spreadsheets make daily expense categorization tedious and lack quick visual feedback on spending habits.',
    solution:
      'Developed an Express and MongoDB REST backend secured with JWT and Google OAuth, paired with responsive React dashboards for transaction CRUD and spending insights.',
    features: [
      'Dual authentication supporting JWT sessions and Google OAuth',
      'RESTful APIs for expense/income categorization and user-isolated financial records',
      'Responsive analytics dashboards surfacing spending breakdowns and trends',
      'Live web deployment hosted on Vercel',
    ],
    architecture: [
      { label: 'Client App', detail: 'React Dashboards on Vercel' },
      { label: 'Auth Layer', detail: 'JWT + Google OAuth 2.0' },
      { label: 'Backend API', detail: 'Node.js + Express REST APIs' },
      { label: 'Database', detail: 'MongoDB User Collections' },
    ],
    challenges:
      'Ensuring strict per-user authorization across analytics queries and maintaining consistent session handling across both email/password JWT and Google OAuth flows.',
    futureImprovements:
      'Recurring expense rules, monthly budget threshold alerts, and CSV/PDF statement exports.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Google OAuth'],
    github: 'https://github.com/Sampreet-G/Pocketpath',
    live: 'https://pocketpathbysampreet.vercel.app/',
    previewMode: 'architecture',
  },
  {
    id: 'aspiresync',
    title: 'Aspire-Sync',
    subtitle: 'Career & Education Advisor (SIH)',
    tag: 'Frontend + UI/UX',
    categories: ['Frontend'],
    tone: 'blue',
    featured: false,
    description:
      'A student-centered career and education advisor web application designed in Figma and built with React to help students explore courses, colleges, and structured career pathways.',
    overview:
      'Aspire-Sync was designed and built for Smart India Hackathon to present structured educational and career guidance through an approachable student dashboard.',
    problem:
      'Students navigating higher education options often face fragmented information about college pathways, prerequisite courses, and career alignment.',
    solution:
      'Created interactive Figma wireframes and translated them into a responsive React frontend with clear exploratory workflows and structured dashboard layouts.',
    features: [
      'User-centered dashboard flows wireframed and prototyped in Figma',
      'Responsive React frontend tailored for straightforward student navigation',
      'Structured presentation of courses, institutions, and career options',
      'Deployed live on Netlify',
    ],
    architecture: [
      { label: 'Design System', detail: 'Figma Wireframes & UI Prototypes' },
      { label: 'Frontend', detail: 'React + Custom CSS3' },
      { label: 'Hosting', detail: 'Netlify Static Deployment' },
    ],
    challenges:
      'Delivering clear information architecture and responsive layouts within rapid hackathon prototyping timelines.',
    futureImprovements:
      'Integrating dynamic institutional datasets and personalized aptitude filtering.',
    stack: ['React', 'CSS3', 'Figma', 'Netlify'],
    github: 'https://github.com/Sampreet-G/Aspire-Sync',
    live: 'https://aspiresync.netlify.app/',
    previewMode: 'architecture',
  },
]

export const EXPERIENCES = [
  {
    id: 'ewb-intern',
    role: 'Python with AI Intern',
    org: 'EWB Courses (EWB Edu Tech Pvt. Ltd.)',
    period: 'Sep 2026 – Oct 2026',
    type: '1-Month Internship · Remote',
    tone: 'indigo',
    badge: 'Internship',
    certId: 'EWB/INT/2026/01620',
    certLinkId: 'ewb-internship',
    points: [
      'Completed a 1-month internship in Python with AI at EWB Courses, working on an assigned real-world project.',
      'Applied Python programming and foundational AI/ML workflows to structure and solve practical project requirements.',
      'Verified completion recorded under Certificate ID EWB/INT/2026/01620 (issued 23 October 2026).',
    ],
  },
  {
    id: 'gssoc-2024',
    role: 'Open Source Contributor',
    org: 'GirlScript Summer of Code (Extended)',
    period: 'Oct 2024 – Nov 2024',
    type: 'Open Source · Remote',
    tone: 'violet',
    badge: 'Open Source',
    points: [
      'Contributed to 7+ open-source projects during the October–November 2024 GirlScript Summer of Code program.',
      'Submitted and merged pull requests spanning bug fixes, frontend UI enhancements, and repository documentation.',
      'Collaborated asynchronously with project maintainers using Git/GitHub code review workflows.',
    ],
  },
  {
    id: 'hacktoberfest-2024',
    role: 'Open Source Contributor',
    org: 'Hacktoberfest 2024',
    period: 'Oct 2024',
    type: 'Open Source · Remote',
    tone: 'amber',
    badge: 'Open Source',
    points: [
      'Successfully completed Hacktoberfest 2024 with 10+ accepted open-source pull requests.',
      'Delivered feature improvements and bug fixes across JavaScript/React and Python repositories.',
      'Practiced reading unfamiliar codebases and writing clean, atomic commits.',
    ],
  },
]

export const ACHIEVEMENTS = [
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon 2025',
    highlight: 'Intra-College Finalist',
    description:
      'Selected as Intra-College Finalist at SIH 2025 for developing an innovative software solution addressing a national-level problem statement.',
    tone: 'blue',
    link: 'https://github.com/Sampreet-G/Aspire-Sync',
    linkLabel: 'View Related Work',
  },
  {
    id: 'leetcode-290',
    title: 'LeetCode Problem Solving',
    highlight: '290+ DSA Problems Solved',
    description:
      'Solved 290+ Data Structures & Algorithms problems on LeetCode, strengthening algorithmic thinking and coding speed.',
    tone: 'teal',
    link: 'https://www.leetcode.com/sampreetghosh',
    linkLabel: 'LeetCode Profile',
  },
  {
    id: 'gssoc-ach',
    title: 'GirlScript Summer of Code 2024',
    highlight: '7+ Open-Source Projects',
    description:
      'Contributed across 7+ open-source repositories during the October–November 2024 extended cohort.',
    tone: 'violet',
    link: 'https://github.com/Sampreet-G',
    linkLabel: 'GitHub Profile',
  },
  {
    id: 'hacktoberfest-ach',
    title: 'Hacktoberfest 2024',
    highlight: '10+ Accepted Pull Requests',
    description:
      'Completed Hacktoberfest 2024 with 10+ merged pull requests in collaborative GitHub repositories.',
    tone: 'amber',
    link: 'https://github.com/Sampreet-G',
    linkLabel: 'GitHub Profile',
  },
]

export const CERTIFICATIONS = [
  {
    id: 'ewb-internship',
    title: 'Internship Completion Certificate — Python with AI',
    issuer: 'EWB Courses (EWB Edu Tech Pvt. Ltd.)',
    date: '23 October 2026',
    category: 'Internship',
    tone: 'indigo',
    credentialId: 'EWB/INT/2026/01620',
    details:
      'Awarded for successfully completing the 1-month internship in Python with AI and the assigned real-world project at EWB Courses (AICTE National Internship Portal registered employer).',
    image: `${import.meta.env.BASE_URL}certificates/ewb-internship.webp`,
    link: null,
  },
  {
    id: 'ibm-ml-python',
    title: 'Machine Learning with Python',
    issuer: 'IBM / Coursera',
    date: null,
    category: 'AI/ML',
    tone: 'blue',
    credentialId: null,
    details:
      'Covered supervised and unsupervised learning algorithms, regression, classification, clustering, and evaluation pipelines using Python and Scikit-learn.',
    image: null,
    missingAssetPath: 'public/certificates/ibm-ml-python.webp',
    link: null,
  },
  {
    id: 'deeplearning-supervised-ml',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI / Coursera',
    date: null,
    category: 'AI/ML',
    tone: 'violet',
    credentialId: 'XDWOVOYWNHLC',
    details:
      'Completed foundational supervised learning training covering linear/logistic regression, gradient descent, cost functions, and regularization.',
    image: null,
    missingAssetPath: 'public/certificates/supervised-ml.webp',
    link: 'https://coursera.org/verify/XDWOVOYWNHLC',
  },
  {
    id: 'citi-forage',
    title: 'Software Development Job Simulation',
    issuer: 'Citi Technology / Forage',
    date: null,
    category: 'Software Engineering',
    tone: 'teal',
    credentialId: null,
    details:
      'Completed practical software development job simulation tasks modeled on real-world financial technology workflows.',
    image: null,
    missingAssetPath: 'public/certificates/citi-forage.webp',
    link: null,
  },
  {
    id: 'cyber-suraksha',
    title: 'Cyber Suraksha Program (40 hrs)',
    issuer: 'Tata Strive & Microsoft',
    date: null,
    category: 'Cybersecurity',
    tone: 'amber',
    credentialId: null,
    details:
      '40-hour training program covering cybersecurity fundamentals, threat awareness, and secure digital practices.',
    image: null,
    missingAssetPath: 'public/certificates/cyber-suraksha.webp',
    link: null,
  },
  {
    id: 'ibm-react',
    title: 'Developing Front-End Apps with React',
    issuer: 'IBM',
    date: null,
    category: 'Frontend',
    tone: 'blue',
    credentialId: null,
    details:
      'Focused on component architecture, state management, hooks, and building interactive frontend interfaces with React.',
    image: null,
    missingAssetPath: 'public/certificates/ibm-react.webp',
    link: null,
  },
  {
    id: 'nsec-web-design',
    title: 'Web Designing: HTML, CSS, Bootstrap',
    issuer: 'Netaji Subhash Engineering College',
    date: null,
    category: 'Frontend',
    tone: 'indigo',
    credentialId: '62069',
    details:
      'Training in semantic HTML, responsive CSS styling, and Bootstrap layout systems.',
    image: null,
    missingAssetPath: 'public/certificates/nsec-web-design.webp',
    link: 'https://certificates.asd.org.in/generate/62069',
  },
]
