export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface CaseStudySection {
  title: string;
  subtitle?: string;
  content: string[];
  callout?: string;
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
}

export interface Project {
  slug: string;
  title: string;
  headline: string;
  tagline: string;
  year: string;
  category: string;
  role: string;
  client?: string;
  timeline: string;
  overview: string;
  featured: boolean;
  gridSpan?: string; // e.g. "col-span-12 lg:col-span-8"
  accentColor: string;
  tags: string[];
  technologies: string[];
  metrics?: ProjectMetric[];
  heroImage: string;
  galleryImages: string[];
  liveUrl?: string;
  githubUrl?: string;
  overviewParagraphs: string[];
  whatIBuilt: string[];
  whatILearned: string[];
  sections?: {
    challenge: CaseStudySection;
    architecture: CaseStudySection;
    kineticCraft: CaseStudySection;
    outcomes: CaseStudySection;
  };
}

export interface SkillCategory {
  title: string;
  code: string;
  description: string;
  skills: {
    name: string;
    level: 'Core' | 'Advanced' | 'Exploring';
    iconName?: string;
    description: string;
    highlight?: boolean;
  }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  avatar?: string;
  projectRelation: string;
}
