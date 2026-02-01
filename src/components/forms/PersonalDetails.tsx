'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export function PersonalDetails() {
    const { cvData, updateCVData } = useCVContext();
    const { personalDetails } = cvData;

    const handleChange = (field: keyof typeof personalDetails, value: string) => {
        updateCVData('personalDetails', { ...personalDetails, [field]: value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Personal Details</CardTitle>
                <CardDescription>Add your personal information to help employers know who you are.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        id="firstName"
                        label="First Name"
                        placeholder="John"
                        value={personalDetails.firstName}
                        onChange={(e) => handleChange('firstName', e.target.value)}
                    />
                    <Input
                        id="lastName"
                        label="Last Name"
                        placeholder="Doe"
                        value={personalDetails.lastName}
                        onChange={(e) => handleChange('lastName', e.target.value)}
                    />
                    <div className="md:col-span-2">
                        <Input
                            id="title"
                            label="Professional Title"
                            placeholder="Software Engineer"
                            value={personalDetails.title}
                            onChange={(e) => handleChange('title', e.target.value)}
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
