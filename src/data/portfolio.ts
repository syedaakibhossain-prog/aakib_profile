// src/data/portfolio.ts — single source of truth
import chatifyImg from '../assets/chatify.png';
import cinmatchImg from '../assets/cinmatch.png';

export type TextSegment =
  | string
  | { text: string; strong?: boolean; code?: boolean };

export type AccentTone = 'teal' | 'indigo' | 'violet' | 'amber';

export const identity = {
  fullName: 'Syed Aakib Hossain',
  displayName: 'Syed Aakib Hossain.',
  tagline: 'I build real-time & AI-powered web apps.',
  role: 'CSE Student (AI & ML) · Full-Stack + ML Developer',
  logoMark: '<SAH/>',
  location: 'India',
  availability: 'Open to internships (remote or on-site)',
};

export const contact = {
  email: 'syedaakibhossain@gmail.com',
  phone: '+91 97491 56995',
  github: 'https://github.com/syedaakibhossain-prog',
  linkedin:
    'https://www.linkedin.com/in/syed-aakib-hossain-657b7b383?utm_source=share_via&utm_content=profile&utm_medium=member_android',
};

export const about: {
  sectionTitle: string;
  paragraphs: TextSegment[][];
  focusList: TextSegment[][];
  pullQuote: TextSegment[];
} = {
  sectionTitle: '01. About Me',
  paragraphs: [
    [
      "I'm a Computer Science student specializing in ",
      { text: 'Artificial Intelligence & Machine Learning', strong: true },
      ', passionate about building systems that are both intelligent and production-ready.',
    ],
    [
      "I've independently designed and deployed two full-stack applications — a ",
      { text: 'real-time chat platform', strong: true },
      ' with WebSocket delivery and a ',
      { text: 'content-based movie recommender', strong: true },
      ' powered by NLP and cosine similarity. Both are live and open-sourced.',
    ],
  ],
  focusList: [
    [
      'Async backend architecture with ',
      { text: 'FastAPI', strong: true },
      ' & ',
      { text: 'SQLAlchemy', strong: true },
    ],
    [
      'Real-time systems with ',
      { text: 'WebSockets', strong: true },
      ' and optimistic UI',
    ],
    ['Applied ML — NLP pipelines, vectorization, similarity ranking'],
    ['Production concerns: auth, rate limiting, caching, deployment'],
  ],
  pullQuote: [
    "I'm currently looking for an ",
    { text: 'internship', strong: true },
    ' where I can contribute to real products and grow alongside experienced engineers.',
  ],
};

export interface SkillCategory {
  id: 'backend' | 'frontend' | 'aiml' | 'dataops';
  tone: AccentTone;
  category: string;
  summary: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    id: 'backend',
    tone: 'teal',
    category: 'Backend',
    summary: 'Async APIs, real-time sockets & auth flows',
    skills: [
      'Python',
      'FastAPI',
      'Uvicorn',
      'SQLAlchemy 2 (async)',
      'REST APIs',
      'WebSockets',
      'JWT Authentication',
      'Pydantic',
    ],
  },
  {
    id: 'frontend',
    tone: 'indigo',
    category: 'Frontend',
    summary: 'Reactive interfaces, state management & styling',
    skills: [
      'React 19',
      'TypeScript',
      'Vite',
      'React Router v7',
      'Zustand',
      'Tailwind CSS',
    ],
  },
  {
    id: 'aiml',
    tone: 'violet',
    category: 'AI / ML',
    summary: 'NLP vectorization, text preprocessing & ranking',
    skills: [
      'scikit-learn',
      'pandas',
      'scipy',
      'nltk',
      'NLP',
      'CountVectorizer',
      'Cosine Similarity',
      'Porter Stemming',
    ],
  },
  {
    id: 'dataops',
    tone: 'amber',
    category: 'Data & Ops',
    summary: 'Caching, async storage & cloud deployment',
    skills: [
      'Redis',
      'SQLite',
      'aiosqlite',
      'httpx (async)',
      'Git',
      'Vercel',
      'Render',
    ],
  },
];

export type ProjectDomain = 'All' | 'Full-Stack' | 'Real-Time' | 'AI / ML';

