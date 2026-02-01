'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Certification } from '@/lib/types';
import { generateId } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

export function Certifications() {
    const { cvData, updateCVData } = useCVContext();
    const { certifications } = cvData;

    const addCertification = () => {
        const newCert: Certification = {
            id: generateId(),
            name: '',
            issuer: '',
            date: '',
            url: '',
        };
        updateCVData('certifications', [...certifications, newCert]);
    };

    const removeCertification = (id: string) => {
        updateCVData('certifications', certifications.filter((cert) => cert.id !== id));
    };

    const updateCertification = (id: string, field: keyof Certification, value: string) => {
        updateCVData(
            'certifications',
            certifications.map((cert) => (cert.id === id ? { ...cert, [field]: value } : cert))
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Certifications</CardTitle>
                <CardDescription>Add professional certifications you have earned.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {certifications.map((cert, index) => (
                        <div key={cert.id} className="p-4 border border-gray-200 rounded-lg relative">
                            <div className="absolute top-2 right-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeCertification(cert.id)}
                                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                            <h4 className="font-medium text-gray-700 mb-3">Certification {index + 1}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Input
                                    label="Certification Name"
                                    placeholder="AWS Solutions Architect"
                                    value={cert.name}
                                    onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                                />
                                <Input
                                    label="Issuing Organization"
                                    placeholder="Amazon Web Services"
                                    value={cert.issuer}
                                    onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                                />
                                <Input
                                    type="month"
                                    label="Date Obtained"
                                    value={cert.date}
                                    onChange={(e) => updateCertification(cert.id, 'date', e.target.value)}
                                />
                                <Input
                                    label="Credential URL (optional)"
                                    placeholder="https://..."
                                    value={cert.url || ''}
                                    onChange={(e) => updateCertification(cert.id, 'url', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}
                    <Button variant="outline" onClick={addCertification} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Certification
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
