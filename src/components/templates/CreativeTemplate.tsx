import React from 'react';
import { CVData } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface TemplateProps {
    data: CVData;
}

// Creative Template: Modern two-column layout with colorful accents
export function CreativeTemplate({ data }: TemplateProps) {
    const { personalDetails, contactInfo, professionalSummary, workExperience, education, skills, certifications, courses, languages, links, hobbies, references, internships, enabledSections } = data;

    const fullName = `${personalDetails.firstName} ${personalDetails.lastName}`.trim();

    const skillLevelWidth = (level?: string) => {
        switch (level) {
            case 'expert': return 'w-full';
            case 'advanced': return 'w-4/5';
            case 'intermediate': return 'w-3/5';
            default: return 'w-2/5';
        }
    };

    return (
        <div className="bg-white text-sm" style={{ fontFamily: 'Georgia, serif' }}>
            <div className="flex">
                {/* Sidebar */}
                <div className="w-1/3 bg-gradient-to-b from-indigo-600 to-purple-700 text-white p-6">
                    {/* Profile Photo Placeholder */}
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold">
                        {personalDetails.firstName?.[0]}{personalDetails.lastName?.[0]}
                    </div>

                    <h1 className="text-xl font-bold text-center mb-1">{fullName || 'Your Name'}</h1>
                    {personalDetails.title && (
                        <p className="text-center text-indigo-200 text-xs mb-6">{personalDetails.title}</p>
                    )}

                    {/* Contact */}
                    <div className="mb-6">
                        <h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-indigo-200">Contact</h3>
                        <div className="space-y-1 text-xs">
                            {contactInfo.email && <p>📧 {contactInfo.email}</p>}
                            {contactInfo.phone && <p>📱 {contactInfo.phone}</p>}
                            {contactInfo.city && contactInfo.country && (
                                <p>📍 {contactInfo.city}, {contactInfo.country}</p>
                            )}
                            {contactInfo.linkedin && <p>💼 {contactInfo.linkedin}</p>}
                            {contactInfo.website && <p>🌐 {contactInfo.website}</p>}
                        </div>
                    </div>

                    {/* Skills with Progress Bars */}
                    {enabledSections.includes('skills') && skills.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-xs font-bold uppercase tracking-wider mb-3 text-indigo-200">Skills</h3>
                            <div className="space-y-2">
                                {skills.slice(0, 8).map((skill) => (
                                    <div key={skill.id}>
                                        <p className="text-xs mb-1">{skill.name}</p>
                                        <div className="w-full bg-white/20 rounded-full h-1.5">
                                            <div className={`h-1.5 rounded-full bg-white ${skillLevelWidth(skill.level)}`}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Languages */}
                    {enabledSections.includes('languages') && languages.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-indigo-200">Languages</h3>
                            <div className="space-y-1 text-xs">
                                {languages.map((lang) => (
                                    <p key={lang.id}>{lang.name} - <span className="text-indigo-200">{lang.level}</span></p>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Hobbies */}
                    {enabledSections.includes('hobbies') && hobbies.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-indigo-200">Interests</h3>
                            <div className="flex flex-wrap gap-1">
                                {hobbies.map((hobby, i) => (
                                    <span key={i} className="bg-white/20 px-2 py-0.5 rounded text-xs">{hobby}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Links */}
                    {enabledSections.includes('links') && links.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-indigo-200">Links</h3>
                            <div className="space-y-1 text-xs">
                                {links.map((link) => (
                                    <p key={link.id}>🔗 {link.label}</p>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Main Content */}
                <div className="w-2/3 p-6">
                    {/* Professional Summary */}
                    {enabledSections.includes('professionalSummary') && professionalSummary && (
                        <section className="mb-5">
                            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wider border-b-2 border-indigo-200 pb-1 mb-3">
                                About Me
                            </h2>
                            <p className="text-gray-700 leading-relaxed">{professionalSummary}</p>
                        </section>
                    )}

                    {/* Work Experience */}
                    {enabledSections.includes('workExperience') && workExperience.length > 0 && (
                        <section className="mb-5">
                            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wider border-b-2 border-indigo-200 pb-1 mb-3">
                                Experience
                            </h2>
                            {workExperience.map((exp) => (
                                <div key={exp.id} className="mb-4 relative pl-4 border-l-2 border-indigo-200">
                                    <div className="absolute -left-1.5 top-1 w-3 h-3 bg-indigo-600 rounded-full"></div>
                                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                                    <p className="text-indigo-600 text-xs font-medium">{exp.company} • {exp.location}</p>
                                    <p className="text-xs text-gray-500 mb-1">
                                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                                    </p>
                                    {exp.description && (
                                        <p className="text-gray-600 text-xs whitespace-pre-line">{exp.description}</p>
                                    )}
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Education */}
                    {enabledSections.includes('education') && education.length > 0 && (
                        <section className="mb-5">
                            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wider border-b-2 border-indigo-200 pb-1 mb-3">
                                Education
                            </h2>
                            {education.map((edu) => (
                                <div key={edu.id} className="mb-3 relative pl-4 border-l-2 border-indigo-200">
                                    <div className="absolute -left-1.5 top-1 w-3 h-3 bg-purple-600 rounded-full"></div>
                                    <h3 className="font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
                                    <p className="text-indigo-600 text-xs font-medium">{edu.institution}</p>
                                    <p className="text-xs text-gray-500">
                                        {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                                        {edu.gpa && ` • GPA: ${edu.gpa}`}
                                    </p>
                                </div>
                            ))}
                        </section>
                    )}

                    {/* Certifications */}
                    {enabledSections.includes('certifications') && certifications.length > 0 && (
                        <section className="mb-5">
                            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wider border-b-2 border-indigo-200 pb-1 mb-3">
                                Certifications
                            </h2>
                            <div className="grid grid-cols-1 gap-2">
                                {certifications.map((cert) => (
                                    <div key={cert.id} className="flex items-center gap-2">
                                        <span className="text-indigo-600">🏆</span>
                                        <div>
                                            <span className="font-medium text-gray-900">{cert.name}</span>
                                            <span className="text-gray-600 text-xs"> • {cert.issuer}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Courses */}
                    {enabledSections.includes('courses') && courses.length > 0 && (
                        <section className="mb-5">
                            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wider border-b-2 border-indigo-200 pb-1 mb-3">
                                Courses
                            </h2>
                            {courses.map((course) => (
                                <p key={course.id} className="text-xs mb-1">
                                    <span className="font-medium">{course.name}</span>
                                    <span className="text-gray-600"> - {course.provider}</span>
                                </p>
                            ))}
                        </section>
                    )}

                    {/* Internships */}
                    {enabledSections.includes('internships') && internships.length > 0 && (
                        <section className="mb-5">
                            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wider border-b-2 border-indigo-200 pb-1 mb-3">
                                Internships
                            </h2>
                            {internships.map((intern) => (
                                <div key={intern.id} className="mb-3 relative pl-4 border-l-2 border-indigo-200">
                                    <div className="absolute -left-1.5 top-1 w-3 h-3 bg-indigo-400 rounded-full"></div>
                                    <h3 className="font-bold text-gray-900">{intern.position}</h3>
                                    <p className="text-indigo-600 text-xs font-medium">{intern.company}</p>
                                    <p className="text-xs text-gray-500">
                                        {formatDate(intern.startDate)} - {formatDate(intern.endDate)}
                                    </p>
                                </div>
                            ))}
                        </section>
                    )}

                    {/* References */}
                    {enabledSections.includes('references') && references.length > 0 && (
                        <section className="mb-5">
                            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-wider border-b-2 border-indigo-200 pb-1 mb-3">
                                References
                            </h2>
                            <div className="grid grid-cols-2 gap-3">
                                {references.map((ref) => (
                                    <div key={ref.id} className="bg-indigo-50 p-2 rounded">
                                        <p className="font-medium text-gray-900 text-xs">{ref.name}</p>
                                        <p className="text-xs text-gray-600">{ref.position}</p>
                                        <p className="text-xs text-indigo-600">{ref.email}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
}
