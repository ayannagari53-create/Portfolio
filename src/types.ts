export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'ai' | 'web' | 'software' | 'fintech' | 'agritech';
  overview: string;
  highlights: string[];
  techStack: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  demoType: 'ai-trade-helper' | 'agrione' | 'athletix' | 'azi' | 'fruit-elemental-shift' | 'wedding' | 'growgen' | 'shadow' | 'cybershield' | 'hackverse' | 'edutrack' | 'general';
  tagline?: string;
  problemStatement?: string;
  proposedSolution?: string;
  roleAndContributions?: string;
  challengesAndImplementation?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
  codeSnippet?: string;
  badge: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  tags: string[];
  isCurrent?: boolean;
}

export interface TechItem {
  name: string;
  category: 'Languages' | 'Web & Frameworks' | 'AI & APIs' | 'Databases & Tools';
  icon: string;
  tag: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'azi';
  text: string;
  timestamp: string;
  isError?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  serviceType: string;
  message: string;
}
