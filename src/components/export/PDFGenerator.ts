'use client';

import { CVData } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export async function generatePDF(data: CVData) {
    const { personalDetails, contactInfo, professionalSummary, workExperience, education, skills, certifications, courses, languages, links, hobbies, references, internships, enabledSections, template } = data;

    const fullName = `${personalDetails.firstName} ${personalDetails.lastName}`.trim() || 'Your Name';

    // Dynamically import jspdf to avoid SSR issues
    const { jsPDF } = await import('jspdf');

    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const contentWidth = pageWidth - 2 * margin;
    let y = margin;

    const primaryColor = template === 'creative' ? '#4F46E5' : template === 'ats' ? '#000000' : '#2563EB';

    const checkNewPage = (neededSpace: number) => {
        if (y + neededSpace > pageHeight - margin) {
            doc.addPage();
            y = margin;
        }
    };

    const addSectionTitle = (title: string) => {
        checkNewPage(15);
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(primaryColor);
        doc.text(title.toUpperCase(), margin, y);
        y += 1;
        doc.setDrawColor(primaryColor);
        doc.setLineWidth(0.3);
        doc.line(margin, y, pageWidth - margin, y);
        y += 6;
        doc.setTextColor('#000000');
    };

    // Header
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor('#000000');
    doc.text(fullName, pageWidth / 2, y, { align: 'center' });
    y += 7;

    if (personalDetails.title) {
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(primaryColor);
        doc.text(personalDetails.title, pageWidth / 2, y, { align: 'center' });
        y += 6;
    }

    // Contact info
    const contactParts = [
        contactInfo.email,
        contactInfo.phone,
        contactInfo.city && contactInfo.country ? `${contactInfo.city}, ${contactInfo.country}` : '',
        contactInfo.linkedin,
    ].filter(Boolean);

    if (contactParts.length > 0) {
        doc.setFontSize(9);
        doc.setTextColor('#666666');
        doc.text(contactParts.join('  |  '), pageWidth / 2, y, { align: 'center' });
        y += 4;
        doc.setDrawColor(primaryColor);
        doc.setLineWidth(0.5);
        doc.line(margin, y, pageWidth - margin, y);
        y += 8;
    }

    // Professional Summary
    if (enabledSections.includes('professionalSummary') && professionalSummary) {
        addSectionTitle('Professional Summary');
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor('#333333');
        const lines = doc.splitTextToSize(professionalSummary, contentWidth);
        checkNewPage(lines.length * 5);
        doc.text(lines, margin, y);
        y += lines.length * 4.5 + 6;
    }

    // Work Experience
    if (enabledSections.includes('workExperience') && workExperience.length > 0) {
        addSectionTitle('Work Experience');
        workExperience.forEach((exp) => {
            checkNewPage(25);
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor('#000000');
            doc.text(exp.position, margin, y);

            const dateText = `${formatDate(exp.startDate)} - ${exp.current ? 'Present' : formatDate(exp.endDate)}`;
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9);
            doc.setTextColor('#666666');
            doc.text(dateText, pageWidth - margin, y, { align: 'right' });
            y += 4;

            doc.setFontSize(9);
            doc.text(`${exp.company} • ${exp.location}`, margin, y);
            y += 5;

            if (exp.description) {
                doc.setTextColor('#333333');
                const descLines = doc.splitTextToSize(exp.description, contentWidth - 5);
                checkNewPage(descLines.length * 4);
                doc.text(descLines, margin + 3, y);
                y += descLines.length * 3.5 + 4;
            }
        });
        y += 2;
    }

    // Education
    if (enabledSections.includes('education') && education.length > 0) {
        addSectionTitle('Education');
        education.forEach((edu) => {
            checkNewPage(15);
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor('#000000');
            doc.text(`${edu.degree} in ${edu.field}`, margin, y);

            const dateText = `${formatDate(edu.startDate)} - ${formatDate(edu.endDate)}`;
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(9);
            doc.setTextColor('#666666');
            doc.text(dateText, pageWidth - margin, y, { align: 'right' });
            y += 4;

            doc.text(`${edu.institution} • ${edu.location}${edu.gpa ? ` • GPA: ${edu.gpa}` : ''}`, margin, y);
            y += 6;
        });
        y += 2;
    }

    // Skills
    if (enabledSections.includes('skills') && skills.length > 0) {
        addSectionTitle('Skills');
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor('#333333');
        const skillText = skills.map(s => s.name).join(' • ');
        const skillLines = doc.splitTextToSize(skillText, contentWidth);
        checkNewPage(skillLines.length * 4);
        doc.text(skillLines, margin, y);
        y += skillLines.length * 4 + 4;
    }

    // Certifications
    if (enabledSections.includes('certifications') && certifications.length > 0) {
        addSectionTitle('Certifications');
        certifications.forEach((cert) => {
            checkNewPage(6);
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor('#333333');
            doc.text(`${cert.name} - ${cert.issuer} (${formatDate(cert.date)})`, margin, y);
            y += 4;
        });
        y += 2;
    }

    // Courses
    if (enabledSections.includes('courses') && courses.length > 0) {
        addSectionTitle('Courses');
        courses.forEach((course) => {
            checkNewPage(6);
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor('#333333');
            doc.text(`${course.name} - ${course.provider}`, margin, y);
            y += 4;
        });
        y += 2;
    }

    // Languages
    if (enabledSections.includes('languages') && languages.length > 0) {
        addSectionTitle('Languages');
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor('#333333');
        doc.text(languages.map(l => `${l.name} (${l.level})`).join(' • '), margin, y);
        y += 6;
    }

    // Hobbies
    if (enabledSections.includes('hobbies') && hobbies.length > 0) {
        addSectionTitle('Interests');
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor('#333333');
        doc.text(hobbies.join(' • '), margin, y);
        y += 6;
    }

    // Internships
    if (enabledSections.includes('internships') && internships.length > 0) {
        addSectionTitle('Internships');
        internships.forEach((intern) => {
            checkNewPage(15);
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor('#000000');
            doc.text(intern.position, margin, y);
            y += 4;
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor('#666666');
            doc.text(`${intern.company} • ${formatDate(intern.startDate)} - ${formatDate(intern.endDate)}`, margin, y);
            y += 5;
        });
        y += 2;
    }

    // References
    if (enabledSections.includes('references') && references.length > 0) {
        addSectionTitle('References');
        references.forEach((ref) => {
            checkNewPage(10);
            doc.setFontSize(9);
            doc.setFont('helvetica', 'bold');
            doc.setTextColor('#000000');
            doc.text(ref.name, margin, y);
            y += 4;
            doc.setFont('helvetica', 'normal');
            doc.setTextColor('#666666');
            doc.text(`${ref.position} at ${ref.company} • ${ref.email}`, margin, y);
            y += 5;
        });
    }

    // Links
    if (enabledSections.includes('links') && links.length > 0) {
        addSectionTitle('Links');
        links.forEach((link) => {
            checkNewPage(6);
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(primaryColor);
            doc.text(`${link.label}: ${link.url}`, margin, y);
            y += 4;
        });
    }

    doc.save(`${fullName.replace(/\s+/g, '_')}_CV.pdf`);
}
