'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { SectionType, sectionLabels } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
    User, Mail, Briefcase, GraduationCap, Wrench, Award, BookOpen,
    Globe, Link2, Heart, Users, Building, FileText, Check, ChevronLeft
} from 'lucide-react';

const sectionIcons: Record<SectionType, React.ElementType> = {
    personalDetails: User,
    contactInfo: Mail,
    professionalSummary: FileText,
    workExperience: Briefcase,
    education: GraduationCap,
    skills: Wrench,
    certifications: Award,
    courses: BookOpen,
    languages: Globe,
    links: Link2,
    hobbies: Heart,
    references: Users,
    internships: Building,
};

interface SidebarProps {
    onBack?: () => void;
}

export function Sidebar({ onBack }: SidebarProps) {
    const { currentSection, setCurrentSection, completedSections, cvData } = useCVContext();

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

    return (
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
                <button
                    onClick={onBack}
                    className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
                >
                    <ChevronLeft className="w-5 h-5 mr-1" />
                    <span className="font-semibold text-lg">Your resume</span>
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4">
                <ul className="space-y-1">
                    {allSections.map((section) => {
                        const Icon = sectionIcons[section];
                        const isActive = currentSection === section;
                        const isCompleted = completedSections.includes(section);

                        return (
                            <li key={section}>
                                <button
                                    onClick={() => setCurrentSection(section)}
                                    className={cn(
                                        'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all',
                                        isActive
                                            ? 'bg-blue-50 text-blue-700'
                                            : 'text-gray-700 hover:bg-gray-50'
                                    )}
                                >
                                    <span className={cn(
                                        'w-6 h-6 rounded-full flex items-center justify-center text-xs',
                                        isCompleted
                                            ? 'bg-blue-600 text-white'
                                            : isActive
                                                ? 'bg-blue-100 text-blue-600'
                                                : 'bg-gray-100 text-gray-500'
                                    )}>
                                        {isCompleted ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                                    </span>
                                    <span className={cn('text-sm font-medium', isActive && 'text-blue-700')}>
                                        {sectionLabels[section]}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>

                {/* Add Section Link */}
                <button
                    onClick={() => setCurrentSection('personalDetails')}
                    className="mt-4 w-full flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:text-gray-700 transition-colors"
                >
                    <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-lg">+</span>
                    <span className="text-sm">Add section</span>
                </button>
            </nav>
        </aside>
    );
}
