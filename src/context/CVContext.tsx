'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CVData, defaultCVData, SectionType, TemplateType } from '@/lib/types';

interface CVContextType {
    cvData: CVData;
    updateCVData: <K extends keyof CVData>(key: K, value: CVData[K]) => void;
    currentSection: SectionType;
    setCurrentSection: (section: SectionType) => void;
    completedSections: SectionType[];
    markSectionComplete: (section: SectionType) => void;
    toggleSection: (section: SectionType) => void;
    setTemplate: (template: TemplateType) => void;
}

const CVContext = createContext<CVContextType | undefined>(undefined);

export function CVProvider({ children }: { children: ReactNode }) {
    const [cvData, setCVData] = useState<CVData>(defaultCVData);
    const [currentSection, setCurrentSection] = useState<SectionType>('personalDetails');
    const [completedSections, setCompletedSections] = useState<SectionType[]>([]);

    const updateCVData = <K extends keyof CVData>(key: K, value: CVData[K]) => {
        setCVData((prev) => ({ ...prev, [key]: value }));
    };

    const markSectionComplete = (section: SectionType) => {
        if (!completedSections.includes(section)) {
            setCompletedSections((prev) => [...prev, section]);
        }
    };

    const toggleSection = (section: SectionType) => {
        setCVData((prev) => {
            const enabled = prev.enabledSections.includes(section);
            return {
                ...prev,
                enabledSections: enabled
                    ? prev.enabledSections.filter((s) => s !== section)
                    : [...prev.enabledSections, section],
            };
        });
    };

    const setTemplate = (template: TemplateType) => {
        setCVData((prev) => ({ ...prev, template }));
    };

    return (
        <CVContext.Provider
            value={{
                cvData,
                updateCVData,
                currentSection,
                setCurrentSection,
                completedSections,
                markSectionComplete,
                toggleSection,
                setTemplate,
            }}
        >
            {children}
        </CVContext.Provider>
    );
}

export function useCVContext() {
    const context = useContext(CVContext);
    if (!context) {
        throw new Error('useCVContext must be used within a CVProvider');
    }
    return context;
}
