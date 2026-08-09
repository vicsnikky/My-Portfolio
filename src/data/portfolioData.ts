import { Project, TeachingRegion, SkillGroup, WebPlatformProject } from '../types';
import syneergeePreview from '../assets/images/syneergee_preview_1785955216579.jpg';

export const PERSONAL_INFO = {
  name: 'Victor Alo',
  title: 'Senior Python Backend Architect & AI/ML Engineer',
  tagline: 'Building High-Performance Backend Infrastructure, Deep Learning Systems & Web Platforms for Global Impact',
  bio: 'Senior Backend & Machine Learning Engineer with specialized expertise in Python async microservices (FastAPI/Django), PyTorch/TensorFlow deep learning architectures, web platforms for educational institutions (e.g. Ajebo Community High School, Mercy Heritage School), and scalable API engines. Engine designer behind Syneergee.com networking backend and passionate educator who has trained 500+ developers across Nigeria, the UK, and the USA.',
  email: 'victoralo1862@gmail.com',
  githubUrl: 'https://github.com/vicsnikky?tab=repositories',
  githubUsername: 'vicsnikky',
  syneergeeUrl: 'https://www.syneergee.com/',
  location: 'Global (Nigeria / Remote)',
  avatar: 'https://i.ibb.co/YF92YxZw/Whats-App-Image-2026-08-06-at-8-49-51-AM.jpg',
  syneergeeBanner: syneergeePreview,
  stats: [
    { label: 'Platform Core Users Served', value: '100k+' },
    { label: 'Students Mentored', value: '500+' },
    { label: 'Live Web Platforms Built', value: '10+' },
    { label: 'Countries Reached', value: '3 (NG, UK, US)' },
  ],
};

export const SYNEERGEE_PROJECT: Project = {
  id: 'syneergee-backend',
  title: 'Syneergee Platform Backend Architecture',
  subtitle: 'Scalable Python microservice engine powering real-time networking, matchmaking, and social discovery.',
  category: 'backend',
  description: 'Architected and implemented the complete Python backend engine for syneergee.com. Designed asynchronous API endpoints, WebSocket connection clusters for instant messaging, graph-like relational networking schemas, and Redis caching layers to ensure high throughput and seamless community networking.',
  longDescription: `Syneergee (www.syneergee.com) is a flagship networking platform designed to bring people together, foster professional collaboration, and build vibrant digital communities. As the Lead Backend Architect, Victor engineered the core server infrastructure using Python (FastAPI/Django), PostgreSQL, Redis, and Celery. Key accomplishments include implementing real-time WebSockets for community rooms, sub-50ms matching algorithms based on user tags and interests, JWT token authentication with RBAC, and containerized Docker deployment pipelines.`,
  websiteUrl: 'https://www.syneergee.com/',
  githubUrl: 'https://github.com/vicsnikky?tab=repositories',
  tags: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'Redis', 'WebSockets', 'Celery', 'Docker', 'AsyncIO'],
  featured: true,
  image: syneergeePreview,
  metrics: [
    { label: 'API Latency (p95)', value: '38ms' },
    { label: 'Concurrent WebSockets', value: '10,000+' },
    { label: 'Database Query Speedup', value: '4.2x with Redis' },
    { label: 'Uptime SLA', value: '99.95%' },
  ],
  architectureDetails: {
    components: ['FastAPI REST Router', 'WebSocket Connection Manager', 'Celery Worker Pool', 'JWT Auth Gateway'],
    db: 'PostgreSQL with SQLAlchemy ORM & Connection Pooling',
    caching: 'Redis (Session Store, Real-time Rate Limiting & User Tag Caches)',
    throughput: '2,500+ requests / sec throughput per node',
  },
};

