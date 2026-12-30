export interface FaqItem {
  question: string;
  answer: string;
}

export interface Course {
  _id?: string;
  slug: string;
  title: string;
  category: "it" | "finance";
  shortSummary: string;
  description: string;
  mode: string;
  level: string;
  durationLabel: string;
  audience: string;
  modules: string[];
  tools: string[];
  outcomes: string[];
  faqs: FaqItem[];
  seoTitle?: string;
  seoDescription?: string;
  order: number;
  published?: boolean;
}

export interface Job {
  _id?: string;
  slug: string;
  title: string;
  category: "it" | "non-it" | "finance";
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "INTERN";
  experienceRange: string;
  location: string;
  workMode: "On-site" | "Hybrid" | "Remote";
  department: string;
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  postedAt?: string;
  validThrough?: string;
  published?: boolean;
}

export interface BlogPost {
  _id?: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  author: string;
  readingMinutes: number;
  seoTitle?: string;
  seoDescription?: string;
  publishedAt?: string;
  published?: boolean;
}

export interface UtmData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landing_page?: string;
  referrer?: string;
}

export interface LandingPageConfig {
  slug: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  interestDefault: string;
  seoTitle: string;
  seoDescription: string;
  highlights: { title: string; detail: string }[];
  faqs: FaqItem[];
}
