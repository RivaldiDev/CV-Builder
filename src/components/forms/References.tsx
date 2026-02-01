'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Reference } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

export function References() {
    const { cvData, updateCVData } = useCVContext();
    const { references } = cvData;

    const addReference = () => {
        const newRef: Reference = {
            id: generateId(),
            name: '',
            position: '',
            company: '',
            email: '',
            phone: '',
        };
        updateCVData('references', [...references, newRef]);
    };

    const removeReference = (id: string) => {
        updateCVData('references', references.filter((r) => r.id !== id));
    };

    const updateReference = (id: string, field: keyof Reference, value: string) => {
        updateCVData(
            'references',
            references.map((r) => (r.id === id ? { ...r, [field]: value } : r))
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>References</CardTitle>
                <CardDescription>Add professional references who can vouch for your work.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {references.map((ref, index) => (
                        <div key={ref.id} className="p-4 border border-gray-200 rounded-lg relative">
                            <div className="absolute top-2 right-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeReference(ref.id)}
                                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                            <h4 className="font-medium text-gray-700 mb-3">Reference {index + 1}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Name"
                                    placeholder="Jane Smith"
                                    value={ref.name}
                                    onChange={(e) => updateReference(ref.id, 'name', e.target.value)}
                                />
                                <Input
                                    label="Position"
                                    placeholder="Senior Manager"
                                    value={ref.position}
                                    onChange={(e) => updateReference(ref.id, 'position', e.target.value)}
                                />
                                <Input
                                    label="Company"
                                    placeholder="Tech Corp"
                                    value={ref.company}
                                    onChange={(e) => updateReference(ref.id, 'company', e.target.value)}
                                />
                                <Input
                                    type="email"
                                    label="Email"
                                    placeholder="jane@company.com"
                                    value={ref.email}
                                    onChange={(e) => updateReference(ref.id, 'email', e.target.value)}
                                />
                                <Input
                                    label="Phone (optional)"
                                    placeholder="+1 234 567 8900"
                                    value={ref.phone || ''}
                                    onChange={(e) => updateReference(ref.id, 'phone', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addReference} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Reference
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
