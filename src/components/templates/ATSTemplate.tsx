import React from 'react';
import { CVData } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface TemplateProps {
    data: CVData;
}

// ATS-Friendly Template: Clean, simple, no graphics, easily parseable by ATS systems
export function ATSTemplate({ data }: TemplateProps) {
    const { personalDetails, contactInfo, professionalSummary, workExperience, education, skills, certifications, courses, languages, links, hobbies, references, internships, enabledSections } = data;

    const fullName = `${personalDetails.firstName} ${personalDetails.lastName}`.trim();

    return (
        <div className="bg-white p-8 font-sans text-gray-900 text-sm leading-relaxed" style={{ fontFamily: 'Arial, sans-serif' }}>
            {/* Header - Simple, no styling */}
            <div className="mb-4">
                <h1 className="text-xl font-bold">{fullName || 'Your Name'}</h1>
                {personalDetails.title && (
                    <p className="text-gray-700">{personalDetails.title}</p>
                )}
                <div className="text-xs text-gray-600 mt-1">
                    {[contactInfo.email, contactInfo.phone, contactInfo.city && contactInfo.country ? `${contactInfo.city}, ${contactInfo.country}` : '', contactInfo.linkedin].filter(Boolean).join(' | ')}
                </div>
            </div>

            {/* Professional Summary */}
            {enabledSections.includes('professionalSummary') && professionalSummary && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-1">PROFESSIONAL SUMMARY</h2>
                    <p>{professionalSummary}</p>
                </section>
            )}

            {/* Work Experience */}
            {enabledSections.includes('workExperience') && workExperience.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-2">WORK EXPERIENCE</h2>
                    {workExperience.map((exp) => (
                        <div key={exp.id} className="mb-3">
                            <p className="font-bold">{exp.position}</p>
                            <p>{exp.company}, {exp.location}</p>
                            <p className="text-xs text-gray-600">
                                {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                            </p>
                            {exp.description && (
                                <ul className="list-disc list-inside mt-1 text-gray-800">
                                    {exp.description.split('\n').filter(line => line.trim()).map((line, i) => (
                                        <li key={i}>{line.replace(/^[-•]\s*/, '')}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </section>
            )}

            {/* Education */}
            {enabledSections.includes('education') && education.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-2">EDUCATION</h2>
                    {education.map((edu) => (
                        <div key={edu.id} className="mb-2">
                            <p className="font-bold">{edu.degree} in {edu.field}</p>
                            <p>{edu.institution}, {edu.location}</p>
                            <p className="text-xs text-gray-600">
                                {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                                {edu.gpa && ` | GPA: ${edu.gpa}`}
                            </p>
                        </div>
                    ))}
                </section>
            )}

            {/* Skills */}
            {enabledSections.includes('skills') && skills.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-1">SKILLS</h2>
                    <p>{skills.map(s => s.name).join(', ')}</p>
                </section>
            )}

            {/* Certifications */}
            {enabledSections.includes('certifications') && certifications.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-1">CERTIFICATIONS</h2>
                    {certifications.map((cert) => (
                        <p key={cert.id}>{cert.name} - {cert.issuer} ({formatDate(cert.date)})</p>
                    ))}
                </section>
            )}

            {/* Courses */}
            {enabledSections.includes('courses') && courses.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-1">COURSES</h2>
                    {courses.map((course) => (
                        <p key={course.id}>{course.name} - {course.provider}</p>
                    ))}
                </section>
            )}

            {/* Languages */}
            {enabledSections.includes('languages') && languages.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-1">LANGUAGES</h2>
                    <p>{languages.map(l => `${l.name} (${l.level})`).join(', ')}</p>
                </section>
            )}

            {/* Links */}
            {enabledSections.includes('links') && links.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-1">LINKS</h2>
                    {links.map((link) => (
                        <p key={link.id}>{link.label}: {link.url}</p>
                    ))}
                </section>
            )}

            {/* Hobbies */}
            {enabledSections.includes('hobbies') && hobbies.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-1">INTERESTS</h2>
                    <p>{hobbies.join(', ')}</p>
                </section>
            )}

            {/* Internships */}
            {enabledSections.includes('internships') && internships.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-2">INTERNSHIPS</h2>
                    {internships.map((intern) => (
                        <div key={intern.id} className="mb-2">
                            <p className="font-bold">{intern.position}</p>
                            <p>{intern.company}, {intern.location}</p>
                            <p className="text-xs text-gray-600">
                                {formatDate(intern.startDate)} - {formatDate(intern.endDate)}
                            </p>
                            {intern.description && <p className="mt-1">{intern.description}</p>}
                        </div>
                    ))}
                </section>
            )}

            {/* References */}
            {enabledSections.includes('references') && references.length > 0 && (
                <section className="mb-4">
                    <h2 className="text-sm font-bold uppercase mb-1">REFERENCES</h2>
                    {references.map((ref) => (
                        <p key={ref.id}>{ref.name}, {ref.position} at {ref.company} - {ref.email}</p>
                    ))}
                </section>
            )}
        </div>
    );
}
