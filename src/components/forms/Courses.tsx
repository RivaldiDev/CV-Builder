'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Course } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

export function Courses() {
    const { cvData, updateCVData } = useCVContext();
    const { courses } = cvData;

    const addCourse = () => {
        const newCourse: Course = {
            id: generateId(),
            name: '',
            provider: '',
            date: '',
        };
        updateCVData('courses', [...courses, newCourse]);
    };

    const removeCourse = (id: string) => {
        updateCVData('courses', courses.filter((c) => c.id !== id));
    };

    const updateCourse = (id: string, field: keyof Course, value: string) => {
        updateCVData(
            'courses',
            courses.map((c) => (c.id === id ? { ...c, [field]: value } : c))
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Courses</CardTitle>
                <CardDescription>Add relevant courses or training programs.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {courses.map((course, index) => (
                        <div key={course.id} className="p-4 border border-gray-200 rounded-lg relative">
                            <div className="absolute top-2 right-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeCourse(course.id)}
                                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                            <h4 className="font-medium text-gray-700 mb-3">Course {index + 1}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Input
                                    label="Course Name"
                                    placeholder="Full Stack Web Development"
                                    value={course.name}
                                    onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                                />
                                <Input
                                    label="Provider"
                                    placeholder="Coursera, Udemy, etc."
                                    value={course.provider}
                                    onChange={(e) => updateCourse(course.id, 'provider', e.target.value)}
                                />
                                <Input
                                    type="month"
                                    label="Completion Date"
                                    value={course.date}
                                    onChange={(e) => updateCourse(course.id, 'date', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addCourse} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Course
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
