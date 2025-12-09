import React from 'react';
import Section from './Section';
import { RESUME_DATA } from '../constants';
import { User, Calendar, MapPin, Languages, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me" light>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-800">
            Dedicated & Analytical Commerce Graduate
          </h3>
          <p className="text-slate-600 leading-relaxed">
            I am a final-year B.Com (Computers) student with a passion for leveraging technology to solve business problems. 
            My academic background combines financial literacy with computer proficiency, allowing me to bridge the gap between 
            traditional commerce and modern digital tools.
          </p>
          <p className="text-slate-600 leading-relaxed">
            I pride myself on being a quick learner with a positive attitude. I am currently seeking opportunities to 
            start my professional journey where I can contribute to organizational goals while continuing to grow my skills.
          </p>

          <div className="pt-6">
             <h4 className="text-lg font-semibold text-slate-800 mb-4">Core Strengths</h4>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
               {RESUME_DATA.strengths.map((strength, index) => (
                 <div key={index} className="flex items-center space-x-2 text-slate-700">
                   <CheckCircle2 size={18} className="text-blue-600 flex-shrink-0" />
                   <span>{strength}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <h4 className="text-xl font-bold text-slate-900 mb-6 border-b pb-4">Personal Details</h4>
          <div className="space-y-4">
            <div className="flex items-start">
              <User className="text-blue-500 mt-1 mr-4 flex-shrink-0" size={20} />
              <div>
                <span className="block text-sm text-slate-400">Name</span>
                <span className="font-medium text-slate-800">{RESUME_DATA.name}</span>
              </div>
            </div>
            <div className="flex items-start">
              <Calendar className="text-blue-500 mt-1 mr-4 flex-shrink-0" size={20} />
              <div>
                <span className="block text-sm text-slate-400">Date of Birth</span>
                <span className="font-medium text-slate-800">{RESUME_DATA.dob}</span>
              </div>
            </div>
            <div className="flex items-start">
              <MapPin className="text-blue-500 mt-1 mr-4 flex-shrink-0" size={20} />
              <div>
                <span className="block text-sm text-slate-400">Address</span>
                <span className="font-medium text-slate-800">{RESUME_DATA.contact.address}</span>
              </div>
            </div>
            <div className="flex items-start">
              <Languages className="text-blue-500 mt-1 mr-4 flex-shrink-0" size={20} />
              <div>
                <span className="block text-sm text-slate-400">Languages Known</span>
                <span className="font-medium text-slate-800">{RESUME_DATA.languages.join(", ")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;