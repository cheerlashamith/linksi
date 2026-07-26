import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  AlertCircle, 
  Lock, 
  Code2, 
  Briefcase, 
  Award, 
  CheckCircle, 
  Clock, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { mockApi } from '../../data/syntheticData';
import { Student, SkillEvidence, ProjectEvidence, CertificationEvidence } from '../../types/domain';

interface EvidenceVaultProps {
  userId: string;
}

export const EvidenceVault: React.FC<EvidenceVaultProps> = ({ userId }) => {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | 'verified' | 'self-reported'>('all');

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      const data = await mockApi.getStudentProfile(userId);
      if (data) setStudent(data);
      setLoading(false);
    };
    fetchStudent();
  }, [userId]);

  if (loading) {
    return (
      <div className="flex justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[rgb(var(--color-primary))]"></div>
      </div>
    );
  }

  if (!student) {
    return (
      <Card className="p-8 text-center border-dashed">
        <AlertCircle className="w-12 h-12 text-[rgb(var(--color-text-tertiary))] mx-auto mb-4" />
        <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))]">Profile Not Found</h3>
        <p className="text-[rgb(var(--color-text-secondary))]">Could not load the evidence vault for this user.</p>
      </Card>
    );
  }

  const VerificationBadge = ({ state, source }: { state: string, source: string }) => {
    if (state === 'verified' && source === 'institution') {
      return (
        <Badge variant="success" className="flex items-center gap-1 bg-green-100 text-green-800 border-green-200">
          <ShieldCheck className="w-3 h-3" />
          Institution Verified
        </Badge>
      );
    }
    if (state === 'verified' && source === 'provider') {
      return (
        <Badge variant="primary" className="flex items-center gap-1 bg-blue-100 text-blue-800 border-blue-200">
          <ShieldCheck className="w-3 h-3" />
          Provider Verified
        </Badge>
      );
    }
    return (
      <Badge variant="warning" className="flex items-center gap-1 bg-yellow-100 text-yellow-800 border-yellow-200">
        <AlertCircle className="w-3 h-3" />
        Self-Reported
      </Badge>
    );
  };

  const filterByState = (items: any[]) => {
    if (activeFilter === 'all') return items;
    if (activeFilter === 'verified') return items.filter(i => i.verificationState === 'verified');
    return items.filter(i => i.verificationState === 'self-reported');
  };

  const filteredSkills = filterByState(student.skills);
  const filteredProjects = filterByState(student.projects);
  const filteredCerts = filterByState(student.certifications);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[rgb(var(--color-surface))] p-5 rounded-xl border border-[rgb(var(--color-border))] shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">Evidence Vault</h2>
            <p className="text-sm text-[rgb(var(--color-text-secondary))]">Cryptographically secured career portfolio</p>
          </div>
        </div>
        
        <div className="flex gap-2 p-1 bg-[rgb(var(--color-background))] rounded-lg">
          <button 
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${activeFilter === 'all' ? 'bg-[rgb(var(--color-surface))] shadow-sm text-[rgb(var(--color-text-primary))]' : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'}`}
          >
            All
          </button>
          <button 
            onClick={() => setActiveFilter('verified')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${activeFilter === 'verified' ? 'bg-[rgb(var(--color-surface))] shadow-sm text-green-600' : 'text-[rgb(var(--color-text-secondary))] hover:text-green-600'}`}
          >
            Verified Only
          </button>
          <button 
            onClick={() => setActiveFilter('self-reported')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${activeFilter === 'self-reported' ? 'bg-[rgb(var(--color-surface))] shadow-sm text-yellow-600' : 'text-[rgb(var(--color-text-secondary))] hover:text-yellow-600'}`}
          >
            Self-Reported
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* SKILLS */}
        <Card className="glossy-card p-5 h-full">
          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[rgb(var(--color-border))]">
            <Code2 className="w-5 h-5 text-[rgb(var(--color-primary))]" />
            <h3 className="font-bold text-[rgb(var(--color-text-primary))]">Technical Skills</h3>
            <span className="ml-auto bg-[rgb(var(--color-background))] text-xs font-bold px-2 py-1 rounded-md">{filteredSkills.length}</span>
          </div>
          
          <div className="space-y-4">
            {filteredSkills.length === 0 ? (
              <p className="text-sm text-[rgb(var(--color-text-tertiary))] text-center py-4">No skills match the filter.</p>
            ) : (
              filteredSkills.map((skill: SkillEvidence) => (
                <motion.div key={skill.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[rgb(var(--color-background))]/50 p-3 rounded-lg border border-[rgb(var(--color-border))]">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm text-[rgb(var(--color-text-primary))]">{skill.skillName}</span>
                    <VerificationBadge state={skill.verificationState} source={skill.source} />
                  </div>
                  <div className="flex justify-between items-center text-xs text-[rgb(var(--color-text-tertiary))]">
                    <span>{skill.proficiencyLevel || 'Proficient'}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(skill.freshnessDate).toLocaleDateString()}</span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </Card>

        {/* PROJECTS */}
        <Card className="glossy-card p-5 h-full">
          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[rgb(var(--color-border))]">
            <Briefcase className="w-5 h-5 text-[rgb(var(--color-primary))]" />
            <h3 className="font-bold text-[rgb(var(--color-text-primary))]">Projects</h3>
            <span className="ml-auto bg-[rgb(var(--color-background))] text-xs font-bold px-2 py-1 rounded-md">{filteredProjects.length}</span>
          </div>

          <div className="space-y-4">
            {filteredProjects.length === 0 ? (
              <p className="text-sm text-[rgb(var(--color-text-tertiary))] text-center py-4">No projects match the filter.</p>
            ) : (
              filteredProjects.map((project: ProjectEvidence) => (
                <motion.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[rgb(var(--color-background))]/50 p-4 rounded-lg border border-[rgb(var(--color-border))]">
                  <div className="flex flex-col gap-2 mb-2">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-sm text-[rgb(var(--color-text-primary))]">{project.title}</h4>
                      <VerificationBadge state={project.verificationState} source={project.source} />
                    </div>
                    <p className="text-xs text-[rgb(var(--color-text-secondary))] line-clamp-2">{project.description}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="text-[10px] bg-[rgb(var(--color-border-subtle))] px-1.5 py-0.5 rounded text-[rgb(var(--color-text-secondary))]">{tech}</span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-[rgb(var(--color-border-subtle))]">
                    <span className="text-xs text-[rgb(var(--color-text-tertiary))] flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {new Date(project.freshnessDate).toLocaleDateString()}
                    </span>
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-xs text-[rgb(var(--color-primary))] flex items-center gap-1 hover:underline">
                        View <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </Card>

        {/* CERTIFICATIONS */}
        <Card className="glossy-card p-5 h-full">
          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[rgb(var(--color-border))]">
            <Award className="w-5 h-5 text-[rgb(var(--color-primary))]" />
            <h3 className="font-bold text-[rgb(var(--color-text-primary))]">Certifications</h3>
            <span className="ml-auto bg-[rgb(var(--color-background))] text-xs font-bold px-2 py-1 rounded-md">{filteredCerts.length}</span>
          </div>

          <div className="space-y-4">
            {filteredCerts.length === 0 ? (
              <p className="text-sm text-[rgb(var(--color-text-tertiary))] text-center py-4">No certifications match the filter.</p>
            ) : (
              filteredCerts.map((cert: CertificationEvidence) => (
                <motion.div key={cert.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-[rgb(var(--color-background))]/50 p-4 rounded-lg border border-[rgb(var(--color-border))] relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#C8102E] to-[#9B0020]"></div>
                  
                  <div className="flex justify-between items-start mb-2 pl-2">
                    <div>
                      <h4 className="font-bold text-sm text-[rgb(var(--color-text-primary))] leading-tight mb-1">{cert.name}</h4>
                      <p className="text-xs text-[rgb(var(--color-primary))] font-medium">{cert.issuer}</p>
                    </div>
                  </div>
                  
                  <div className="pl-2 mb-3">
                    <VerificationBadge state={cert.verificationState} source={cert.source} />
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-[rgb(var(--color-border-subtle))] pl-2">
                    <span className="text-[10px] text-[rgb(var(--color-text-tertiary))]">
                      Issued: {new Date(cert.issueDate).toLocaleDateString()}
                    </span>
                    {cert.expiryDate && (
                      <span className="text-[10px] text-[rgb(var(--color-text-tertiary))]">
                        Expires: {new Date(cert.expiryDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
