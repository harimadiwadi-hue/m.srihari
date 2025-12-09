export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  address: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  details: string;
}

export interface ProjectItem {
  title: string;
  description: string;
}

export interface ResumeData {
  name: string;
  role: string;
  summary: string;
  contact: ContactInfo;
  education: EducationItem[];
  skills: {
    technical: string[];
    soft: string[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  strengths: string[];
  languages: string[];
  dob: string;
}