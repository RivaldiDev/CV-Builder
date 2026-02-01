import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType } from 'docx';
import { saveAs } from 'file-saver';
import { CVData } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export async function generateDocx(data: CVData) {
    const { personalDetails, contactInfo, professionalSummary, workExperience, education, skills, certifications, courses, languages, links, hobbies, references, internships, enabledSections, template } = data;

    const fullName = `${personalDetails.firstName} ${personalDetails.lastName}`.trim() || 'Your Name';

    const children: (Paragraph | Table)[] = [];

    // Header
    children.push(
        new Paragraph({
            children: [new TextRun({ text: fullName, bold: true, size: 32, font: 'Arial' })],
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
        })
    );

    if (personalDetails.title) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: personalDetails.title, size: 24, color: template === 'creative' ? '4F46E5' : '2563EB', font: 'Arial' })],
                alignment: AlignmentType.CENTER,
                spacing: { after: 100 },
            })
        );
    }

    // Contact Info
    const contactParts = [
        contactInfo.email,
        contactInfo.phone,
        contactInfo.city && contactInfo.country ? `${contactInfo.city}, ${contactInfo.country}` : '',
        contactInfo.linkedin,
    ].filter(Boolean);

    if (contactParts.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: contactParts.join(' | '), size: 20, color: '666666', font: 'Arial' })],
                alignment: AlignmentType.CENTER,
                spacing: { after: 200 },
                border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: '2563EB' } },
            })
        );
    }

    // Professional Summary
    if (enabledSections.includes('professionalSummary') && professionalSummary) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'PROFESSIONAL SUMMARY', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );
        children.push(
            new Paragraph({
                children: [new TextRun({ text: professionalSummary, size: 22, font: 'Arial' })],
                spacing: { after: 200 },
            })
        );
    }

    // Work Experience
    if (enabledSections.includes('workExperience') && workExperience.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'WORK EXPERIENCE', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );

        workExperience.forEach((exp) => {
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: exp.position, bold: true, size: 22, font: 'Arial' })],
                    spacing: { before: 100 },
                })
            );
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: `${exp.company} • ${exp.location}`, size: 20, font: 'Arial' }),
                        new TextRun({ text: ` | ${formatDate(exp.startDate)} - ${exp.current ? 'Present' : formatDate(exp.endDate)}`, size: 20, color: '666666', font: 'Arial' }),
                    ],
                })
            );
            if (exp.description) {
                exp.description.split('\n').filter(line => line.trim()).forEach(line => {
                    children.push(
                        new Paragraph({
                            children: [new TextRun({ text: `• ${line.replace(/^[-•]\s*/, '')}`, size: 20, font: 'Arial' })],
                            indent: { left: 360 },
                        })
                    );
                });
            }
        });
    }

    // Education
    if (enabledSections.includes('education') && education.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'EDUCATION', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );

        education.forEach((edu) => {
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: `${edu.degree} in ${edu.field}`, bold: true, size: 22, font: 'Arial' })],
                    spacing: { before: 100 },
                })
            );
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: `${edu.institution} • ${edu.location}`, size: 20, font: 'Arial' }),
                        new TextRun({ text: ` | ${formatDate(edu.startDate)} - ${formatDate(edu.endDate)}`, size: 20, color: '666666', font: 'Arial' }),
                        ...(edu.gpa ? [new TextRun({ text: ` | GPA: ${edu.gpa}`, size: 20, font: 'Arial' })] : []),
                    ],
                })
            );
        });
    }

    // Skills
    if (enabledSections.includes('skills') && skills.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'SKILLS', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );
        children.push(
            new Paragraph({
                children: [new TextRun({ text: skills.map(s => s.name).join(' • '), size: 20, font: 'Arial' })],
            })
        );
    }

    // Certifications
    if (enabledSections.includes('certifications') && certifications.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'CERTIFICATIONS', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );
        certifications.forEach((cert) => {
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: `${cert.name} - ${cert.issuer} (${formatDate(cert.date)})`, size: 20, font: 'Arial' })],
                })
            );
        });
    }

    // Courses
    if (enabledSections.includes('courses') && courses.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'COURSES', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );
        courses.forEach((course) => {
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: `${course.name} - ${course.provider}`, size: 20, font: 'Arial' })],
                })
            );
        });
    }

    // Languages
    if (enabledSections.includes('languages') && languages.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'LANGUAGES', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );
        children.push(
            new Paragraph({
                children: [new TextRun({ text: languages.map(l => `${l.name} (${l.level})`).join(' • '), size: 20, font: 'Arial' })],
            })
        );
    }

    // Hobbies
    if (enabledSections.includes('hobbies') && hobbies.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'INTERESTS', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );
        children.push(
            new Paragraph({
                children: [new TextRun({ text: hobbies.join(' • '), size: 20, font: 'Arial' })],
            })
        );
    }

    // Internships
    if (enabledSections.includes('internships') && internships.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'INTERNSHIPS', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );
        internships.forEach((intern) => {
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: intern.position, bold: true, size: 22, font: 'Arial' })],
                    spacing: { before: 100 },
                })
            );
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: `${intern.company} • ${intern.location}`, size: 20, font: 'Arial' }),
                        new TextRun({ text: ` | ${formatDate(intern.startDate)} - ${formatDate(intern.endDate)}`, size: 20, color: '666666', font: 'Arial' }),
                    ],
                })
            );
            if (intern.description) {
                children.push(
                    new Paragraph({
                        children: [new TextRun({ text: intern.description, size: 20, font: 'Arial' })],
                    })
                );
            }
        });
    }

    // References
    if (enabledSections.includes('references') && references.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'REFERENCES', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );
        references.forEach((ref) => {
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: `${ref.name} - ${ref.position} at ${ref.company}`, size: 20, font: 'Arial' })],
                })
            );
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: ref.email, size: 20, color: '2563EB', font: 'Arial' })],
                })
            );
        });
    }

    // Links
    if (enabledSections.includes('links') && links.length > 0) {
        children.push(
            new Paragraph({
                children: [new TextRun({ text: 'LINKS', bold: true, size: 22, color: template === 'ats' ? '000000' : '2563EB', font: 'Arial' })],
                spacing: { before: 200, after: 100 },
            })
        );
        links.forEach((link) => {
            children.push(
                new Paragraph({
                    children: [new TextRun({ text: `${link.label}: ${link.url}`, size: 20, font: 'Arial' })],
                })
            );
        });
    }

    const doc = new Document({
        sections: [{
            properties: {
                page: {
                    margin: { top: 720, right: 720, bottom: 720, left: 720 },
                },
            },
            children,
        }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${fullName.replace(/\s+/g, '_')}_CV.docx`);
}
