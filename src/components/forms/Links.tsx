'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Link } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

export function Links() {
    const { cvData, updateCVData } = useCVContext();
    const { links } = cvData;

    const addLink = () => {
        const newLink: Link = {
            id: generateId(),
            label: '',
            url: '',
        };
        updateCVData('links', [...links, newLink]);
    };

    const removeLink = (id: string) => {
        updateCVData('links', links.filter((l) => l.id !== id));
    };

    const updateLink = (id: string, field: keyof Link, value: string) => {
        updateCVData(
            'links',
            links.map((l) => (l.id === id ? { ...l, [field]: value } : l))
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Links</CardTitle>
                <CardDescription>Add links to your portfolio, GitHub, or other relevant pages.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {links.map((link) => (
                        <div key={link.id} className="flex items-center gap-4">
                            <div className="flex-1">
                                <Input
                                    placeholder="Label (e.g., Portfolio)"
                                    value={link.label}
                                    onChange={(e) => updateLink(link.id, 'label', e.target.value)}
                                />
                            </div>
                            <div className="flex-1">
                                <Input
                                    placeholder="URL"
                                    value={link.url}
                                    onChange={(e) => updateLink(link.id, 'url', e.target.value)}
                                />
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeLink(link.id)}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addLink} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Link
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
