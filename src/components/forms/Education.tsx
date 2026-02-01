'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Education as EducationType } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

export function Education() {
    const { cvData, updateCVData } = useCVContext();
    const { education } = cvData;

    const addEducation = () => {
        const newEdu: EducationType = {
            id: generateId(),
            institution: '',
            degree: '',
            field: '',
            location: '',
            startDate: '',
            endDate: '',
            gpa: '',
            description: '',
        };
        updateCVData('education', [...education, newEdu]);
    };

    const removeEducation = (id: string) => {
        updateCVData('education', education.filter((edu) => edu.id !== id));
    };

    const updateEducation = (id: string, field: keyof EducationType, value: string) => {
        updateCVData(
            'education',
            education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu))
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Education</CardTitle>
                <CardDescription>Add your educational background.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {education.map((edu, index) => (
                        <div key={edu.id} className="p-4 border border-gray-200 rounded-lg relative">
                            <div className="absolute top-2 right-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeEducation(edu.id)}
                                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                            <h4 className="font-medium text-gray-700 mb-4">Education {index + 1}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Institution"
                                    placeholder="University of Example"
                                    value={edu.institution}
                                    onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                                />
                                <Input
                                    label="Degree"
                                    placeholder="Bachelor's, Master's, etc."
                                    value={edu.degree}
                                    onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                />
                                <Input
                                    label="Field of Study"
                                    placeholder="Computer Science"
                                    value={edu.field}
                                    onChange={(e) => updateEducation(edu.id, 'field', e.target.value)}
                                />
                                <Input
                                    label="Location"
                                    placeholder="City, Country"
                                    value={edu.location}
                                    onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                                />
                                <Input
                                    type="month"
                                    label="Start Date"
                                    value={edu.startDate}
                                    onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                                />
                                <Input
                                    type="month"
                                    label="End Date"
                                    value={edu.endDate}
                                    onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                                />
                                <Input
                                    label="GPA (optional)"
                                    placeholder="3.8/4.0"
                                    value={edu.gpa || ''}
                                    onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                                />
                                <div className="md:col-span-2">
                                    <Textarea
                                        label="Description (optional)"
                                        placeholder="Relevant coursework, achievements, activities..."
                                        value={edu.description || ''}
                                        onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                                        rows={3}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addEducation} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Education
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
