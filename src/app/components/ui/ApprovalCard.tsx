import React from 'react';
import { Card, CardHeader, CardContent, CardFooter } from './card';
import { Button } from './button';
import { Application, Student, JobPosting } from '../../types/domain';
import { CheckCircle, XCircle, FileText, User } from 'lucide-react';

interface ApprovalCardProps {
  application: Application;
  student?: Student;
  job?: JobPosting;
  onApprove: (appId: string) => void;
  onReject: (appId: string) => void;
}

export function ApprovalCard({ application, student, job, onApprove, onReject }: ApprovalCardProps) {
  if (!student || !job) return null;

  return (
    <Card className="mb-4 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-start justify-between">
        <div>
          <h3 className="font-semibold text-lg text-slate-800 flex items-center gap-2">
            <User className="w-5 h-5 text-slate-400" />
            {student.name}
          </h3>
          <p className="text-sm text-slate-500 mt-1">Applying for: <span className="font-medium text-slate-700">{job.title}</span></p>
        </div>
        <div className="text-right">
          <div className="inline-block bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border border-green-200">
            AI Recommended
          </div>
        </div>
      </CardHeader>
      <CardContent className="py-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-500 block mb-1">CGPA</span>
            <span className="font-semibold text-slate-800">{student.cgpa.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-slate-500 block mb-1">Verified Skills</span>
            <span className="font-semibold text-slate-800">
              {student.skills.filter(s => s.verificationState === 'verified').length} / {student.skills.length}
            </span>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50/50 border border-blue-100 rounded-md flex items-start gap-3">
          <FileText className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-medium text-blue-900 text-sm">Resume Tailored</h4>
            <p className="text-xs text-blue-700 mt-1">
              The student has submitted a custom resume variant tailored to this role. 
              <span className="ml-1 cursor-pointer underline hover:text-blue-900">View Diff</span>
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-3 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
        <Button variant="outline" className="text-red-600 border-red-200 hover:bg-red-50" onClick={() => onReject(application.id)}>
          <XCircle className="w-4 h-4 mr-2" /> Reject
        </Button>
        <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => onApprove(application.id)}>
          <CheckCircle className="w-4 h-4 mr-2" /> Approve & Forward
        </Button>
      </CardFooter>
    </Card>
  );
}
