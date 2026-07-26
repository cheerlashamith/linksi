import React from 'react';
import { Button } from './button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './card';
import { CheckCircle, XCircle, AlertOctagon, UserCheck } from 'lucide-react';
import { Textarea } from './textarea';

interface ApprovalReviewProps {
  title: string;
  entityType: 'Shortlist' | 'Email' | 'Lead' | 'System Action';
  aiRationale: React.ReactNode;
  contentToReview: React.ReactNode;
  onApprove: (comment?: string) => void;
  onReject: (reason: string) => void;
  isProcessing?: boolean;
}

export function ApprovalReview({
  title,
  entityType,
  aiRationale,
  contentToReview,
  onApprove,
  onReject,
  isProcessing = false
}: ApprovalReviewProps) {
  const [comment, setComment] = React.useState('');
  const [isRejecting, setIsRejecting] = React.useState(false);

  const handleReject = () => {
    if (!comment.trim()) return;
    onReject(comment);
  };

  return (
    <Card className="border-blue-100 shadow-sm">
      <CardHeader className="bg-slate-50 border-b pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-600" />
            <CardTitle className="text-lg">{title}</CardTitle>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 bg-slate-200 px-2 py-1 rounded">
            Human Approval Required
          </span>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6 space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-slate-700 flex items-center gap-1 mb-2">
            <AlertOctagon className="w-4 h-4 text-slate-500" /> AI Rationale
          </h4>
          <div className="bg-slate-50 p-4 rounded-md border text-sm text-slate-700">
            {aiRationale}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-2">Proposed {entityType} Content</h4>
          <div className="border rounded-md p-4 bg-white shadow-inner max-h-[300px] overflow-y-auto">
            {contentToReview}
          </div>
        </div>

        {isRejecting && (
          <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
            <label className="text-sm font-semibold text-slate-700">Rejection Reason (Required)</label>
            <Textarea 
              placeholder="Explain why this was rejected so the AI can learn..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="resize-none"
            />
          </div>
        )}
      </CardContent>

      <CardFooter className="bg-slate-50 border-t pt-4 flex justify-between">
        {!isRejecting ? (
          <>
            <Button 
              variant="outline" 
              className="text-red-600 border-red-200 hover:bg-red-50"
              onClick={() => setIsRejecting(true)}
              disabled={isProcessing}
            >
              <XCircle className="w-4 h-4 mr-2" /> Reject & Return
            </Button>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                disabled={isProcessing}
                onClick={() => setComment('')}
              >
                Add Note
              </Button>
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white"
                onClick={() => onApprove(comment)}
                disabled={isProcessing}
              >
                <CheckCircle className="w-4 h-4 mr-2" /> Approve
              </Button>
            </div>
          </>
        ) : (
          <>
            <Button variant="ghost" onClick={() => setIsRejecting(false)}>Cancel</Button>
            <Button 
              variant="destructive" 
              onClick={handleReject}
              disabled={!comment.trim() || isProcessing}
            >
              Confirm Rejection
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}
