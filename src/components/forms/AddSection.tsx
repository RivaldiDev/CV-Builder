'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { SectionType, sectionLabels } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Globe, Link2, Heart, Users, Building } from 'lucide-react';
import { cn } from '@/lib/utils';

const optionalSections: { id: SectionType; icon: React.ElementType; description: string }[] = [
    { id: 'languages', icon: Globe, description: 'Languages you speak' },
    { id: 'links', icon: Link2, description: 'Portfolio, GitHub, etc.' },
    { id: 'hobbies', icon: Heart, description: 'Your interests and hobbies' },
    { id: 'references', icon: Users, description: 'Professional references' },
    { id: 'internships', icon: Building, description: 'Internship experiences' },
];

export function AddSection() {
    const { cvData, toggleSection, setCurrentSection } = useCVContext();

    const handleToggle = (section: SectionType) => {
        toggleSection(section);
        if (!cvData.enabledSections.includes(section)) {
            setCurrentSection(section);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Add section</CardTitle>
                <CardDescription>
                    Choose only the sections that will make your resume stronger. Focus on the ones most relevant to your career.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-3">
                    {optionalSections.map(({ id, icon: Icon, description }) => {
                        const isEnabled = cvData.enabledSections.includes(id);
                        return (
                            <button
                                key={id}
                                onClick={() => handleToggle(id)}
                                className={cn(
                                    'flex items-center gap-3 p-4 rounded-lg border-2 transition-all text-left',
                                    isEnabled
                                        ? 'border-blue-500 bg-blue-50'
                                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                )}
                            >
                                <Icon className={cn('w-5 h-5', isEnabled ? 'text-blue-600' : 'text-gray-400')} />
                                <div>
                                    <p className={cn('font-medium', isEnabled ? 'text-blue-700' : 'text-gray-700')}>
                                        {sectionLabels[id]}
                                    </p>
                                    <p className="text-xs text-gray-500">{description}</p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
