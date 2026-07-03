import React from 'react';
import { Mail, Phone, Linkedin, Globe, MapPin } from 'lucide-react';

interface ResumeData {
  personal: {
    name: string;
    email: string;
    phone: string;
    linkedin: string;
    portfolio: string;
  };
  education: Array<{
    id: string;
    institution: string;
    degree: string;
    field: string;
    year: string;
    gpa: string;
  }>;
  experience: Array<{
    id: string;
    company: string;
    position: string;
    duration: string;
    description: string;
  }>;
  skills: {
    technical: string[];
    soft: string[];
  };
  projects: Array<{
    id: string;
    name: string;
    description: string;
    technologies: string;
    link: string;
  }>;
  achievements: string[];
}

interface ResumePreviewProps {
  data: ResumeData;
}

export function ResumePreview({ data }: ResumePreviewProps) {
  return (
    <div 
      id="resume-preview"
      className="bg-white text-gray-900 w-[8.5in] min-h-[11in] mx-auto shadow-2xl"
      style={{ 
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: '10pt',
        lineHeight: '1.4'
      }}
    >
      {/* Header Section with Crimson Accent */}
      <div className="relative">
        {/* Crimson sidebar accent */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-b from-[#C8102E] to-[#9B0020]" />
        
        <div className="relative pl-20 pr-12 py-10">
          {/* Name */}
          <h1 
            className="text-4xl font-bold mb-2 text-gray-900"
            style={{ letterSpacing: '0.5px' }}
          >
            {data.personal.name || 'Your Name'}
          </h1>
          
          {/* Contact Info */}
          <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-600">
            {data.personal.email && (
              <div className="flex items-center gap-1.5">
                <Mail className="w-3 h-3" />
                <span>{data.personal.email}</span>
              </div>
            )}
            {data.personal.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="w-3 h-3" />
                <span>{data.personal.phone}</span>
              </div>
            )}
            {data.personal.linkedin && (
              <div className="flex items-center gap-1.5">
                <Linkedin className="w-3 h-3" />
                <span>{data.personal.linkedin}</span>
              </div>
            )}
            {data.personal.portfolio && (
              <div className="flex items-center gap-1.5">
                <Globe className="w-3 h-3" />
                <span>{data.personal.portfolio}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-12 gap-6 px-12 pb-12">
        {/* Left Column - Main Content */}
        <div className="col-span-8 space-y-6">
          {/* Education */}
          {data.education.some(edu => edu.institution) && (
            <div>
              <h2 className="text-lg font-bold text-[#C8102E] mb-3 pb-1 border-b-2 border-[#C8102E]">
                EDUCATION
              </h2>
              <div className="space-y-3">
                {data.education.filter(edu => edu.institution).map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-sm">{edu.institution}</h3>
                      <span className="text-xs text-gray-600">{edu.year}</span>
                    </div>
                    <div className="text-sm text-gray-700">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                      {edu.gpa && ` • GPA: ${edu.gpa}`}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {data.experience.some(exp => exp.company) && (
            <div>
              <h2 className="text-lg font-bold text-[#C8102E] mb-3 pb-1 border-b-2 border-[#C8102E]">
                EXPERIENCE
              </h2>
              <div className="space-y-4">
                {data.experience.filter(exp => exp.company).map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-sm">{exp.position}</h3>
                      <span className="text-xs text-gray-600">{exp.duration}</span>
                    </div>
                    <div className="text-sm text-gray-700 mb-1.5">{exp.company}</div>
                    {exp.description && (
                      <div className="text-xs text-gray-700 whitespace-pre-line">
                        {exp.description}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {data.projects.some(proj => proj.name) && (
            <div>
              <h2 className="text-lg font-bold text-[#C8102E] mb-3 pb-1 border-b-2 border-[#C8102E]">
                PROJECTS
              </h2>
              <div className="space-y-3">
                {data.projects.filter(proj => proj.name).map((proj) => (
                  <div key={proj.id}>
                    <h3 className="font-bold text-sm mb-1">{proj.name}</h3>
                    {proj.description && (
                      <p className="text-xs text-gray-700 mb-1">{proj.description}</p>
                    )}
                    {proj.technologies && (
                      <p className="text-xs text-gray-600">
                        <span className="font-semibold">Technologies:</span> {proj.technologies}
                      </p>
                    )}
                    {proj.link && (
                      <p className="text-xs text-[#C8102E]">{proj.link}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Sidebar */}
        <div className="col-span-4 space-y-6">
          {/* Skills */}
          {(data.skills.technical.some(s => s) || data.skills.soft.some(s => s)) && (
            <div>
              <h2 className="text-lg font-bold text-[#C8102E] mb-3 pb-1 border-b-2 border-[#C8102E]">
                SKILLS
              </h2>
              <div className="space-y-3">
                {data.skills.technical.some(s => s) && (
                  <div>
                    <h3 className="font-bold text-xs text-gray-800 mb-1.5">Technical</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {data.skills.technical.filter(s => s).map((skill, index) => (
                        <span 
                          key={index}
                          className="px-2 py-0.5 bg-[#FDF2F4] text-[#C8102E] rounded text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {data.skills.soft.some(s => s) && (
                  <div>
                    <h3 className="font-bold text-xs text-gray-800 mb-1.5">Soft Skills</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {data.skills.soft.filter(s => s).map((skill, index) => (
                        <span 
                          key={index}
                          className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Achievements */}
          {data.achievements.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-[#C8102E] mb-3 pb-1 border-b-2 border-[#C8102E]">
                ACHIEVEMENTS
              </h2>
              <ul className="space-y-1.5 text-xs text-gray-700">
                {data.achievements.map((achievement, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="text-[#C8102E]">•</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}