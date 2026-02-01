'use client';

import React, { useState } from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Plus, X } from 'lucide-react';

export function Hobbies() {
    const { cvData, updateCVData } = useCVContext();
    const { hobbies } = cvData;
    const [newHobby, setNewHobby] = useState('');

    const addHobby = () => {
        if (newHobby.trim()) {
            updateCVData('hobbies', [...hobbies, newHobby.trim()]);
            setNewHobby('');
        }
    };

    const removeHobby = (index: number) => {
        updateCVData('hobbies', hobbies.filter((_, i) => i !== index));
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addHobby();
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Hobbies & Interests</CardTitle>
                <CardDescription>Share your interests to add personality to your CV.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex gap-2 mb-4">
                    <Input
                        placeholder="Type a hobby and press Enter"
                        value={newHobby}
                        onChange={(e) => setNewHobby(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <Button onClick={addHobby}>
                        <Plus className="w-4 h-4" />
                    </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {hobbies.map((hobby, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-2 rounded-lg group"
                        >
                            <span>{hobby}</span>
                            <button
                                onClick={() => removeHobby(index)}
                                className="opacity-0 group-hover:opacity-100 transition-opacity text-green-500 hover:text-green-700"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
                {hobbies.length === 0 && (
                    <p className="text-gray-400 text-sm text-center py-4">No hobbies added yet.</p>
                )}
            </CardContent>
        </Card>
    );
}
