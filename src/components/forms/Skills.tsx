'use client';

import React, { useState } from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Skill } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { Plus, X } from 'lucide-react';

export function Skills() {
    const { cvData, updateCVData } = useCVContext();
    const { skills } = cvData;
    const [newSkill, setNewSkill] = useState('');

    const addSkill = () => {
        if (newSkill.trim()) {
            const skill: Skill = {
                id: generateId(),
                name: newSkill.trim(),
                level: 'intermediate',
            };
            updateCVData('skills', [...skills, skill]);
            setNewSkill('');
        }
    };

    const removeSkill = (id: string) => {
        updateCVData('skills', skills.filter((skill) => skill.id !== id));
    };

    const updateSkillLevel = (id: string, level: Skill['level']) => {
        updateCVData(
            'skills',
            skills.map((skill) => (skill.id === id ? { ...skill, level } : skill))
        );
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Skills</CardTitle>
                <CardDescription>Add skills that are relevant to your target position.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex gap-2 mb-4">
                    <Input
                        placeholder="Type a skill and press Enter"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <Button onClick={addSkill}>
                        <Plus className="w-4 h-4" />
                    </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                        <div
                            key={skill.id}
                            className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg group"
                        >
                            <span className="font-medium">{skill.name}</span>
                            <select
                                value={skill.level}
                                onChange={(e) => updateSkillLevel(skill.id, e.target.value as Skill['level'])}
                                className="text-xs bg-transparent border-none focus:outline-none cursor-pointer"
                            >
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">Intermediate</option>
                                <option value="advanced">Advanced</option>
                                <option value="expert">Expert</option>
                            </select>
                            <button
                                onClick={() => removeSkill(skill.id)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500 hover:text-blue-700"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
                {skills.length === 0 && (
                    <p className="text-gray-400 text-sm text-center py-4">No skills added yet. Start typing to add skills.</p>
                )}
            </CardContent>
        </Card>
    );
}
