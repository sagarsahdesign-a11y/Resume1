import React, { useRef } from 'react';
import { RESUME_DATA } from './constants';
import ResumeHeader from './components/ResumeHeader';
import Section from './components/Section';
import Skills from './components/Skills';
import ExperienceList from './components/ExperienceList';
import EducationList from './components/EducationList';
import ProjectList from './components/ProjectList';
import AdditionalInfo from './components/AdditionalInfo';
import { Printer } from 'lucide-react';

const App: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-8 print:p-0 print:bg-white print:h-auto">
      {/* Floating Print Button - Hidden when printing */}
      <button 
        onClick={handlePrint}
        className="fixed bottom-8 right-8 bg-slate-800 hover:bg-slate-700 text-white p-4 rounded-full shadow-xl transition-all duration-300 no-print z-50 flex items-center gap-2 group"
        aria-label="Print Resume"
      >
        <Printer size={20} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-sm font-medium">Print / Save PDF</span>
      </button>

      {/* A4 Paper Container */}
      <main className="bg-white w-full max-w-[210mm] min-h-[297mm] p-[15mm] md:p-[20mm] shadow-2xl print:shadow-none print:w-full print:max-w-none print:p-0 print:m-0 mx-auto">
        
        <ResumeHeader 
          name={RESUME_DATA.name}
          title={RESUME_DATA.title}
          contact={RESUME_DATA.contact}
          openTo={RESUME_DATA.openTo}
        />

        <Section title="Summary" className="mb-6">
          <p className="text-sm text-gray-600 leading-relaxed">
            {RESUME_DATA.summary}
          </p>
        </Section>

        <Skills skills={RESUME_DATA.skills} />

        <ExperienceList experiences={RESUME_DATA.experience} />

        <ProjectList projects={RESUME_DATA.projects} />
        
        <EducationList education={RESUME_DATA.education} />

        <div className="mt-6 pt-6 border-t border-gray-100">
             <AdditionalInfo 
                certifications={RESUME_DATA.certifications} 
                extras={RESUME_DATA.extras}
             />
        </div>

      </main>
    </div>
  );
};

export default App;