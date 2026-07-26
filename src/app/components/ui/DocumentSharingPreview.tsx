import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './card';
import { ShieldCheck, FileText, Eye, CheckCircle2 } from 'lucide-react';
import { Student } from '../../types/domain';

interface DocumentSharingPreviewProps {
  student: Student;
  resumeName: string;
  targetCompanyName: string;
}

export function DocumentSharingPreview({ student, resumeName, targetCompanyName }: DocumentSharingPreviewProps) {
  return (
    <Card className="border-blue-100 bg-blue-50/30">
      <CardHeader className="pb-3 border-b border-blue-100">
        <CardTitle className="text-sm font-semibold flex items-center gap-2 text-blue-900">
          <Eye className="w-4 h-4 text-blue-600" />
          Transparency: What will {targetCompanyName} see?
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <h5 className="font-semibold text-slate-700 mb-2">Profile Data</h5>
            <ul className="space-y-1.5 text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> Full Name & Email
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> Department ({student.departmentId})
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> CGPA & Verified Skills
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-slate-700 mb-2">Attached Documents</h5>
            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-2 bg-white p-2 rounded border shadow-sm">
                <FileText className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-xs text-slate-800">{resumeName}</div>
                  <div className="text-[10px] text-slate-500">PDF Document</div>
                </div>
              </div>
              <div className="flex items-start gap-2 bg-white p-2 rounded border shadow-sm">
                <ShieldCheck className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                <div>
                  <div className="font-medium text-xs text-slate-800">Cryptographic Proofs</div>
                  <div className="text-[10px] text-slate-500">For {student.skills.filter(s => s.verificationState === 'verified').length} verified skills</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-xs text-slate-500 bg-white p-2 rounded border border-blue-50 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
          <p>
            LinkSi enforces strict data minimization. {targetCompanyName} will <strong>not</strong> have access to your personal phone number, home address, or unverified self-reported claims.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
