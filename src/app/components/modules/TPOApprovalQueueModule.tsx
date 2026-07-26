import React, { useState } from 'react';
import { ApprovalCard } from '../ui/ApprovalCard';
import { Application, Student, JobPosting } from '../../types/domain';
import { CheckSquare } from 'lucide-react';

interface TPOApprovalQueueModuleProps {
  pendingApplications: Application[];
  students: Student[];
  jobs: JobPosting[];
  onProcessApproval: (appId: string, decision: 'approved' | 'rejected') => Promise<void>;
}

export function TPOApprovalQueueModule({
  pendingApplications,
  students,
  jobs,
  onProcessApproval
}: TPOApprovalQueueModuleProps) {
  const [processingId, setProcessingId] = useState<string | null>(null);

  const handleApprove = async (appId: string) => {
    setProcessingId(appId);
    try {
      await onProcessApproval(appId, 'approved');
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (appId: string) => {
    setProcessingId(appId);
    try {
      await onProcessApproval(appId, 'rejected');
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">TPO Approval Queue</h2>
        <p className="text-slate-500">Review student applications before they are forwarded to companies.</p>
      </div>

      <div className="bg-slate-50 p-4 border border-slate-200 rounded-lg flex items-center gap-3">
        <div className="bg-blue-100 p-2 rounded-md">
          <CheckSquare className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h4 className="font-semibold text-slate-700">Human-in-the-Loop Required</h4>
          <p className="text-sm text-slate-500">
            The AI has pre-screened these applications and verified the cryptographic proofs. 
            You must explicitly approve them to initiate the official submission.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {pendingApplications.length === 0 ? (
          <div className="text-center py-12 bg-white border border-dashed rounded-lg">
            <p className="text-slate-500">No pending applications in the queue.</p>
          </div>
        ) : (
          pendingApplications.map(app => {
            const student = students.find(s => s.userId === app.studentId);
            const job = jobs.find(j => j.id === app.jobId);
            
            return (
              <div key={app.id} className={processingId === app.id ? 'opacity-50 pointer-events-none' : ''}>
                <ApprovalCard 
                  application={app}
                  student={student}
                  job={job}
                  onApprove={handleApprove}
                  onReject={handleReject}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
