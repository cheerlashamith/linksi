import React, { useState } from 'react';
import { ApplicationTimeline } from '../ui/ApplicationTimeline';
import { DocumentSharingPreview } from '../ui/DocumentSharingPreview';
import { ConsentDialog } from '../ui/ConsentDialog';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Student, Application, ResumeVersion, ConsentState } from '../../types/domain';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

interface StudentApplicationWorkspaceProps {
  student: Student;
  application: Application;
  targetCompanyName: string;
  resumes: ResumeVersion[];
  onSubmit: (applicationId: string, consentEventId: string) => void;
  onWithdraw: (applicationId: string) => void;
}

export function StudentApplicationWorkspace({ 
  student, 
  application, 
  targetCompanyName,
  resumes,
  onSubmit,
  onWithdraw
}: StudentApplicationWorkspaceProps) {
  const [selectedResumeId, setSelectedResumeId] = useState<string>(resumes[0]?.id || '');
  const [isConsentOpen, setIsConsentOpen] = useState(false);

  const selectedResume = resumes.find(r => r.id === selectedResumeId);
  const isSubmitReady = selectedResumeId !== '';
  const isTerminalStage = ['Submitted', 'Under review', 'Shortlisted', 'Interview', 'Offer', 'Accepted', 'Declined', 'Rejected', 'Withdrawn', 'Closed'].includes(application.stage);

  const handleConsentAccept = (consent: ConsentState) => {
    setIsConsentOpen(false);
    // In a real system, the consent state would be sent to the backend and recorded as an AuditEvent.
    // For this mock, we generate a fake consentEventId.
    const fakeConsentEventId = `evt-consent-${Math.random().toString(36).substring(2, 9)}`;
    onSubmit(application.id, fakeConsentEventId);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Left Column: Flow & Forms */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Application Workspace</h2>
            <p className="text-slate-500">Prepare and track your application to {targetCompanyName}</p>
          </div>
          {isTerminalStage && (
            <div className="bg-slate-100 text-slate-600 px-3 py-1 rounded border font-medium text-sm">
              Status: {application.stage}
            </div>
          )}
        </div>

        {!isTerminalStage && (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">1. Select Resume</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {resumes.map(resume => (
                    <div 
                      key={resume.id}
                      className={`p-3 border rounded-md cursor-pointer flex justify-between items-center transition-colors ${
                        selectedResumeId === resume.id ? 'border-blue-500 bg-blue-50/50' : 'hover:bg-slate-50'
                      }`}
                      onClick={() => setSelectedResumeId(resume.id)}
                    >
                      <div>
                        <div className="font-semibold text-slate-800 flex items-center gap-2">
                          {resume.versionName}
                          {resume.targetJobId === application.jobId && (
                            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">
                              Tailored Match
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          Last updated {new Date(resume.updatedAt).toLocaleDateString()}
                        </div>
                      </div>
                      {selectedResumeId === resume.id && <CheckCircle2 className="text-blue-500" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-slate-500" />
                  2. Review Data Sharing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <DocumentSharingPreview 
                  student={student} 
                  resumeName={selectedResume?.versionName || 'None selected'} 
                  targetCompanyName={targetCompanyName} 
                />
              </CardContent>
            </Card>

            <div className="flex justify-between items-center bg-slate-50 p-4 border rounded-md">
              <span className="text-sm text-slate-500">Ready to apply?</span>
              <Button 
                onClick={() => setIsConsentOpen(true)} 
                disabled={!isSubmitReady}
                className="bg-blue-600 hover:bg-blue-700 text-white min-w-[200px]"
              >
                Submit Application
              </Button>
            </div>
          </>
        )}

        {isTerminalStage && (
          <Card className="bg-slate-50 border-slate-200">
            <CardContent className="p-8 text-center flex flex-col items-center justify-center">
              <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
              <h3 className="text-xl font-bold text-slate-800">Application {application.stage}</h3>
              <p className="text-slate-600 mt-2 max-w-md">
                Your application and verified evidence have been securely shared with {targetCompanyName}. 
                You will receive updates in your inbox when the status changes.
              </p>
              
              {!['Rejected', 'Withdrawn', 'Closed', 'Declined'].includes(application.stage) && (
                <Button 
                  variant="outline" 
                  className="mt-6 text-red-600 border-red-200 hover:bg-red-50"
                  onClick={() => onWithdraw(application.id)}
                >
                  Withdraw Application
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Right Column: Timeline */}
      <div>
        <Card className="sticky top-6">
          <CardContent className="pt-6">
            <ApplicationTimeline currentStage={application.stage} />
          </CardContent>
        </Card>
      </div>

      <ConsentDialog 
        isOpen={isConsentOpen}
        onClose={() => setIsConsentOpen(false)}
        title="Consent to Share Application Data"
        description={`By proceeding, you authorize LinkSi to share your verified profile data, cryptographic proofs, and the selected resume with ${targetCompanyName}.`}
        scopes={[`share_profile_company:${application.jobId}`, 'audit_log_write']}
        onAccept={handleConsentAccept}
      />
    </div>
  );
}
