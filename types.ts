import { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  details: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role?: string;
  image: string;
  bio: string;
}

export interface JobVacancy {
  id: string;
  title: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CoreValue {
  letter: string;
  word: string;
  description: string;
}

export interface ProjectCategory {
  title: string;
  description: string;
  image: string;
}