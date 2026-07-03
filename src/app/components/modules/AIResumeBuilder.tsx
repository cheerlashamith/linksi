import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Sparkles, User, Briefcase, GraduationCap, Award, Code, Plus, Trash2, Eye, Save, Wand2, X, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';
import { ResumePreview } from './ResumePreview';
import { useAuth } from '../../contexts/AuthContext';

interface ResumeSection {
  id: string;
  type: 'personal' | 'education' | 'experience' | 'skills' | 'projects' | 'achievements';
  data: any;
}

export const AIResumeBuilder: React.FC = () => {
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [resumeData, setResumeData] = useState({
    personal: {
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      linkedin: '',
      portfolio: ''
    },
    education: [
      {
        id: '1',
        institution: '',
        degree: '',
        field: '',
        year: '',
        gpa: ''
      }
    ],
    experience: [
      {
        id: '1',
        company: '',
        position: '',
        duration: '',
        description: ''
      }
    ],
    skills: {
      technical: user?.role === 'student' ? (user?.skills || []) : [],
      soft: []
    },
    projects: [
      {
        id: '1',
        name: '',
        description: '',
        technologies: '',
        link: ''
      }
    ],
    achievements: []
  });

  const steps = [
    { id: 0, label: 'Personal Info', icon: User },
    { id: 1, label: 'Education', icon: GraduationCap },
    { id: 2, label: 'Experience', icon: Briefcase },
    { id: 3, label: 'Skills', icon: Code },
    { id: 4, label: 'Projects', icon: FileText },
    { id: 5, label: 'Achievements', icon: Award }
  ];

  const handleAIEnhancement = async (field: string, value: string) => {
    setIsGenerating(true);
    // Simulate AI enhancement
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const enhancements = {
      description: `• Led development of ${value} using modern frameworks and best practices\n• Collaborated with cross-functional teams to deliver high-quality solutions\n• Implemented automated testing resulting in 40% reduction in bugs\n• Optimized performance achieving 60% faster load times`,
      achievements: [
        `Achieved ${value} through innovative problem-solving`,
        `Recognized for excellence in ${value}`,
        `Led team initiative in ${value} domain`
      ]
    };
    
    setIsGenerating(false);
    return enhancements;
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, { id: Date.now().toString(), institution: '', degree: '', field: '', year: '', gpa: '' }]
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, { id: Date.now().toString(), company: '', position: '', duration: '', description: '' }]
    }));
  };

  const addProject = () => {
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, { id: Date.now().toString(), name: '', description: '', technologies: '', link: '' }]
    }));
  };

  const removeItem = (section: string, id: string) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section as keyof typeof prev].filter((item: any) => item.id !== id)
    }));
  };

  const generateResume = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsGenerating(false);
    setShowResumeModal(true);
  };

  const downloadResume = () => {
    // Print the resume preview as PDF
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const resumeElement = document.getElementById('resume-preview');
    if (!resumeElement) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${resumeData.personal.name} - Resume</title>
          <style>
            @media print {
              @page { margin: 0; }
              body { margin: 0; }
            }
            body {
              margin: 0;
              padding: 0;
              font-family: system-ui, -apple-system, sans-serif;
            }
          </style>
        </head>
        <body>
          ${resumeElement.outerHTML}
          <script>
            window.onload = function() {
              window.print();
              setTimeout(() => window.close(), 100);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[rgb(var(--color-primary)/0.1)]">
              <Sparkles className="w-6 h-6 text-[rgb(var(--color-primary))]" />
            </div>
            <h1>AI Resume Builder</h1>
          </div>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Create professional resumes with AI-powered suggestions and formatting
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">
            <Eye className="w-4 h-4" />
            Preview
          </Button>
          <Button variant="primary" onClick={downloadResume}>
            <Download className="w-4 h-4" />
            Download
          </Button>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.id} className="flex items-center flex-1">
                <button
                  onClick={() => setActiveStep(step.id)}
                  className="flex flex-col items-center gap-2 flex-1"
                >
                  <div className={`
                    w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200
                    ${activeStep === step.id 
                      ? 'bg-[rgb(var(--color-primary))] text-white' 
                      : activeStep > step.id
                      ? 'bg-[rgb(var(--color-primary)/0.2)] text-[rgb(var(--color-primary))]'
                      : 'bg-[rgb(var(--color-border))] text-[rgb(var(--color-text-tertiary))]'
                    }
                  `}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-sm font-medium ${activeStep === step.id ? 'text-[rgb(var(--color-text-primary))]' : 'text-[rgb(var(--color-text-tertiary))]'}`}>
                    {step.label}
                  </span>
                </button>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-2 ${activeStep > step.id ? 'bg-[rgb(var(--color-primary))]' : 'bg-[rgb(var(--color-border))]'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-8">
            {/* Personal Info */}
            {activeStep === 0 && (
              <div className="space-y-4">
                <h2 className="mb-4">Personal Information</h2>
                <Input
                  label="Full Name"
                  value={resumeData.personal.name}
                  onChange={(e) => setResumeData(prev => ({ ...prev, personal: { ...prev.personal, name: e.target.value }}))}
                  placeholder="John Doe"
                />
                <Input
                  label="Email"
                  type="email"
                  value={resumeData.personal.email}
                  onChange={(e) => setResumeData(prev => ({ ...prev, personal: { ...prev.personal, email: e.target.value }}))}
                  placeholder="john@example.com"
                />
                <Input
                  label="Phone"
                  value={resumeData.personal.phone}
                  onChange={(e) => setResumeData(prev => ({ ...prev, personal: { ...prev.personal, phone: e.target.value }}))}
                  placeholder="+1 (555) 123-4567"
                />
                <Input
                  label="LinkedIn"
                  value={resumeData.personal.linkedin}
                  onChange={(e) => setResumeData(prev => ({ ...prev, personal: { ...prev.personal, linkedin: e.target.value }}))}
                  placeholder="linkedin.com/in/johndoe"
                />
                <Input
                  label="Portfolio/Website"
                  value={resumeData.personal.portfolio}
                  onChange={(e) => setResumeData(prev => ({ ...prev, personal: { ...prev.personal, portfolio: e.target.value }}))}
                  placeholder="johndoe.com"
                />
              </div>
            )}

            {/* Education */}
            {activeStep === 1 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2>Education</h2>
                  <Button variant="secondary" onClick={addEducation}>
                    <Plus className="w-4 h-4" />
                    Add Education
                  </Button>
                </div>
                {resumeData.education.map((edu, index) => (
                  <div key={edu.id} className="p-4 rounded-xl border border-[rgb(var(--color-border))] space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-medium text-[rgb(var(--color-text-secondary))]">Education {index + 1}</h3>
                      {resumeData.education.length > 1 && (
                        <button onClick={() => removeItem('education', edu.id)}>
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      )}
                    </div>
                    <Input
                      label="Institution"
                      value={edu.institution}
                      onChange={(e) => {
                        const newEdu = [...resumeData.education];
                        newEdu[index].institution = e.target.value;
                        setResumeData(prev => ({ ...prev, education: newEdu }));
                      }}
                      placeholder="University Name"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Degree"
                        value={edu.degree}
                        onChange={(e) => {
                          const newEdu = [...resumeData.education];
                          newEdu[index].degree = e.target.value;
                          setResumeData(prev => ({ ...prev, education: newEdu }));
                        }}
                        placeholder="Bachelor's"
                      />
                      <Input
                        label="Field"
                        value={edu.field}
                        onChange={(e) => {
                          const newEdu = [...resumeData.education];
                          newEdu[index].field = e.target.value;
                          setResumeData(prev => ({ ...prev, education: newEdu }));
                        }}
                        placeholder="Computer Science"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Year"
                        value={edu.year}
                        onChange={(e) => {
                          const newEdu = [...resumeData.education];
                          newEdu[index].year = e.target.value;
                          setResumeData(prev => ({ ...prev, education: newEdu }));
                        }}
                        placeholder="2020-2024"
                      />
                      <Input
                        label="GPA"
                        value={edu.gpa}
                        onChange={(e) => {
                          const newEdu = [...resumeData.education];
                          newEdu[index].gpa = e.target.value;
                          setResumeData(prev => ({ ...prev, education: newEdu }));
                        }}
                        placeholder="3.8/4.0"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Experience */}
            {activeStep === 2 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2>Work Experience</h2>
                  <Button variant="secondary" onClick={addExperience}>
                    <Plus className="w-4 h-4" />
                    Add Experience
                  </Button>
                </div>
                {resumeData.experience.map((exp, index) => (
                  <div key={exp.id} className="p-4 rounded-xl border border-[rgb(var(--color-border))] space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-medium text-[rgb(var(--color-text-secondary))]">Experience {index + 1}</h3>
                      {resumeData.experience.length > 1 && (
                        <button onClick={() => removeItem('experience', exp.id)}>
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Company"
                        value={exp.company}
                        onChange={(e) => {
                          const newExp = [...resumeData.experience];
                          newExp[index].company = e.target.value;
                          setResumeData(prev => ({ ...prev, experience: newExp }));
                        }}
                        placeholder="Company Name"
                      />
                      <Input
                        label="Position"
                        value={exp.position}
                        onChange={(e) => {
                          const newExp = [...resumeData.experience];
                          newExp[index].position = e.target.value;
                          setResumeData(prev => ({ ...prev, experience: newExp }));
                        }}
                        placeholder="Software Engineer"
                      />
                    </div>
                    <Input
                      label="Duration"
                      value={exp.duration}
                      onChange={(e) => {
                        const newExp = [...resumeData.experience];
                        newExp[index].duration = e.target.value;
                        setResumeData(prev => ({ ...prev, experience: newExp }));
                      }}
                      placeholder="Jan 2022 - Present"
                    />
                    <div>
                      <label className="block text-sm font-medium mb-2">Description</label>
                      <textarea
                        value={exp.description}
                        onChange={(e) => {
                          const newExp = [...resumeData.experience];
                          newExp[index].description = e.target.value;
                          setResumeData(prev => ({ ...prev, experience: newExp }));
                        }}
                        placeholder="Describe your responsibilities and achievements..."
                        className="w-full px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] min-h-[100px]"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2"
                        onClick={async () => {
                          const enhanced = await handleAIEnhancement('description', exp.position);
                          const newExp = [...resumeData.experience];
                          newExp[index].description = enhanced.description;
                          setResumeData(prev => ({ ...prev, experience: newExp }));
                        }}
                        disabled={isGenerating}
                      >
                        <Wand2 className="w-4 h-4" />
                        {isGenerating ? 'Enhancing...' : 'AI Enhance'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {activeStep === 3 && (
              <div className="space-y-6">
                <h2>Skills</h2>
                <div>
                  <label className="block text-sm font-medium mb-2">Technical Skills (comma separated)</label>
                  <Input
                    value={resumeData.skills.technical.join(', ')}
                    onChange={(e) => setResumeData(prev => ({
                      ...prev,
                      skills: { ...prev.skills, technical: e.target.value.split(',').map(s => s.trim()) }
                    }))}
                    placeholder="React, Node.js, Python, AWS"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Soft Skills (comma separated)</label>
                  <Input
                    value={resumeData.skills.soft.join(', ')}
                    onChange={(e) => setResumeData(prev => ({
                      ...prev,
                      skills: { ...prev.skills, soft: e.target.value.split(',').map(s => s.trim()) }
                    }))}
                    placeholder="Leadership, Communication, Team Player"
                  />
                </div>
              </div>
            )}

            {/* Projects */}
            {activeStep === 4 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2>Projects</h2>
                  <Button variant="secondary" onClick={addProject}>
                    <Plus className="w-4 h-4" />
                    Add Project
                  </Button>
                </div>
                {resumeData.projects.map((proj, index) => (
                  <div key={proj.id} className="p-4 rounded-xl border border-[rgb(var(--color-border))] space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-medium text-[rgb(var(--color-text-secondary))]">Project {index + 1}</h3>
                      {resumeData.projects.length > 1 && (
                        <button onClick={() => removeItem('projects', proj.id)}>
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      )}
                    </div>
                    <Input
                      label="Project Name"
                      value={proj.name}
                      onChange={(e) => {
                        const newProj = [...resumeData.projects];
                        newProj[index].name = e.target.value;
                        setResumeData(prev => ({ ...prev, projects: newProj }));
                      }}
                      placeholder="E-commerce Platform"
                    />
                    <div>
                      <label className="block text-sm font-medium mb-2">Description</label>
                      <textarea
                        value={proj.description}
                        onChange={(e) => {
                          const newProj = [...resumeData.projects];
                          newProj[index].description = e.target.value;
                          setResumeData(prev => ({ ...prev, projects: newProj }));
                        }}
                        placeholder="Describe your project..."
                        className="w-full px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] min-h-[80px]"
                      />
                    </div>
                    <Input
                      label="Technologies"
                      value={proj.technologies}
                      onChange={(e) => {
                        const newProj = [...resumeData.projects];
                        newProj[index].technologies = e.target.value;
                        setResumeData(prev => ({ ...prev, projects: newProj }));
                      }}
                      placeholder="React, Node.js, MongoDB"
                    />
                    <Input
                      label="Link"
                      value={proj.link}
                      onChange={(e) => {
                        const newProj = [...resumeData.projects];
                        newProj[index].link = e.target.value;
                        setResumeData(prev => ({ ...prev, projects: newProj }));
                      }}
                      placeholder="github.com/username/project"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-[rgb(var(--color-border))]">
              <Button
                variant="secondary"
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
              >
                Previous
              </Button>
              {activeStep < steps.length - 1 ? (
                <Button
                  variant="primary"
                  onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                >
                  Next
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={generateResume}
                  disabled={isGenerating}
                >
                  <Sparkles className="w-4 h-4" />
                  {isGenerating ? 'Generating...' : 'Generate Resume'}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* AI Tips Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-[rgb(var(--color-primary)/0.1)] to-[rgb(var(--color-secondary)/0.1)] rounded-2xl border border-[rgb(var(--color-border))] p-6 sticky top-6">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-[rgb(var(--color-primary))]" />
              <h3>AI Tips</h3>
            </div>
            <ul className="space-y-3 text-sm text-[rgb(var(--color-text-secondary))]">
              <li>• Use action verbs to start bullet points</li>
              <li>• Quantify achievements with numbers</li>
              <li>• Keep descriptions concise and impactful</li>
              <li>• Tailor resume for each job application</li>
              <li>• Highlight relevant skills and experiences</li>
              <li>• Use AI Enhancement for better phrasing</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Resume Preview Modal */}
      <Modal
        isOpen={showResumeModal}
        onClose={() => setShowResumeModal(false)}
        size="full"
        showBackButton={true}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[rgb(var(--color-border))]">
            <div>
              <h2 className="text-xl font-semibold text-[rgb(var(--color-text-primary))]">Resume Preview</h2>
              <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                Review your resume before downloading
              </p>
            </div>
            <Button variant="primary" onClick={downloadResume}>
              <Download className="w-4 h-4" />
              Download as PDF
            </Button>
          </div>
          
          <div className="max-h-[75vh] overflow-y-auto rounded-xl border border-[rgb(var(--color-border))] p-4 bg-gray-100">
            <ResumePreview data={resumeData} />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[rgb(var(--color-border))]">
            <Button 
              variant="secondary" 
              onClick={() => setShowResumeModal(false)}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Editor
            </Button>
            <Button variant="primary" onClick={downloadResume}>
              <Download className="w-4 h-4" />
              Download as PDF
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};