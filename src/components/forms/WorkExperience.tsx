'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { WorkExperience as WorkExperienceType } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

export function WorkExperience() {
    const { cvData, updateCVData } = useCVContext();
    const { workExperience } = cvData;

    const addExperience = () => {
        const newExp: WorkExperienceType = {
            id: generateId(),
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: '',
        };
        updateCVData('workExperience', [...workExperience, newExp]);
    };

    const removeExperience = (id: string) => {
        updateCVData('workExperience', workExperience.filter((exp) => exp.id !== id));
    };

    const updateExperience = (id: string, field: keyof WorkExperienceType, value: string | boolean) => {
        updateCVData(
            'workExperience',
            workExperience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Work Experience</CardTitle>
                <CardDescription>Add your relevant work history, starting with the most recent.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {workExperience.map((exp, index) => (
                        <div key={exp.id} className="p-4 border border-gray-200 rounded-lg relative">
                            <div className="absolute top-2 right-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeExperience(exp.id)}
                                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                            <h4 className="font-medium text-gray-700 mb-4">Experience {index + 1}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Job Title"
                                    placeholder="Software Engineer"
                                    value={exp.position}
                                    onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                                />
                                <Input
                                    label="Company"
                                    placeholder="Tech Corp"
                                    value={exp.company}
                                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                />
                                <Input
                                    label="Location"
                                    placeholder="New York, NY"
                                    value={exp.location}
                                    onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                                />
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id={`current-${exp.id}`}
                                        checked={exp.current}
                                        onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                                        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                    />
                                    <label htmlFor={`current-${exp.id}`} className="text-sm text-gray-700">
                                        I currently work here
                                    </label>
                                </div>
                                <Input
                                    type="month"
                                    label="Start Date"
                                    value={exp.startDate}
                                    onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                                />
                                <Input
                                    type="month"
                                    label="End Date"
                                    value={exp.endDate}
                                    onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                                    disabled={exp.current}
                                />
                                <div className="md:col-span-2">
                                    <Textarea
                                        label="Description"
                                        placeholder="Describe your responsibilities and achievements..."
                                        value={exp.description}
                                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                        rows={4}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addExperience} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Work Experience
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
