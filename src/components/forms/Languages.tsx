'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Language } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

export function Languages() {
    const { cvData, updateCVData } = useCVContext();
    const { languages } = cvData;

    const addLanguage = () => {
        const newLang: Language = {
            id: generateId(),
            name: '',
            level: 'conversational',
        };
        updateCVData('languages', [...languages, newLang]);
    };

    const removeLanguage = (id: string) => {
        updateCVData('languages', languages.filter((l) => l.id !== id));
    };

    const updateLanguage = (id: string, field: keyof Language, value: string) => {
        updateCVData(
            'languages',
            languages.map((l) => (l.id === id ? { ...l, [field]: value } : l))
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Languages</CardTitle>
                <CardDescription>Add languages you speak and your proficiency level.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {languages.map((lang) => (
                        <div key={lang.id} className="flex items-center gap-4">
                            <div className="flex-1">
                                <Input
                                    placeholder="Language name"
                                    value={lang.name}
                                    onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
                                />
                            </div>
                            <select
                                value={lang.level}
                                onChange={(e) => updateLanguage(lang.id, 'level', e.target.value)}
                                className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="basic">Basic</option>
                                <option value="conversational">Conversational</option>
                                <option value="fluent">Fluent</option>
                                <option value="native">Native</option>
                            </select>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeLanguage(lang.id)}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addLanguage} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Language
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
