import React from 'react';
import { ScoreExplanation } from '../../types/domain';
import { Progress } from './progress';
import { CheckCircle2, XCircle } from 'lucide-react';

interface ScoreBreakdownProps {
  explanation: ScoreExplanation;
  className?: string;
  onClick?: () => void;
}

export function ScoreBreakdown({ explanation, className = '', onClick }: ScoreBreakdownProps) {
  const isPassing = explanation.isEligible;
  
  return (
    <div 
      className={`flex flex-col gap-2 p-3 border rounded-md cursor-pointer transition-colors hover:bg-slate-50 ${isPassing ? 'border-green-200' : 'border-red-200'} ${className}`}
      onClick={onClick}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-lg">{explanation.overallScore}/100</span>
          {isPassing ? (
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Eligible
            </span>
          ) : (
            <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded flex items-center gap-1">
              <XCircle className="w-3 h-3" /> Ineligible
            </span>
          )}
        </div>
        <span className="text-xs text-blue-600 font-medium hover:underline">View details</span>
      </div>
      
      <Progress value={explanation.overallScore} className="h-2" indicatorClassName={isPassing ? 'bg-green-500' : 'bg-red-500'} />
      
      <div className="text-xs text-slate-500 mt-1 flex justify-between">
        <span>{explanation.factors.length} criteria evaluated</span>
        <span className="font-mono bg-slate-100 px-1 rounded">{explanation.calculationVersion}</span>
      </div>
    </div>
  );
}
