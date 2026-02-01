'use client';

import React from 'react';
import { useCVContext } from '@/context/CVContext';
import { StandardTemplate } from '@/components/templates/StandardTemplate';
import { ATSTemplate } from '@/components/templates/ATSTemplate';
import { CreativeTemplate } from '@/components/templates/CreativeTemplate';

export function CVPreview() {
    const { cvData } = useCVContext();

    const renderTemplate = () => {
        switch (cvData.template) {
            case 'ats':
                return <ATSTemplate data={cvData} />;
            case 'creative':
                return <CreativeTemplate data={cvData} />;
            default:
                return <StandardTemplate data={cvData} />;
        }
    };

    return (
        <div className="bg-gray-100 rounded-lg p-4 h-full overflow-auto">
            <div
                className="bg-white shadow-xl mx-auto origin-top"
                style={{
                    width: '210mm',
                    minHeight: '297mm',
                    transform: 'scale(0.45)',
                    transformOrigin: 'top center',
                    marginBottom: '-55%'
                }}
            >
                {renderTemplate()}
            </div>
        </div>
    );
}
