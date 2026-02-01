'use client';

import React from 'react';
import { CVProvider, useCVContext } from '@/context/CVContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { CVPreview } from '@/components/preview/CVPreview';
import { Button } from '@/components/ui/Button';
import { SectionType, sectionLabels } from '@/lib/types';
import {
  PersonalDetails,
  ContactInfo,
  ProfessionalSummary,
  WorkExperience,
  Education,
  Skills,
  Certifications,
  Courses,
  Languages,
  Links,
  Hobbies,
  References,
  Internships,
  AddSection,
} from '@/components/forms';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const sectionComponents: Record<SectionType, React.ComponentType> = {
  personalDetails: PersonalDetails,
  contactInfo: ContactInfo,
  professionalSummary: ProfessionalSummary,
  workExperience: WorkExperience,
  education: Education,
  skills: Skills,
  certifications: Certifications,
  courses: Courses,
  languages: Languages,
  links: Links,
  hobbies: Hobbies,
  references: References,
  internships: Internships,
};

function CVBuilderContent() {
  const { currentSection, setCurrentSection, markSectionComplete, cvData } = useCVContext();

  const defaultSections: SectionType[] = [
    'personalDetails',
    'contactInfo',
    'workExperience',
    'skills',
    'education',
    'professionalSummary',
  ];

  const optionalSections: SectionType[] = [
    'certifications',
    'courses',
    'languages',
    'links',
    'hobbies',
    'references',
    'internships',
  ];

  const enabledOptionalSections = optionalSections.filter(s => cvData.enabledSections.includes(s));
  const allSections = [...defaultSections, ...enabledOptionalSections];

  const currentIndex = allSections.indexOf(currentSection);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === allSections.length - 1;

  const handleNext = () => {
    markSectionComplete(currentSection);
    if (!isLast) {
      setCurrentSection(allSections[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    if (!isFirst) {
      setCurrentSection(allSections[currentIndex - 1]);
    }
  };

  const CurrentComponent = sectionComponents[currentSection];

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-2xl mx-auto">
            {/* Current Section Form */}
            {CurrentComponent && <CurrentComponent />}

            {/* Add Section Card (shown after main sections) */}
            {currentSection === 'professionalSummary' && (
              <div className="mt-6">
                <AddSection />
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={isFirst}
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </Button>
              <Button
                onClick={handleNext}
                className="flex items-center gap-2"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </main>

        {/* Preview Panel */}
        <aside className="w-96 bg-gray-100 border-l border-gray-200 p-4 hidden lg:block overflow-hidden">
          <div className="sticky top-0">
            <CVPreview />
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <CVProvider>
      <CVBuilderContent />
    </CVProvider>
  );
}
