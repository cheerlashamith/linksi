import React, { useState } from 'react';
import { Card, CardContent } from './card';
import { Button } from './button';
import { UploadCloud, Link as LinkIcon, CheckCircle } from 'lucide-react';
import { Input } from './input';

interface EvidenceUploadMockProps {
  claimName: string;
  onUploadComplete: (proofUrl: string) => void;
}

export function EvidenceUploadMock({ claimName, onUploadComplete }: EvidenceUploadMockProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [linkInput, setLinkInput] = useState('');

  const handleSimulatedUpload = () => {
    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      setIsUploading(false);
      setIsSuccess(true);
      onUploadComplete(`https://verify.institution.edu/doc-${Math.floor(Math.random() * 10000)}.pdf`);
    }, 1500);
  };

  const handleSimulatedLink = () => {
    if (!linkInput) return;
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setIsSuccess(true);
      onUploadComplete(linkInput);
    }, 800);
  };

  if (isSuccess) {
    return (
      <Card className="border-green-200 bg-green-50">
        <CardContent className="p-6 flex flex-col items-center justify-center text-center">
          <CheckCircle className="w-12 h-12 text-green-500 mb-2" />
          <h3 className="font-semibold text-green-900">Evidence Verified</h3>
          <p className="text-sm text-green-700 mt-1">
            Proof for "{claimName}" has been attached successfully.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-dashed border-2 border-slate-300">
      <CardContent className="p-6">
        <div className="flex flex-col items-center justify-center text-center mb-6">
          <UploadCloud className="w-12 h-12 text-slate-400 mb-2" />
          <h3 className="font-semibold text-slate-700">Provide Evidence for "{claimName}"</h3>
          <p className="text-sm text-slate-500 max-w-sm mt-1">
            Upload a certificate (PDF, JPG) or provide a verifiable link (e.g., GitHub, Coursera) to verify this claim.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Button 
            className="w-full bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200" 
            variant="outline"
            onClick={handleSimulatedUpload}
            disabled={isUploading}
          >
            {isUploading ? 'Uploading...' : 'Browse Files to Upload'}
          </Button>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink-0 mx-4 text-slate-400 text-xs uppercase font-medium">Or paste link</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-grow">
              <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                placeholder="https://..." 
                className="pl-9"
                value={linkInput}
                onChange={(e) => setLinkInput(e.target.value)}
                disabled={isUploading}
              />
            </div>
            <Button 
              onClick={handleSimulatedLink} 
              disabled={!linkInput || isUploading}
            >
              Verify Link
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