export const PROJECTS: Project[] = [
  SYNEERGEE_PROJECT,
  {
    id: 'deep-learning-vision',
    title: 'Real-time Object Detection & Computer Vision Suite',
    subtitle: 'Deep learning pipeline with YOLOv8 & PyTorch for visual analytics and stream segmentation.',
    category: 'ml-dl',
    description: 'Developed custom computer vision models for automated visual detection, optical flow tracking, and object boundary segmentation with CUDA GPU acceleration.',
    longDescription: 'Engineered custom PyTorch deep learning models trained on custom datasets for object detection and video analytics. Integrated TensorRT optimization to achieve 60+ FPS inference on edge and cloud servers with minimal latency.',
    githubUrl: 'https://github.com/vicsnikky?tab=repositories',
    tags: ['PyTorch', 'YOLOv8', 'OpenCV', 'CUDA', 'FastAPI', 'TensorRT', 'Python'],
    metrics: [
      { label: 'Inference Speed', value: '62 FPS' },
      { label: 'mAP@50 Accuracy', value: '94.8%' },
      { label: 'Model Format', value: 'ONNX / TensorRT' },
    ],
  },
  {
    id: 'nlp-rag-engine',
    title: 'Enterprise Knowledge Retrieval & RAG Pipeline',
    subtitle: 'LLM-powered document intelligence system using LangChain, Vector Embeddings & ChromaDB.',
    category: 'nlp-rag',
    description: 'Built a semantic document search and query answering engine with hybrid keyword-vector retrieval, chunking heuristics, and custom response synthesis.',
    longDescription: 'Designed a production-ready RAG pipeline enabling enterprise teams to query thousands of technical documents instantly. Uses Sentence-Transformers for semantic embeddings, ChromaDB for vector similarity matching, and FastAPI for real-time API serving.',
    githubUrl: 'https://github.com/vicsnikky?tab=repositories',
    tags: ['Python', 'LangChain', 'ChromaDB', 'Transformers', 'FastAPI', 'FAISS', 'RAG'],
    metrics: [
      { label: 'Retrieval Accuracy', value: '96.2%' },
      { label: 'Query Response', value: '<400ms' },
      { label: 'Doc Indexing Speed', value: '1k pages/min' },
    ],
  },
  {
    id: 'predictive-churn-ml',
    title: 'Automated ML Behavioral Analytics & Churn Predictor',
    subtitle: 'End-to-end Machine Learning pipeline with XGBoost, LightGBM, and MLflow lifecycle management.',
    category: 'predictive',
    description: 'Constructed automated feature engineering pipelines and supervised ML ensemble models to predict customer churn and user retention risk factors.',
    longDescription: 'Created a robust predictive framework for SaaS and networking platforms. Implemented automated hyperparameter tuning, SHAP explainability analysis to provide actionable user retention insights, and MLflow for tracking experiment metrics.',
    githubUrl: 'https://github.com/vicsnikky?tab=repositories',
    tags: ['Python', 'Scikit-Learn', 'XGBoost', 'LightGBM', 'MLflow', 'Pandas', 'SHAP'],
    metrics: [
      { label: 'ROC-AUC Score', value: '0.924' },
      { label: 'Churn Retention Impact', value: '+28%' },
      { label: 'Feature Pipeline', value: 'Automated' },
    ],
  },
];

