// CV Data Types

export interface PersonalDetails {
  firstName: string;
  lastName: string;
  title: string;
  photo?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  linkedin?: string;
  website?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  description?: string;
}

export interface Skill {
  id: string;
  name: string;
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Course {
  id: string;
  name: string;
  provider: string;
  date: string;
}

export interface Language {
  id: string;
  name: string;
  level: 'basic' | 'conversational' | 'fluent' | 'native';
}

export interface Link {
  id: string;
  label: string;
  url: string;
}

export interface Reference {
  id: string;
  name: string;
  position: string;
  company: string;
  email: string;
  phone?: string;
}

export interface Internship {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export type TemplateType = 'ats' | 'creative' | 'standard';

export type SectionType = 
  | 'personalDetails'
  | 'contactInfo'
  | 'professionalSummary'
  | 'workExperience'
  | 'education'
  | 'skills'
  | 'certifications'
  | 'courses'
  | 'languages'
  | 'links'
  | 'hobbies'
  | 'references'
  | 'internships';

export interface CVData {
  personalDetails: PersonalDetails;
  contactInfo: ContactInfo;
  professionalSummary: string;
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  certifications: Certification[];
  courses: Course[];
  languages: Language[];
  links: Link[];
  hobbies: string[];
  references: Reference[];
  internships: Internship[];
  enabledSections: SectionType[];
  template: TemplateType;
}

export const defaultCVData: CVData = {
  personalDetails: {
    firstName: '',
    lastName: '',
    title: '',
  },
  contactInfo: {
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
  },
  professionalSummary: '',
  workExperience: [],
  education: [],
  skills: [],
  certifications: [],
  courses: [],
  languages: [],
  links: [],
  hobbies: [],
  references: [],
  internships: [],
  enabledSections: [
    'personalDetails',
    'contactInfo',
    'professionalSummary',
    'workExperience',
    'education',
    'skills',
  ],
  template: 'standard',
};

export const sectionLabels: Record<SectionType, string> = {
  personalDetails: 'Personal Details',
  contactInfo: 'Contact Info',
  professionalSummary: 'Professional Summary',
  workExperience: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  certifications: 'Certifications',
  courses: 'Courses',
  languages: 'Languages',
  links: 'Links',
  hobbies: 'Hobbies',
  references: 'References',
  internships: 'Internships',
};
