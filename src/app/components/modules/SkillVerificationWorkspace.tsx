import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { TrustBadge } from '../ui/TrustBadge';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { EvidenceUploadMock } from '../ui/EvidenceUploadMock';
import { Student, SkillEvidence } from '../../types/domain';
import { AlertCircle, ShieldAlert } from 'lucide-react';

interface SkillVerificationWorkspaceProps {
  student: Student;
  onSkillVerified?: (skillId: string, proofUrl: string) => void;
}

export function SkillVerificationWorkspace({ student, onSkillVerified }: SkillVerificationWorkspaceProps) {
  const [activeUploadId, setActiveUploadId] = useState<string | null>(null);

  const handleUploadComplete = (skillId: string, proofUrl: string) => {
    setActiveUploadId(null);
    if (onSkillVerified) {
      onSkillVerified(skillId, proofUrl);
    }
  };

  const selfReportedSkills = student.skills.filter(s => s.verificationState === 'self-reported');
  const verifiedSkills = student.skills.filter(s => s.verificationState === 'verified');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Skill & Evidence Workspace</h2>
          <p className="text-slate-500">Manage your claims and verifiable proofs to improve your Match Score.</p>
        </div>
        {selfReportedSkills.length > 0 && (
          <div className="bg-orange-50 text-orange-800 px-4 py-2 rounded-md border border-orange-200 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" />
            <span className="font-medium">{selfReportedSkills.length} unverified claims</span>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              Action Required
              <Badge variant="destructive" className="ml-auto">{selfReportedSkills.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selfReportedSkills.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                All skills are currently verified!
              </div>
            ) : (
              selfReportedSkills.map(skill => (
                <div key={skill.id} className="border rounded-md p-4 bg-slate-50 relative">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-slate-800">{skill.skillName}</h4>
                      {skill.proficiencyLevel && (
                        <span className="text-xs text-slate-500">{skill.proficiencyLevel}</span>
                      )}
                    </div>
                    <TrustBadge status={skill.verificationState} />
                  </div>
                  
                  {activeUploadId === skill.id ? (
                    <div className="mt-4 animate-in slide-in-from-top-2">
                      <EvidenceUploadMock 
                        claimName={skill.skillName} 
                        onUploadComplete={(url) => handleUploadComplete(skill.id, url)} 
                      />
                      <Button variant="ghost" className="w-full mt-2" onClick={() => setActiveUploadId(null)}>
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      variant="outline" 
                      className="w-full mt-3 bg-white text-blue-600 border-blue-200 hover:bg-blue-50"
                      onClick={() => setActiveUploadId(skill.id)}
                    >
                      Verify this claim
                    </Button>
                  )}
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-green-700">Verified Evidence</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {verifiedSkills.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                No verified skills yet.
              </div>
            ) : (
              verifiedSkills.map(skill => (
                <div key={skill.id} className="border border-green-100 rounded-md p-4 bg-white shadow-sm flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-slate-800">{skill.skillName}</h4>
                      {skill.proficiencyLevel && (
                        <span className="text-xs text-slate-500">{skill.proficiencyLevel}</span>
                      )}
                    </div>
                    <TrustBadge status={skill.verificationState} />
                  </div>
                  <div className="mt-2">
                    <EvidenceBadge evidence={skill} />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
