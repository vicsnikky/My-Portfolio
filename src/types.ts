export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'backend' | 'ml-dl' | 'nlp-rag' | 'predictive' | 'web-platform';
  description: string;
  longDescription: string;
  websiteUrl?: string;
  githubUrl?: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  featured?: boolean;
  image?: string;
  architectureDetails?: {
    components: string[];
    db: string;
    caching: string;
    throughput: string;
  };
}

export interface WebPlatformProject {
  id: string;
  title: string;
  institutionName: string;
  websiteUrl: string;
  status: 'Live' | 'In Progress' | 'Active Development';
  category:
    | 'Secondary Education'
    | 'Primary & Basic Education'
    | 'International Education'
    | 'Assessment & LMS Portal'
    | 'Client Enterprise Web';
  description: string;
  keyFeatures: string[];
  techStack: string[];
  badgeColor?: string;
}

export interface TeachingRegion {
  id: string;
  country: string;
  code: 'NG' | 'GB' | 'US';
  flagEmoji: string;
  studentsCount: number;
  cityHubs: string[];
  highlights: string[];
  courseTopics: string[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface SkillGroup {
  category: string;
  iconName: string;
  skills: { name: string; level: number; highlight?: string }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
