export interface NavItem {
  label: string;
  href: string;
  number?: string;
}

export interface StatItem {
  value: string;
  prefix: string;
  labelTop: string;
  labelBottom: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables?: string[];
  timeline?: string;
  iconName: string;
  tags: string[];
}

export interface StudioDivision {
  id: string;
  number: string;
  name: string;
  tagline: string;
  statement: string;
  focus: string[];
  deliverables: string[];
  theme: string;
  accent: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  client?: string;
  category: 'Branding' | 'Websites' | 'Social' | 'Campaigns' | string;
  description?: string;
  challenge?: string;
  solution?: string;
  objective?: string;
  year: string;
  metrics?: string;
  tags?: string[];
  accentGradient: string;
  shapeType?: 'geometry' | 'matrix' | 'waves' | 'blocks' | 'spheres' | string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  attribution: string;
  role: string;
  metric?: string;
}

export interface ValueItem {
  number: string;
  title: string;
  description: string;
  principle?: string;
}

export interface ProcessStep {
  step?: string;
  number?: string;
  title: string;
  description: string;
  deliverables?: string[];
}

export interface Principle {
  number?: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}