export const SCHOOL_WEB_PROJECTS: WebPlatformProject[] = [
  {
    id: 'ajebo-community-high-school',
    title: 'Ajebo Community High School Web Platform',
    institutionName: 'Ajebo Community High School',
    websiteUrl: 'https://ajebocommunityhighschool.com/',
    status: 'Live',
    category: 'Secondary Education',
    description: 'Engineered and deployed the official web portal for Ajebo Community High School (ajebocommunityhighschool.com). Built with a responsive layout, academic news desk, student & parent resources, contact channels, and fast mobile loading performance.',
    keyFeatures: [
      'Responsive multi-page digital campus interface',
      'School news & academic calendar announcement portal',
      'Admissions guidance & contact management integration',
      'Mobile-optimized performance & clean typographic layout',
    ],
    techStack: ['HTML5/CSS3', 'JavaScript', 'Responsive Web Design', 'SEO Optimization', 'Domain & SSL Setup'],
    badgeColor: 'emerald',
  },
  {
    id: 'mercy-heritage-school',
    title: 'Mercy Heritage School Digital Campus',
    institutionName: 'Mercy Heritage School',
    websiteUrl: 'https://mercyheritageschool.com/',
    status: 'Live',
    category: 'Primary & Basic Education',
    description: 'Architected and developed the official website for Mercy Heritage School (mercyheritageschool.com). Built to highlight school excellence, academic programs, admissions requirements, photo galleries, and direct parent-school inquiry channels.',
    keyFeatures: [
      'Modern, welcoming educational UI/UX design',
      'Academic curriculum showcase & campus photo gallery',
      'Parent inquiry forms & direct email notification',
      'Fast load speeds with cross-browser compatibility',
    ],
    techStack: ['Web Engineering', 'Tailwind / Modern CSS', 'JavaScript', 'Responsive Layouts', 'Analytics'],
    badgeColor: 'indigo',
  },
  {
    id: 'active-client-websites',
    title: 'Custom Client & Educational Web Applications',
    institutionName: 'Client Projects & Web Platforms',
    websiteUrl: 'https://github.com/vicsnikky',
    status: 'Active Development',
    category: 'Client Enterprise Web',
    description: 'Actively engineering tailored web applications, institutional portals, and business websites for organizations seeking modern web presence, automated workflows, and high-performance digital identity.',
    keyFeatures: [
      'Tailored UI/UX & custom brand identity design',
      'Mobile-first responsive web architecture',
      'Form validation, database & API integrations',
      'SEO, domain setup, & production hosting management',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Python APIs', 'Node.js'],
    badgeColor: 'purple',
  },
];

export const TEACHING_REGIONS: TeachingRegion[] = [
  {
    id: 'nigeria',
    country: 'Nigeria',
    code: 'NG',
    flagEmoji: '🇳🇬',
    studentsCount: 320,
    cityHubs: ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Remote'],
    highlights: [
      'Led intensive Python Programming & Backend Architecture Bootcamps.',
      'Mentored university undergraduates and career switchers into junior/mid engineering roles.',
      'Built a community of active Python open-source contributors.',
    ],
    courseTopics: ['Python Core & AsyncIO', 'Data Structures & Algorithms', 'FastAPI & SQL Databases', 'Git & GitHub Workflows'],
    testimonial: {
      quote: "Victor's teaching method is second to none! He breaks down complex backend concepts into simple mental models. Thanks to his mentorship, I secured my first Python backend developer role.",
      author: 'Emmanuel O.',
      role: 'Backend Developer at FinTech Startup (Lagos)',
    },
  },
  {
    id: 'united-kingdom',
    country: 'United Kingdom',
    code: 'GB',
    flagEmoji: '🇬🇧',
    studentsCount: 110,
    cityHubs: ['London', 'Manchester', 'Birmingham', 'Online'],
    highlights: [
      'Delivered remote Python for Data Science & Machine Learning tutoring to UK university students.',
      'Guided MSc candidates through PyTorch, Scikit-Learn, and final thesis implementation.',
      'Provided code review and algorithm optimization coaching.',
    ],
    courseTopics: ['Applied Machine Learning', 'PyTorch & Neural Networks', 'Pandas & Data Wrangling', 'REST API Integration'],
    testimonial: {
      quote: "Victor helped me master PyTorch and model evaluation for my MSc Artificial Intelligence coursework. He is extremely patient, knowledgeable, and practical.",
      author: 'Sarah M.',
      role: 'MSc Data Science Graduate (London)',
    },
  },
  {
    id: 'united-states',
    country: 'United States',
    code: 'US',
    flagEmoji: '🇺🇸',
    studentsCount: 80,
    cityHubs: ['New York', 'Dallas', 'San Francisco', 'Online'],
    highlights: [
      'Mentored career transitioners in Python backend engineering and cloud deployment.',
      'Hosted workshops on building AI-powered microservices and API security best practices.',
      'Coached candidates for Python technical interview coding challenges.',
    ],
    courseTopics: ['FastAPI Microservices', 'Deep Learning Concepts', 'Docker & Cloud Deployment', 'System Design Basics'],
    testimonial: {
      quote: 'Victor is a brilliant engineer and educator. His practical exercises gave me the confidence to pass system design and live coding sessions with top US tech companies.',
      author: 'David K.',
      role: 'Software Engineer (Texas)',
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend Architecture & Python',
    iconName: 'Server',
    skills: [
      { name: 'Python (AsyncIO, Multi-threading)', level: 98, highlight: 'Primary Language' },
      { name: 'FastAPI / Django / Flask', level: 95, highlight: 'Microservices & REST' },
      { name: 'PostgreSQL & SQLAlchemy', level: 92, highlight: 'Complex Queries & Schema Design' },
      { name: 'Redis & Caching', level: 90, highlight: 'Sub-50ms Latency Tuning' },
      { name: 'WebSockets & Real-time Systems', level: 90, highlight: 'Syneergee Engine' },
      { name: 'Celery & Background Workers', level: 88, highlight: 'Async Queue Management' },
    ],
  },
  {
    category: 'Deep Learning & Artificial Intelligence',
    iconName: 'Brain',
    skills: [
      { name: 'PyTorch & TensorFlow', level: 92, highlight: 'Neural Network Architectures' },
      { name: 'Computer Vision (YOLO, OpenCV)', level: 88, highlight: 'Object Detection & Segmentation' },
      { name: 'NLP & Hugging Face Transformers', level: 90, highlight: 'BERT, LLM Fine-Tuning' },
      { name: 'RAG & Vector DBs (Chroma, FAISS)', level: 92, highlight: 'LangChain & LlamaIndex' },
      { name: 'Scikit-Learn & XGBoost', level: 95, highlight: 'Supervised ML & Analytics' },
      { name: 'MLOps & Model Serving', level: 85, highlight: 'MLflow, Docker Containers' },
    ],
  },
  {
    category: 'DevOps, Cloud & Engineering Practices',
    iconName: 'Cpu',
    skills: [
      { name: 'Docker & Microservice Containerization', level: 90, highlight: 'Multi-stage Builds' },
      { name: 'Git & GitHub CI/CD Actions', level: 92, highlight: 'Automated Testing & Linting' },
      { name: 'Linux Server Administration', level: 88, highlight: 'Cloud Run / EC2 Management' },
      { name: 'RESTful & GraphQL API Design', level: 95, highlight: 'Swagger/OpenAPI Specification' },
      { name: 'System Design & Scalability', level: 90, highlight: 'Distributed Systems' },
    ],
  },
];

export const GITHUB_REPOS_FEATURED = [
  {
    name: 'syneergee-backend-core',
    description: 'High-performance Python backend engine powering Syneergee.com networking, user relations, matching algorithms, and real-time WebSockets.',
    language: 'Python',
    stars: 48,
    forks: 12,
    tags: ['FastAPI', 'PostgreSQL', 'Redis', 'WebSockets'],
    url: 'https://github.com/vicsnikky?tab=repositories',
  },
  {
    name: 'deep-learning-vision-toolkit',
    description: 'PyTorch deep learning collection for real-time object detection, image segmentation, and CUDA TensorRT deployment.',
    language: 'Python',
    stars: 64,
    forks: 19,
    tags: ['PyTorch', 'Computer-Vision', 'YOLOv8', 'TensorRT'],
    url: 'https://github.com/vicsnikky?tab=repositories',
  },
  {
    name: 'enterprise-rag-llm-engine',
    description: 'Production Retrieval-Augmented Generation framework built with LangChain, ChromaDB, and hybrid semantic search pipelines.',
    language: 'Python',
    stars: 82,
    forks: 26,
    tags: ['LangChain', 'RAG', 'Vector-DB', 'LLM'],
    url: 'https://github.com/vicsnikky?tab=repositories',
  },
  {
    name: 'python-async-microservice-template',
    description: 'Production-ready boilerplate for building async Python microservices with FastAPI, Alembic migrations, Pytest, and Docker.',
    language: 'Python',
    stars: 39,
    forks: 9,
    tags: ['FastAPI', 'Alembic', 'Docker', 'Clean-Architecture'],
    url: 'https://github.com/vicsnikky?tab=repositories',
  },
];
