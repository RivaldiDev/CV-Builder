'use client';

import React, { useState } from 'react';
import { useCVContext } from '@/context/CVContext';
import { Button } from '@/components/ui/Button';
import { TemplateType } from '@/lib/types';
import { generateDocx } from '@/components/export/DocxGenerator';
import { generatePDF } from '@/components/export/PDFGenerator';
import { Download, Share2, ChevronDown, Palette, FileText, Sparkles, AlignLeft } from 'lucide-react';

export function Header() {
    const { cvData, setTemplate } = useCVContext();
    const [showExportMenu, setShowExportMenu] = useState(false);
    const [showTemplateMenu, setShowTemplateMenu] = useState(false);
    const [exporting, setExporting] = useState(false);

    const templates: { id: TemplateType; name: string; icon: React.ElementType; description: string }[] = [
        { id: 'ats', name: 'ATS Friendly', icon: FileText, description: 'Optimized for applicant tracking systems' },
        { id: 'creative', name: 'Creative', icon: Sparkles, description: 'Modern two-column design with colors' },
        { id: 'standard', name: 'Standard', icon: AlignLeft, description: 'Professional and clean layout' },
    ];

    const handleExportPDF = async () => {
        setExporting(true);
        setShowExportMenu(false);
        try {
            await generatePDF(cvData);
        } finally {
            setExporting(false);
        }
    };

    const handleExportDocx = async () => {
        setExporting(true);
        setShowExportMenu(false);
        try {
            await generateDocx(cvData);
        } finally {
            setExporting(false);
        }
    };

    const handleTemplateChange = (templateId: TemplateType) => {
        setTemplate(templateId);
        setShowTemplateMenu(false);
    };

    const currentTemplate = templates.find(t => t.id === cvData.template);

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold text-gray-900">CV Builder</h1>
            </div>

            <div className="flex items-center gap-3">
                {/* Template Selector */}
                <div className="relative">
                    <Button
                        variant="outline"
                        onClick={() => setShowTemplateMenu(!showTemplateMenu)}
                        className="flex items-center gap-2"
                    >
                        <Palette className="w-4 h-4" />
                        Change template
                    </Button>

                    {showTemplateMenu && (
                        <>
                            <div
                                className="fixed inset-0 z-10"
                                onClick={() => setShowTemplateMenu(false)}
                            />
                            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 z-20 overflow-hidden">
                                {templates.map((template) => {
                                    const Icon = template.icon;
                                    const isActive = cvData.template === template.id;
                                    return (
                                        <button
                                            key={template.id}
                                            onClick={() => handleTemplateChange(template.id)}
                                            className={`w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors ${isActive ? 'bg-blue-50' : ''}`}
                                        >
                                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isActive ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <div className="text-left">
                                                <p className={`font-medium ${isActive ? 'text-blue-700' : 'text-gray-900'}`}>{template.name}</p>
                                                <p className="text-xs text-gray-500">{template.description}</p>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    )}
                </div>

                {/* Share Button */}
                <Button variant="outline" className="flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share
                </Button>

                {/* Download Dropdown */}
                <div className="relative">
                    <Button
                        onClick={() => setShowExportMenu(!showExportMenu)}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                        disabled={exporting}
                    >
                        <Download className="w-4 h-4" />
                        {exporting ? 'Exporting...' : 'Download'}
                        <ChevronDown className="w-4 h-4" />
                    </Button>

                    {showExportMenu && (
                        <>
                            <div
                                className="fixed inset-0 z-10"
                                onClick={() => setShowExportMenu(false)}
                            />
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-20 overflow-hidden">
                                <button
                                    onClick={handleExportPDF}
                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                                >
                                    <div className="w-8 h-8 rounded bg-red-100 text-red-600 flex items-center justify-center">
                                        <FileText className="w-4 h-4" />
                                    </div>
                                    <span className="font-medium text-gray-900">PDF</span>
                                </button>
                                <button
                                    onClick={handleExportDocx}
                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                                >
                                    <div className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center">
                                        <FileText className="w-4 h-4" />
                                    </div>
                                    <span className="font-medium text-gray-900">DOCX</span>
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
