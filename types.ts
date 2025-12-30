export interface ContactInfo {
  phone: string;
  email: string;
  location: string;
  linkedin: string;
  portfolio: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  type: string;
  points: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Project {
  name: string;
  description: string;
  tech?: string;
  category?: string;
}

export interface Certification {
  name: string;
  details: string;
}

export interface ResumeData {
  name: string;
  title: string;
  openTo: string[];
  contact: ContactInfo;
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  certifications: Certification[];
  extras: string;
}