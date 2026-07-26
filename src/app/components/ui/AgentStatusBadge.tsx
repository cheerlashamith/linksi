import React from 'react';
import { AgentRun } from '../../types/domain';
import { Activity, Pause, CheckCircle2, AlertOctagon } from 'lucide-react';

interface AgentStatusBadgeProps {
  status: AgentRun['status'];
}

export function AgentStatusBadge({ status }: AgentStatusBadgeProps) {
  let bgColor = 'bg-slate-100';
  let textColor = 'text-slate-700';
  let Icon = Activity;
  let pulse = false;

  switch (status) {
    case 'running':
      bgColor = 'bg-indigo-100';
      textColor = 'text-indigo-700';
      pulse = true;
      break;
    case 'paused':
      bgColor = 'bg-yellow-100';
      textColor = 'text-yellow-700';
      Icon = Pause;
      break;
    case 'completed':
      bgColor = 'bg-green-100';
      textColor = 'text-green-700';
      Icon = CheckCircle2;
      break;
    case 'failed':
      bgColor = 'bg-red-100';
      textColor = 'text-red-700';
      Icon = AlertOctagon;
      break;
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${bgColor} ${textColor}`}>
      <Icon className={`w-3.5 h-3.5 ${pulse ? 'animate-pulse' : ''}`} />
      {status}
    </div>
  );
}