export interface Project {
  label: string;
  title: string;
  subtitle: string;
  domain: ('Full-Stack' | 'Real-Time' | 'AI / ML')[];
  tone: AccentTone;
  liveHost: string;
  image: string;
  imageAlt: string;
  reverse: boolean;
  description: string;
  highlights: TextSegment[][];
  techStack: string[];
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    label: 'Featured Project · 01',
    title: 'Chatify',
    subtitle: 'Real-Time Chat Application',
    domain: ['Full-Stack', 'Real-Time'],
    tone: 'teal',
    liveHost: 'chatify-lime.vercel.app',
    image: chatifyImg,
    imageAlt: 'Chatify — Real-Time Chat UI screenshot',
    reverse: false,
    description:
      'Full-stack one-on-one messaging platform with instant WebSocket delivery, optimistic UI updates, live typing indicators, and read receipts. Backend is fully async with Redis-backed rate limiting on every endpoint.',
    highlights: [
      [
        'WebSocket fan-out manager: ',
        { text: 'user_id → [WS]', code: true },
        ', ',
        { text: 'conversation_id → {user_id}', code: true },
      ],
      ['JWT auth via HTTP-only cookies with access + refresh rotation'],
      ['Redis sliding-window rate limiter (login: 5/min, register: 3/hr)'],
      ['Async SQLAlchemy 2 + aiosqlite — zero thread blocking'],
      [
        'Optimistic rendering with ',
        { text: 'temp_id → message:ack', code: true },
        ' reconciliation',
      ],
    ],
    techStack: [
      'FastAPI',
      'React 19',
      'TypeScript',
      'WebSockets',
      'Redis',
      'SQLAlchemy',
      'Tailwind',
      'sqlite (in dev)',
      'postgresql (in prod)',
    ],
    links: [
      { label: 'Live Demo', href: 'https://chatify-lime.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/syedaakibhossain-prog/Chatify' },
    ],
  },
  {
    label: 'Featured Project · 02',
    title: 'CineMatch',
    subtitle: 'AI-Powered Movie Recommender',
    domain: ['Full-Stack', 'AI / ML'],
    tone: 'violet',
    liveHost: 'cin-match-six.vercel.app',
    image: cinmatchImg,
    imageAlt: 'CineMatch — AI Movie Recommender UI screenshot',
    reverse: true,
    description:
      'Content-based recommendation engine that returns 5 personalized movies per query, with live posters from TMDB. Trained on TMDB 5000 dataset using a custom NLP pipeline and cosine similarity ranking.',
    highlights: [
      ['NLP pipeline: tag construction → Porter stemming → CountVectorizer (5K features)'],
      ['Cosine similarity over sparse matrix — magnitude-independent ranking'],
      [
        'Concurrent poster fetching with ',
        { text: 'asyncio.gather', code: true },
        ' + ',
        { text: 'httpx', code: true },
      ],
      ['Atomic Lua sliding-window rate limiter in Redis (100 req/60s)'],
      ['Pydantic input sanitization protecting the ML layer'],
    ],
    techStack: ['FastAPI', 'scikit-learn', 'nltk', 'Redis', 'httpx', 'pandas', 'Vanilla JS'],
    links: [
      { label: 'Live Demo', href: 'https://cin-match-six.vercel.app' },
      { label: 'API', href: 'https://cinmatch.onrender.com' },
      { label: 'GitHub', href: 'https://github.com/syedaakibhossain-prog/CinMatch' },
    ],
  },
];

export const education = {
  sectionTitle: '04. Education',
  degree: 'B.Tech — Computer Science & Engineering',
  specialization: 'Artificial Intelligence & Machine Learning',
  status: 'Currently Pursuing',
  institution: 'SEACOM SKILLS UNIVERSITY',
  graduation: '2029',
  location: 'India',
};

export const contactSection = {
  eyebrow: "05. What's Next?",
  heading: "Let's Build Something.",
  body: "I'm actively seeking an internship in software engineering or applied ML. Whether you have a role, a project idea, or just want to connect — my inbox is always open.",
  cta: { label: 'Say Hello', href: 'mailto:syedaakibhossain@gmail.com' },
};
