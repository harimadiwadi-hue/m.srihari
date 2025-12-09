import React from 'react';
import Section from './Section';
import { RESUME_DATA } from '../constants';
import { FolderGit2, ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Academic Projects">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {RESUME_DATA.projects.map((project, index) => (
          <div 
            key={index} 
            className="group bg-white rounded-2xl p-8 border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-slate-100 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <FolderGit2 size={24} />
              </div>
              <ArrowUpRight className="text-slate-300 group-hover:text-blue-500 transition-colors" size={24} />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              {project.description}
            </p>
            
            <div className="pt-4 border-t border-slate-100">
              <span className="text-sm font-semibold text-blue-600 cursor-pointer hover:underline">
                View Details
              </span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;