export interface Profile {
  name: string;
  handle: string;
  meta: string;
  url: string;
}

export interface Achievement {
  tag: string;
  title: string;
  detail: string;
  source: string;
}

export interface SkillItem {
  name: string;
  projects: string[];
}

export interface SkillGroup {
  id: 'ai' | 'languages' | 'fullstack' | 'tools';
  index: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ArchitectureNode {
  stage: string;
  tech: string;
  note: string;
}

export interface Project {
  id: string;
  num: string;
  category: 'on-device' | 'web';
  categoryLabel: string;
  title: string;
  subtitle: string;
  tagline: string;
  summary: string;
  bullets: string[];
  architecture: ArchitectureNode[];
  stack: string[];
  liveUrl: string | null;
  githubUrl: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  location: string;
  degree: string;
  metricLabel: string;
  metricValue: string;
  metricSuffix: string;
  active: boolean;
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  group: 'Google' | 'MongoDB' | 'IIT Madras' | 'Other';
  date: string;
  detail: string;
  url: string | null;
}

export const CONTACT_INFO = {
  name: 'Tarun Vamsi Vaka',
  shortName: 'Tarun Vamsi',
  email: 'tarunvamsivaka@gmail.com',
  phone: '+91 93904 04358',
  phoneHref: 'tel:+919390404358',
  location: 'Narsapur, Andhra Pradesh, India',
};

export const VERIFIED_PROFILES: Profile[] = [
  {
    name: 'LinkedIn',
    handle: 'in/tarunvamsivaka',
    meta: '3,991 followers · 500+ connections',
    url: 'https://www.linkedin.com/in/tarunvamsivaka/',
  },
  {
    name: 'GitHub',
    handle: 'github.com/tarunvamsivaka',
    meta: 'AgentDesk, Anuvaad, Nice & Digital Library',
    url: 'https://github.com/tarunvamsivaka',
  },
  {
    name: 'LeetCode',
    handle: 'u/tarunvamsivaka',
    meta: '50-Day Streak (2026) · Nov 2026 Badge',
    url: 'https://leetcode.com/u/tarunvamsivaka/',
  },
  {
    name: 'GeeksforGeeks',
    handle: 'tarunvams5x3',
    meta: 'DSA practice & Learn with Communities',
    url: 'https://www.geeksforgeeks.org/profile/tarunvams5x3?tab=activity',
  },
  {
    name: 'Credly',
    handle: 'tarun-vamsi-vaka',
    meta: '82 verified badges · Google Cloud, MongoDB, Celonis & Cisco',
    url: 'https://www.credly.com/users/tarun-vamsi-vaka',
  },
  {
    name: 'Students Digital Library',
    handle: 'studentslibrary.netlify.app',
    meta: 'Live B.Tech academic resource hub',
    url: 'https://studentslibrary.netlify.app',
  },
];

export const CONNECTED_TOOLS = [
  'Adobe Express',
  'Wispr Flow',
  'GitHub Copilot',
  'Replit Agent',
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    tag: '1st Prize',
    title: 'NSS Day Technical Competitions',
    detail: 'Won 1st Prize in technical competitions during NSS Day celebrations.',
    source: 'Resume',
  },
  {
    tag: '2nd Prize',
    title: 'IoT Poster Presentation',
    detail:
      'Secured 2nd Prize in the Internet of Things (IoT) Poster Presentation conducted by the CSE Department.',
    source: 'Resume',
  },
  {
    tag: '79+ Badges',
    title: 'Google Cloud Skill Badges',
    detail:
      'Earned 79+ Google Cloud Skill Badges covering Cloud Run, GKE, BigQuery, and Vertex AI.',
    source: 'LinkedIn',
  },
  {
    tag: 'IIT Madras',
    title: '2× NPTEL Elite Certifications',
    detail:
      'Achieved Elite Certification in The Joy of Computing Using Python (2025) and Cyber Security & Privacy (73%).',
    source: 'Resume & LinkedIn',
  },
  {
    tag: 'LeetCode 2026',
    title: '50-Day Streak & Daily Challenge',
    detail:
      'Maintained a LeetCode 50-Day Streak (2026) and earned the November 2026 Daily Coding Challenge Badge.',
    source: 'LinkedIn',
  },
  {
    tag: 'Cloud Program',
    title: 'Learn with Communities (GfG & Google)',
    detail:
      'Completed the Fundamentals of Google Cloud Program (5 badges) and earned 10 Google Cloud Skill Badges (Oct 23 – Nov 23, 2026).',
    source: 'LinkedIn',
  },
  {
    tag: 'Leadership',
    title: 'College Design Team',
    detail:
      'Designed professional posters and presentations as an active member of the college design team.',
    source: 'Resume',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai',
    index: '01',
    title: 'AI & Systems',
    subtitle: 'On-device inference, hybrid retrieval, and multi-agent architectures',
    items: [
      { name: 'ONNX Runtime', projects: ['nice-assistant'] },
      { name: 'Ollama', projects: [] },
      { name: 'Local LLMs', projects: ['agentdesk', 'nice-assistant'] },
      {
        name: 'RAG / Hybrid Search (BM25 + pgvector)',
        projects: ['anuvaad', 'nice-assistant'],
      },
      { name: 'Multi-Agent Workflows', projects: [] },
    ],
  },
  {
    id: 'languages',
    index: '02',
    title: 'Languages & Core CS',
    subtitle: 'Foundational programming languages and algorithmic problem-solving',
    items: [
      { name: 'C', projects: [] },
      { name: 'Python', projects: ['anuvaad'] },
      { name: 'JavaScript', projects: ['students-digital-library'] },
      { name: 'TypeScript', projects: ['anuvaad'] },
      { name: 'Kotlin', projects: ['agentdesk', 'nice-assistant'] },
      { name: 'HTML5', projects: ['students-digital-library'] },
      { name: 'CSS3', projects: ['students-digital-library'] },
      { name: 'Data Structures & Algorithms (DSA)', projects: [] },
      { name: 'Object-Oriented Programming (OOP)', projects: [] },
      { name: 'Problem Solving', projects: [] },
    ],
  },
  {
    id: 'fullstack',
    index: '03',
    title: 'Full-Stack & Mobile',
    subtitle:
      'Production web apps, native Android UI, databases, and cloud infrastructure',
    items: [
      { name: 'Jetpack Compose', projects: ['agentdesk', 'nice-assistant'] },
      { name: 'Next.js', projects: ['anuvaad'] },
      { name: 'React', projects: ['anuvaad'] },
      { name: 'FastAPI', projects: ['anuvaad'] },
      { name: 'PostgreSQL', projects: ['anuvaad'] },
      { name: 'Docker', projects: ['anuvaad'] },
      { name: 'Terraform', projects: [] },
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools, Design & Soft Skills',
    subtitle: 'Developer tooling, visual communication, and team collaboration',
    items: [
      {
        name: 'Git & GitHub',
        projects: [
          'agentdesk',
          'anuvaad',
          'students-digital-library',
          'nice-assistant',
        ],
      },
      { name: 'Netlify', projects: ['students-digital-library'] },
      { name: 'VS Code', projects: [] },
      { name: 'AI Productivity Tools', projects: [] },
      { name: 'Graphic Design', projects: [] },
      { name: 'Presentation Design', projects: [] },
      { name: 'Poster Creation', projects: [] },
      { name: 'Leadership', projects: [] },
      { name: 'Presentations', projects: [] },
      { name: 'Communication', projects: [] },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'agentdesk',
    num: '01',
    category: 'on-device',
    categoryLabel: 'On-Device AI · Android',
    title: 'AgentDesk',
    subtitle: '100% Offline Android AI Assistant',
    tagline: 'Zero internet permissions · System-level assist overlay',
    summary:
      'Offline-first Android AI assistant built in Kotlin and Jetpack Compose with zero internet permissions, combining local LLM inference with a translucent system-level assist overlay.',
    bullets: [
      'Engineered as a 100% offline Android AI assistant with zero internet permissions for zero-egress privacy.',
      'Combines on-device local LLM inference with a translucent system-level assist overlay.',
      'Built natively in Kotlin and Jetpack Compose for constrained mobile environments.',
      'Associated with Swarnandhra College of Engineering & Technology.',
    ],
    architecture: [
      {
        stage: 'Interface Layer',
        tech: 'Kotlin & Jetpack Compose',
        note: 'Translucent system-level assist overlay',
      },
      {
        stage: 'Inference Core',
        tech: 'Local LLM Inference',
        note: 'On-device model execution without cloud calls',
      },
      {
        stage: 'Privacy Boundary',
        tech: 'Zero Internet Permissions',
        note: '100% offline, zero-egress execution',
      },
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Local LLM Inference'],
    liveUrl: null,
    githubUrl: 'https://github.com/tarunvamsivaka',
  },
  {
    id: 'anuvaad',
    num: '02',
    category: 'web',
    categoryLabel: 'Full-Stack AI · Web Platform',
    title: 'Anuvaad',
    subtitle: 'Bidirectional AI Code Translation Platform',
    tagline: '35+ programming languages · AST parsing + pgvector',
    summary:
      'Full-stack bidirectional code-to-English translation and code-generation platform supporting 35+ programming languages, powered by Next.js 16, FastAPI, AST parsing, pgvector, Docker, Vercel, and Render.',
    bullets: [
      'Supports bidirectional code-to-English translation and code generation across 35+ programming languages.',
      'Combines AST parsing with pgvector-backed retrieval in a Next.js 16 and FastAPI architecture.',
      'Containerized and deployed across Docker, Vercel, and Render.',
      'Associated with Swarnandhra College of Engineering & Technology.',
    ],
    architecture: [
      {
        stage: 'Frontend Client',
        tech: 'Next.js 16 & Vercel',
        note: 'Interactive bidirectional code-to-English workspace',
      },
      {
        stage: 'API & Parsing',
        tech: 'FastAPI & AST Parsing',
        note: 'Structural syntax analysis across 35+ languages',
      },
      {
        stage: 'Retrieval & Ops',
        tech: 'pgvector · Docker · Render',
        note: 'Vector-backed retrieval & containerized deployment',
      },
    ],
    stack: [
      'Next.js 16',
      'FastAPI',
      'AST Parsing',
      'pgvector',
      'Docker',
      'Vercel',
      'Render',
    ],
    liveUrl: 'https://getanuvaad.vercel.app/',
    githubUrl: 'https://github.com/tarunvamsivaka',
  },
  {
    id: 'students-digital-library',
    num: '03',
    category: 'web',
    categoryLabel: 'Live Web Platform · EdTech',
    title: 'Students Digital Library',
    subtitle: 'Academic Resource Hub for B.Tech Students',
    tagline: 'Live on Netlify · Fuzzy search + built-in SGPA Calculator',
    summary:
      'Centralized educational resource platform for B.Tech students and teachers providing semester-wise study materials, R23 syllabi, unit notes, textbooks, and question banks in one place.',
    bullets: [
      'Includes a fuzzy subject search bar and a built-in SGPA Calculator for engineering students.',
      'Designed responsive web pages for seamless accessibility across desktop and mobile devices.',
      'Organized subject-wise PDF notes, study materials, and structured content navigation for faster discovery.',
      'Deployed live on Netlify with optimized performance and continuous availability.',
    ],
    architecture: [
      {
        stage: 'Responsive UI',
        tech: 'HTML5 · CSS3 · JavaScript',
        note: 'Desktop and mobile academic hub',
      },
      {
        stage: 'Discovery & Utility',
        tech: 'Fuzzy Subject Search + SGPA Calculator',
        note: 'Instant lookup across R23 syllabi, notes, textbooks & question banks',
      },
      {
        stage: 'Hosting',
        tech: 'Netlify',
        note: 'Continuous live deployment at studentslibrary.netlify.app',
      },
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    liveUrl: 'https://studentslibrary.netlify.app',
    githubUrl: 'https://github.com/tarunvamsivaka',
  },
  {
    id: 'nice-assistant',
    num: '04',
    category: 'on-device',
    categoryLabel: 'On-Device AI · OS Control',
    title: 'Nice Assistant',
    subtitle: 'On-Device Multimodal & OS Control Assistant',
    tagline: 'ONNX Runtime (SmolLM2) · Hybrid BM25/Semantic · 22 OS Tools',
    summary:
      'Privacy-first Android assistant engineered in Kotlin and Jetpack Compose using ONNX Runtime (SmolLM2), hybrid BM25/semantic search in Room, WorkManager indexing, and 22 native OS control tools.',
    bullets: [
      'Runs local inference using ONNX Runtime with SmolLM2 for privacy-first on-device execution.',
      'Implements hybrid BM25 and semantic search inside Room with WorkManager background indexing.',
      'Integrates 22 native Android OS control tools in Kotlin and Jetpack Compose.',
      'Associated with Swarnandhra College of Engineering & Technology.',
    ],
    architecture: [
      {
        stage: 'On-Device Model',
        tech: 'ONNX Runtime (SmolLM2)',
        note: 'Local inference engineered for constrained Android hardware',
      },
      {
        stage: 'Hybrid Memory',
        tech: 'Room (BM25 + Semantic) & WorkManager',
        note: 'Background indexing and local hybrid retrieval',
      },
      {
        stage: 'Action Layer',
        tech: 'Kotlin · Jetpack Compose · 22 OS Tools',
        note: 'Native Android device control actions',
      },
    ],
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'ONNX Runtime (SmolLM2)',
      'Room',
      'BM25 / Semantic Search',
      'WorkManager',
    ],
    liveUrl: null,
    githubUrl: 'https://github.com/tarunvamsivaka',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: 'Aug 2024 – Aug 2028 (Expected)',
    institution: 'Swarnandhra College of Engineering and Technology',
    location: 'Narsapur, Andhra Pradesh',
    degree: 'Bachelor of Technology (B.Tech) — Computer Science and Engineering',
    metricLabel: 'CGPA',
    metricValue: '8.04',
    metricSuffix: '/ 10.0',
    active: true,
    highlights: [
      'Active member of the college design team creating professional posters and presentations.',
      'Associated with all 4 engineering projects (AgentDesk, Anuvaad, Students Digital Library, Nice Assistant).',
      'Recognized for Leadership & Presentations; 1st Prize (NSS Day Technical Competitions) & 2nd Prize (CSE IoT Poster Presentation).',
    ],
  },
  {
    period: '2022 – 2024',
    institution: 'Aditya Junior College',
    location: 'Andhra Pradesh',
    degree: 'Intermediate (MPC)',
    metricLabel: 'Percentage',
    metricValue: '76%',
    metricSuffix: '',
    active: false,
    highlights: ['Completed Mathematics, Physics, and Chemistry (MPC) track.'],
  },
  {
    period: 'Completed 2022',
    institution: 'Aditya School',
    location: 'Andhra Pradesh',
    degree: 'Secondary School Certificate (SSC)',
    metricLabel: 'Score',
    metricValue: '520',
    metricSuffix: '/ 600',
    active: false,
    highlights: ['Completed Secondary School Certificate (SSC) with 520 / 600.'],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Create Your First Gemini Enterprise Application',
    issuer: 'Google',
    group: 'Google',
    date: 'Oct 2026',
    detail: 'Credential ID: 28643021',
    url: 'https://www.skills.google/public_profiles/754c8038-5596-4260-ac62-eec85aa7b4d2/badges/28643021?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share',
  },
  {
    title: 'Introduction to Large Language Models',
    issuer: 'Google Skills',
    group: 'Google',
    date: 'Verified Badge',
    detail: 'Google Cloud Skills Public Profile Badge',
    url: 'https://www.skills.google/public_profiles/754c8038-5596-4260-ac62-eec85aa7b4d2/badges/28753387',
  },
  {
    title: 'Enterprise Agents and Use Cases',
    issuer: 'Google Skills',
    group: 'Google',
    date: 'Verified Badge',
    detail: 'Google Cloud Skills Public Profile Badge',
    url: 'https://www.skills.google/public_profiles/754c8038-5596-4260-ac62-eec85aa7b4d2/badges/28642995',
  },
  {
    title: 'Agent Fundamentals',
    issuer: 'Google Skills',
    group: 'Google',
    date: 'Verified Badge',
    detail: 'Google Cloud Skills Public Profile Badge',
    url: 'https://www.skills.google/public_profiles/754c8038-5596-4260-ac62-eec85aa7b4d2/badges/28642963',
  },
  {
    title: 'NPTEL — The Joy of Computing Using Python',
    issuer: 'IIT Madras',
    group: 'IIT Madras',
    date: '2025',
    detail: 'Elite Certification · Python programming & computational problem-solving',
    url: null,
  },
  {
    title: 'NPTEL — Cyber Security & Privacy',
    issuer: 'IIT Madras',
    group: 'IIT Madras',
    date: 'Verified',
    detail: 'Elite Certification (73%)',
    url: null,
  },
  {
    title: 'Building AI Agents with MongoDB',
    issuer: 'MongoDB',
    group: 'MongoDB',
    date: 'Jul 2026',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/0055f6ae-9890-4b32-94bb-d77e16e0e551/linked_in_profile',
  },
  {
    title: 'Building RAG Apps Using MongoDB',
    issuer: 'MongoDB',
    group: 'MongoDB',
    date: 'Jul 2026',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/6f6bb29f-1416-4c45-b5a9-79cadc125b6a/linked_in_profile',
  },
  {
    title: 'Building AI-Powered Search with MongoDB Vector Search',
    issuer: 'MongoDB',
    group: 'MongoDB',
    date: 'Jul 2026',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/7ad01373-3220-450f-9720-7a890ee53299/linked_in_profile',
  },
  {
    title: 'AI and Innovation: How MongoDB Enables a Resilient AI Strategy',
    issuer: 'MongoDB',
    group: 'MongoDB',
    date: 'Jul 2026',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/777bfe02-2406-454c-a16a-eabb60b217aa/linked_in_profile',
  },
  {
    title: 'Building GenAI Applications with MongoDB',
    issuer: 'MongoDB',
    group: 'MongoDB',
    date: 'Jan 2026',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/5fd70669-0270-4fbb-b14f-325b158004ab/linked_in_profile',
  },
  {
    title: 'From Relational Model (SQL) to MongoDBs Document Model',
    issuer: 'MongoDB',
    group: 'MongoDB',
    date: 'Oct 2026',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/6375e0bf-8c8a-4d97-997e-204e0f499060',
  },
  {
    title: 'MongoDB Basics for Students',
    issuer: 'MongoDB',
    group: 'MongoDB',
    date: 'Jul 2026',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/498c4133-2f58-438f-aeea-13ce68c6e275',
  },
  {
    title: 'Celonis Foundations',
    issuer: 'Celonis',
    group: 'Other',
    date: 'Oct 2026',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/869c52b1-149f-40e0-85e9-353b88840872',
  },
  {
    title: 'Process Intelligence Fundamentals',
    issuer: 'Celonis',
    group: 'Other',
    date: 'Oct 2026',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/9226f229-4b01-4449-807d-b690b6e714b5',
  },
  {
    title: 'Advanced Data Structures and Algorithms using Java/Python',
    issuer: 'Seeding Minds',
    group: 'Other',
    date: '8-Day Workshop',
    detail: 'Credential ID: OH-23072026-00125',
    url: 'https://seedingminds.co.in/certificates/OH-23072026-00125',
  },
  {
    title: 'Introduction to Data Science',
    issuer: 'Cisco',
    group: 'Other',
    date: 'Dec 2025',
    detail: 'Verified Credly Badge',
    url: 'https://www.credly.com/badges/84b11da9-9737-44b6-b6ec-30e81dc5e67c/linked_in_profile',
  },
  {
    title: 'AI Foundation Course',
    issuer: 'Jio Institute',
    group: 'Other',
    date: 'Completed',
    detail:
      'Foundational training in Artificial Intelligence concepts, tools, and practical applications',
    url: null,
  },
];

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home', num: '00' },
  { id: 'about', label: 'About', num: '01' },
  { id: 'skills', label: 'Skills', num: '02' },
  { id: 'projects', label: 'Projects', num: '03', badge: '04' },
  { id: 'education', label: 'Education', num: '04' },
  { id: 'contact', label: 'Contact', num: '05' },
] as const;
