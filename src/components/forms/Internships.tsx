'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Internship } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

export function Internships() {
    const { cvData, updateCVData } = useCVContext();
    const { internships } = cvData;

    const addInternship = () => {
        const newIntern: Internship = {
            id: generateId(),
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            description: '',
        };
        updateCVData('internships', [...internships, newIntern]);
    };

    const removeInternship = (id: string) => {
        updateCVData('internships', internships.filter((i) => i.id !== id));
    };

    const updateInternship = (id: string, field: keyof Internship, value: string) => {
        updateCVData(
            'internships',
            internships.map((i) => (i.id === id ? { ...i, [field]: value } : i))
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Internships</CardTitle>
                <CardDescription>Add internship experiences.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {internships.map((intern, index) => (
                        <div key={intern.id} className="p-4 border border-gray-200 rounded-lg relative">
                            <div className="absolute top-2 right-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeInternship(intern.id)}
                                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                            <h4 className="font-medium text-gray-700 mb-4">Internship {index + 1}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Position"
                                    placeholder="Software Engineering Intern"
                                    value={intern.position}
                                    onChange={(e) => updateInternship(intern.id, 'position', e.target.value)}
                                />
                                <Input
                                    label="Company"
                                    placeholder="Tech Corp"
                                    value={intern.company}
                                    onChange={(e) => updateInternship(intern.id, 'company', e.target.value)}
                                />
                                <Input
                                    label="Location"
                                    placeholder="City, Country"
                                    value={intern.location}
                                    onChange={(e) => updateInternship(intern.id, 'location', e.target.value)}
                                />
                                <div></div>
                                <Input
                                    type="month"
                                    label="Start Date"
                                    value={intern.startDate}
                                    onChange={(e) => updateInternship(intern.id, 'startDate', e.target.value)}
                                />
                                <Input
                                    type="month"
                                    label="End Date"
                                    value={intern.endDate}
                                    onChange={(e) => updateInternship(intern.id, 'endDate', e.target.value)}
                                />
                                <div className="md:col-span-2">
                                    <Textarea
                                        label="Description"
                                        placeholder="Describe your responsibilities and achievements..."
                                        value={intern.description}
                                        onChange={(e) => updateInternship(intern.id, 'description', e.target.value)}
                                        rows={3}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addInternship} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Internship
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
