import React from 'react';
import Section from './Section';
import { RESUME_DATA } from '../constants';
import { GraduationCap, Briefcase } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <Section id="education" title="Education & Experience" light>
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Education Section */}
        <div>
           <div className="flex items-center mb-8">
             <div className="h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center text-white mr-4 shadow-lg shadow-blue-500/30">
               <GraduationCap size={20} />
             </div>
             <h3 className="text-2xl font-bold text-slate-900">Education</h3>
           </div>
           
           <div className="border-l-2 border-slate-200 ml-5 pl-8 space-y-8">
             {RESUME_DATA.education.map((edu, index) => (
               <div key={index} className="relative">
                 <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-blue-600"></div>
                 <h4 className="text-xl font-bold text-slate-900">{edu.degree}</h4>
                 <p className="text-lg text-blue-600 font-medium">{edu.institution}</p>
                 <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-full mt-2">
                   {edu.year}
                 </span>
               </div>
             ))}
           </div>
        </div>

        {/* Experience Section */}
        <div>
           <div className="flex items-center mb-8">
             <div className="h-10 w-10 bg-indigo-600 rounded-full flex items-center justify-center text-white mr-4 shadow-lg shadow-indigo-500/30">
               <Briefcase size={20} />
             </div>
             <h3 className="text-2xl font-bold text-slate-900">Experience</h3>
           </div>
           
           <div className="border-l-2 border-slate-200 ml-5 pl-8 space-y-8">
             {RESUME_DATA.experience.map((exp, index) => (
               <div key={index} className="relative">
                 <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-indigo-600"></div>
                 <h4 className="text-xl font-bold text-slate-900">{exp.role}</h4>
                 <p className="text-lg text-indigo-600 font-medium">{exp.organization}</p>
                 <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-full mt-2 mb-3">
                   {exp.period}
                 </span>
                 <p className="text-slate-600 leading-relaxed bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                   {exp.details}
                 </p>
               </div>
             ))}
           </div>
        </div>

      </div>
    </Section>
  );
};

export default Education;