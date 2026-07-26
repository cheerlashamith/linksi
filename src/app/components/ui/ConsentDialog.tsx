import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './dialog';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { ShieldAlert } from 'lucide-react';
import { ConsentState } from '../../types/domain';

interface ConsentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  scopes: string[];
  onAccept: (consent: ConsentState) => void;
  isSubmitting?: boolean;
}

export function ConsentDialog({
  isOpen,
  onClose,
  title,
  description,
  scopes,
  onAccept,
  isSubmitting = false
}: ConsentDialogProps) {
  const [agreed, setAgreed] = useState(false);

  const handleAccept = () => {
    if (!agreed) return;
    
    const consent: ConsentState = {
      version: '1.0',
      agreedAt: new Date().toISOString(),
      scopes: scopes
    };
    
    onAccept(consent);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && !isSubmitting && onClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-blue-600" />
            {title}
          </DialogTitle>
          <DialogDescription className="pt-2 text-slate-600">
            {description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="bg-slate-50 border p-4 rounded-md my-4">
          <h4 className="font-semibold text-sm mb-2 text-slate-700">Data Sharing Scopes:</h4>
          <ul className="list-disc pl-5 text-sm space-y-1 text-slate-600 font-mono">
            {scopes.map(scope => (
              <li key={scope}>{scope}</li>
            ))}
          </ul>
        </div>

        <div className="flex items-start space-x-3 bg-blue-50/50 p-4 rounded-md border border-blue-100">
          <Checkbox 
            id="consent" 
            checked={agreed} 
            onCheckedChange={(c) => setAgreed(c === true)} 
            className="mt-1"
          />
          <label 
            htmlFor="consent" 
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer text-slate-700"
          >
            I understand and consent to sharing my data according to the scopes listed above. This action will be logged in the system audit trail.
          </label>
        </div>

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button 
            onClick={handleAccept} 
            disabled={!agreed || isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isSubmitting ? 'Recording Consent...' : 'I Agree & Proceed'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
