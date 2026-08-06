export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'backend' | 'ml-dl' | 'nlp-rag' | 'predictive';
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
