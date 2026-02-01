'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Textarea } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export function ProfessionalSummary() {
    const { cvData, updateCVData } = useCVContext();

    return (
        <Card>
            <CardHeader>
                <CardTitle>Professional Summary</CardTitle>
                <CardDescription>Write 2-4 sentences about your professional background and goals.</CardDescription>
            </CardHeader>
            <CardContent>
                <Textarea
                    id="summary"
                    placeholder="Experienced software engineer with 5+ years of expertise in building scalable web applications..."
                    value={cvData.professionalSummary}
                    onChange={(e) => updateCVData('professionalSummary', e.target.value)}
                    rows={5}
                />
                <p className="mt-2 text-sm text-gray-500">
                    {cvData.professionalSummary.length}/400 characters
                </p>
            </CardContent>
        </Card>
    );
}
