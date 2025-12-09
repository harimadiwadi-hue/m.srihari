import React from 'react';

interface SectionProps {
  id: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

const Section: React.FC<SectionProps> = ({ id, title, children, className = "", light = false }) => {
  return (
    <section 
      id={id} 
      className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${light ? 'bg-slate-50' : 'bg-white'} ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {title && (
          <div className="mb-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 relative inline-block">
              {title}
              <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-blue-600 rounded-full"></span>
            </h2>
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;