import React from 'react';
import Section from './Section';
import { RESUME_DATA } from '../constants';
import { Monitor, Users } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="My Skills">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Technical Skills */}
        <div className="bg-slate-50 rounded-xl p-8 border border-slate-200 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-blue-100 rounded-lg text-blue-600 mr-4">
              <Monitor size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Technical Skills</h3>
          </div>
          <div className="space-y-4">
            {RESUME_DATA.skills.technical.map((skill, index) => (
              <div key={index} className="relative">
                <div className="flex justify-between mb-1">
                  <span className="text-base font-medium text-slate-700">{skill}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${90 - (index * 5)}%` }} // Artificially staging widths for visual variety
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="bg-slate-50 rounded-xl p-8 border border-slate-200 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-indigo-100 rounded-lg text-indigo-600 mr-4">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Soft Skills</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {RESUME_DATA.skills.soft.map((skill, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 font-medium shadow-sm hover:border-indigo-300 hover:text-indigo-600 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
            <p className="text-indigo-800 text-sm italic">
              "I believe that technical skills get you the job, but soft skills help you succeed in it. I constantly strive to improve my communication and problem-solving abilities."
            </p>
          </div>
        </div>

      </div>
    </Section>
  );
};

export default Skills;