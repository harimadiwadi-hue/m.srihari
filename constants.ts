import { ResumeData } from './types';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  BookOpen, 
  Cpu, 
  Users, 
  Brain, 
  Clock 
} from 'lucide-react';

export const RESUME_DATA: ResumeData = {
  name: "M. Srihari",
  role: "B.Com (Computers) Student",
  summary: "Detail-oriented and motivated B.Com (Computers) final-year student from Sardar Patel College with strong proficiency in MS Office, communication skills, and computer applications. Seeking an entry-level role to apply analytical abilities, problem-solving skills, and computer knowledge to support organizational operations and growth.",
  contact: {
    email: "srihari.m@example.com", // Placeholder based on prompt
    phone: "+91 98765 43210", // Placeholder based on prompt
    location: "Hyderabad, India", // Placeholder
    address: "12-3-456, Street Name, Colony, Hyderabad, 500001", // Placeholder
  },
  education: [
    {
      degree: "Bachelor of Commerce (Computers)",
      institution: "Sardar Patel College",
      year: "Expected Graduation: 2025"
    }
  ],
  skills: {
    technical: [
      "MS Office (Word, Excel, PowerPoint)",
      "Internet Usage & Research",
      "Email Handling",
      "Basic Computer Troubleshooting",
      "Data Entry",
      "Windows OS"
    ],
    soft: [
      "Communication Skills",
      "Time Management",
      "Teamwork & Collaboration",
      "Problem Solving",
      "Adaptability"
    ]
  },
  experience: [
    {
      role: "Intern",
      organization: "ABC Corp (Example)",
      period: "May 2024 – June 2024",
      details: "Assisted the operations team with data entry, file organization, and prepared weekly summary reports using MS Excel."
    }
  ],
  projects: [
    {
      title: "Academic Data Analysis",
      description: "Prepared a comprehensive data analysis report using Excel pivot tables and charts to analyze student performance trends. Created a PowerPoint presentation for academic evaluation."
    },
    {
      title: "E-Commerce Case Study",
      description: "Conducted a theoretical study on the impact of digital marketing on local businesses as part of the commerce curriculum."
    }
  ],
  strengths: [
    "Quick Learner",
    "Hardworking & Dedicated",
    "Positive Attitude",
    "Good Analytical Thinking"
  ],
  languages: ["English", "Telugu", "Hindi"],
  dob: "01 January 2003" // Placeholder
};

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];