import React from 'react';
import { CVData } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface TemplateProps {
    data: CVData;
}

export function StandardTemplate({ data }: TemplateProps) {
    const { personalDetails, contactInfo, professionalSummary, workExperience, education, skills, certifications, courses, languages, links, hobbies, references, internships, enabledSections } = data;

    const fullName = `${personalDetails.firstName} ${personalDetails.lastName}`.trim();

    return (
        <div className="bg-white p-8 font-sans text-gray-800 text-sm leading-relaxed">
            {/* Header */}
            <div className="text-center border-b-2 border-blue-600 pb-4 mb-6">
                <h1 className="text-2xl font-bold text-gray-900">{fullName || 'Your Name'}</h1>
                {personalDetails.title && (
                    <p className="text-blue-600 font-medium mt-1">{personalDetails.title}</p>
                )}
                <div className="flex flex-wrap justify-center gap-4 mt-3 text-xs text-gray-600">
                    {contactInfo.email && <span>{contactInfo.email}</span>}
                    {contactInfo.phone && <span>• {contactInfo.phone}</span>}
                    {contactInfo.city && contactInfo.country && (
                        <span>• {contactInfo.city}, {contactInfo.country}</span>
                    )}
                    {contactInfo.linkedin && <span>• {contactInfo.linkedin}</span>}
                </div>
            </div>

            {/* Professional Summary */}
            {enabledSections.includes('professionalSummary') && professionalSummary && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Professional Summary
                    </h2>
                    <p className="text-gray-700">{professionalSummary}</p>
                </section>
            )}

            {/* Work Experience */}
            {enabledSections.includes('workExperience') && workExperience.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Work Experience
                    </h2>
                    {workExperience.map((exp) => (
                        <div key={exp.id} className="mb-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                                    <p className="text-gray-600">{exp.company} • {exp.location}</p>
                                </div>
                                <span className="text-xs text-gray-500">
                                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                                </span>
                            </div>
                            {exp.description && (
                                <p className="mt-1 text-gray-700 whitespace-pre-line">{exp.description}</p>
                            )}
                        </div>
                    ))}
                </section>
            )}

            {/* Education */}
            {enabledSections.includes('education') && education.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Education
                    </h2>
                    {education.map((edu) => (
                        <div key={edu.id} className="mb-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold text-gray-900">{edu.degree} in {edu.field}</h3>
                                    <p className="text-gray-600">{edu.institution} • {edu.location}</p>
                                </div>
                                <span className="text-xs text-gray-500">
                                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                                </span>
                            </div>
                            {edu.gpa && <p className="text-xs text-gray-500 mt-1">GPA: {edu.gpa}</p>}
                        </div>
                    ))}
                </section>
            )}

            {/* Skills */}
            {enabledSections.includes('skills') && skills.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Skills
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                            <span key={skill.id} className="bg-gray-100 px-2 py-1 rounded text-xs">
                                {skill.name}
                            </span>
                        ))}
                    </div>
                </section>
            )}

            {/* Certifications */}
            {enabledSections.includes('certifications') && certifications.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Certifications
                    </h2>
                    {certifications.map((cert) => (
                        <div key={cert.id} className="mb-2">
                            <span className="font-medium">{cert.name}</span>
                            <span className="text-gray-600"> • {cert.issuer} • {formatDate(cert.date)}</span>
                        </div>
                    ))}
                </section>
            )}

            {/* Courses */}
            {enabledSections.includes('courses') && courses.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Courses
                    </h2>
                    {courses.map((course) => (
                        <div key={course.id} className="mb-1">
                            <span className="font-medium">{course.name}</span>
                            <span className="text-gray-600"> • {course.provider}</span>
                        </div>
                    ))}
                </section>
            )}

            {/* Languages */}
            {enabledSections.includes('languages') && languages.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Languages
                    </h2>
                    <div className="flex flex-wrap gap-4">
                        {languages.map((lang) => (
                            <span key={lang.id}>
                                <span className="font-medium">{lang.name}</span>
                                <span className="text-gray-600 text-xs ml-1">({lang.level})</span>
                            </span>
                        ))}
                    </div>
                </section>
            )}

            {/* Links */}
            {enabledSections.includes('links') && links.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Links
                    </h2>
                    <div className="flex flex-wrap gap-4">
                        {links.map((link) => (
                            <span key={link.id} className="text-blue-600">{link.label}: {link.url}</span>
                        ))}
                    </div>
                </section>
            )}

            {/* Hobbies */}
            {enabledSections.includes('hobbies') && hobbies.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Hobbies & Interests
                    </h2>
                    <p className="text-gray-700">{hobbies.join(' • ')}</p>
                </section>
            )}

            {/* Internships */}
            {enabledSections.includes('internships') && internships.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        Internships
                    </h2>
                    {internships.map((intern) => (
                        <div key={intern.id} className="mb-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold text-gray-900">{intern.position}</h3>
                                    <p className="text-gray-600">{intern.company} • {intern.location}</p>
                                </div>
                                <span className="text-xs text-gray-500">
                                    {formatDate(intern.startDate)} - {formatDate(intern.endDate)}
                                </span>
                            </div>
                            {intern.description && (
                                <p className="mt-1 text-gray-700">{intern.description}</p>
                            )}
                        </div>
                    ))}
                </section>
            )}

            {/* References */}
            {enabledSections.includes('references') && references.length > 0 && (
                <section className="mb-5">
                    <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-b border-gray-200 pb-1 mb-2">
                        References
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        {references.map((ref) => (
                            <div key={ref.id}>
                                <p className="font-medium">{ref.name}</p>
                                <p className="text-xs text-gray-600">{ref.position} at {ref.company}</p>
                                <p className="text-xs text-gray-600">{ref.email}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
