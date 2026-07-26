import React from 'react';
import { ScoreExplanation } from '../../types/domain';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './sheet';
import { Progress } from './progress';
import { CheckCircle2, XCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Separator } from './separator';

interface WhyThisScoreDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  explanation: ScoreExplanation;
}

export function WhyThisScoreDrawer({ isOpen, onClose, explanation }: WhyThisScoreDrawerProps) {
  if (!explanation) return null;
  
  const isPassing = explanation.isEligible;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-2xl flex items-center gap-2">
            Deterministic Score Match
            {isPassing ? (
              <CheckCircle2 className="text-green-500 w-6 h-6" />
            ) : (
              <XCircle className="text-red-500 w-6 h-6" />
            )}
          </SheetTitle>
          <SheetDescription>
            Calculated objectively based on verified student data and strictly defined job requirements. No black-box AI reasoning is used for this score.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6">
          {/* Top Level Summary */}
          <div className="p-4 bg-slate-50 rounded-lg border">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-medium text-slate-600">Overall Compatibility</span>
              <span className="text-3xl font-bold">{explanation.overallScore}<span className="text-lg text-slate-400">/100</span></span>
            </div>
            <Progress value={explanation.overallScore} className="h-3 mb-2" indicatorClassName={isPassing ? 'bg-green-500' : 'bg-red-500'} />
            <div className="flex justify-between text-xs text-slate-500 font-mono mt-3 border-t pt-2">
              <span>Model: {explanation.calculationVersion}</span>
              <span>Query: {explanation.queryId}</span>
            </div>
          </div>

          {/* Missing Evidence / Hard Blocks */}
          {!isPassing && explanation.missingEvidence.length > 0 && (
            <div className="p-4 bg-red-50 rounded-lg border border-red-200">
              <h4 className="text-sm font-semibold text-red-800 flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4" /> Eligibility Blockers
              </h4>
              <ul className="list-disc pl-5 text-sm text-red-700 space-y-1">
                {explanation.missingEvidence.map((missing, idx) => (
                  <li key={idx}>{missing}</li>
                ))}
              </ul>
            </div>
          )}

          <Separator />

          {/* Factor Breakdown */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Calculation Breakdown</h3>
            <div className="space-y-4">
              {explanation.factors.map((factor, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{factor.name}</span>
                    <span className="font-mono text-slate-600">{factor.contribution} / {factor.weight}</span>
                  </div>
                  <Progress value={(factor.contribution / factor.weight) * 100} className="h-1.5" />
                  {factor.evidenceId && (
                    <div className="flex items-center gap-1 mt-1 text-xs text-blue-600 bg-blue-50 w-fit px-2 py-0.5 rounded">
                      <ShieldCheck className="w-3 h-3" />
                      Evidence ID: {factor.evidenceId}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-xs text-slate-400 text-center mt-8">
            Calculated at {new Date(explanation.calculatedAt).toLocaleString()}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
