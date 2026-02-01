'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { Input } from '@/components/ui/Input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export function ContactInfo() {
    const { cvData, updateCVData } = useCVContext();
    const { contactInfo } = cvData;

    const handleChange = (field: keyof typeof contactInfo, value: string) => {
        updateCVData('contactInfo', { ...contactInfo, [field]: value });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>How can employers reach you?</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        id="email"
                        type="email"
                        label="Email Address"
                        placeholder="john@example.com"
                        value={contactInfo.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                    />
                    <Input
                        id="phone"
                        type="tel"
                        label="Phone Number"
                        placeholder="+1 234 567 8900"
                        value={contactInfo.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                    />
                    <div className="md:col-span-2">
                        <Input
                            id="address"
                            label="Address"
                            placeholder="123 Main Street"
                            value={contactInfo.address}
                            onChange={(e) => handleChange('address', e.target.value)}
                        />
                    </div>
                    <Input
                        id="city"
                        label="City"
                        placeholder="New York"
                        value={contactInfo.city}
                        onChange={(e) => handleChange('city', e.target.value)}
                    />
                    <Input
                        id="country"
                        label="Country"
                        placeholder="United States"
                        value={contactInfo.country}
                        onChange={(e) => handleChange('country', e.target.value)}
                    />
                    <Input
                        id="linkedin"
                        label="LinkedIn (optional)"
                        placeholder="linkedin.com/in/johndoe"
                        value={contactInfo.linkedin || ''}
                        onChange={(e) => handleChange('linkedin', e.target.value)}
                    />
                    <Input
                        id="website"
                        label="Website (optional)"
                        placeholder="johndoe.com"
                        value={contactInfo.website || ''}
                        onChange={(e) => handleChange('website', e.target.value)}
                    />
                </div>
            </CardContent>
        </Card>
    );
}
