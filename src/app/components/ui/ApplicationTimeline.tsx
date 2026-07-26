import React from 'react';
import { ApplicationStage } from '../../types/domain';
import { CheckCircle2, Circle, Clock, XCircle } from 'lucide-react';

interface ApplicationTimelineProps {
  currentStage: ApplicationStage;
}

const STAGE_ORDER = [
  { group: 'Preparation', stages: ['Saved', 'Eligibility checked', 'Preparing', 'Ready for review'] },
  { group: 'Submission', stages: ['Submitted'] },
  { group: 'Review', stages: ['Under review', 'Shortlisted'] },
  { group: 'Interview', stages: ['Interview'] },
  { group: 'Decision', stages: ['Offer', 'Accepted', 'Declined', 'Rejected', 'Withdrawn', 'Closed'] }
];

export function ApplicationTimeline({ currentStage }: ApplicationTimelineProps) {
  // Find which group we are in
  let currentGroupIndex = 0;
  let isFailureOrTerminal = ['Rejected', 'Withdrawn', 'Closed', 'Declined'].includes(currentStage);

  STAGE_ORDER.forEach((group, index) => {
    if (group.stages.includes(currentStage)) {
      currentGroupIndex = index;
    }
  });

  return (
    <div className="flex flex-col space-y-4 py-4">
      <h4 className="text-sm font-semibold text-slate-700 mb-2">Application Journey</h4>
      
      <div className="relative pl-4 space-y-6 border-l-2 border-slate-200 ml-3">
        {STAGE_ORDER.map((group, index) => {
          const isCompleted = index < currentGroupIndex;
          const isCurrent = index === currentGroupIndex;
          const isUpcoming = index > currentGroupIndex;
          
          let Icon = Circle;
          let iconColor = 'text-slate-300 bg-white';
          
          if (isCompleted) {
            Icon = CheckCircle2;
            iconColor = 'text-green-500 bg-white';
          } else if (isCurrent) {
            if (isFailureOrTerminal) {
              Icon = XCircle;
              iconColor = 'text-red-500 bg-white';
            } else {
              Icon = Clock;
              iconColor = 'text-blue-500 bg-white';
            }
          }

          return (
            <div key={group.group} className="relative">
              <div className={`absolute -left-[25px] p-0.5 ${iconColor}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className={`pl-2 ${isCurrent ? 'font-semibold text-slate-900' : isCompleted ? 'text-slate-600' : 'text-slate-400'}`}>
                {group.group}
                {isCurrent && (
                  <p className="text-xs font-normal text-slate-500 mt-0.5">
                    Current Status: <span className="font-medium text-blue-600">{currentStage}</span>
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
