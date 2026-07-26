import React from 'react';
import { Badge } from './badge';
import { CheckCircle2, AlertCircle, HelpCircle, XCircle } from 'lucide-react';
import { VerificationState } from '../../types/domain';

interface TrustBadgeProps {
  status: VerificationState;
  className?: string;
  showIcon?: boolean;
}

export function TrustBadge({ status, className = '', showIcon = true }: TrustBadgeProps) {
  let colorClass = '';
  let Icon = HelpCircle;
  let label = status;

  switch (status) {
    case 'verified':
      colorClass = 'bg-green-100 text-green-800 hover:bg-green-200 border-green-200';
      Icon = CheckCircle2;
      label = 'Verified';
      break;
    case 'self-reported':
      colorClass = 'bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200';
      Icon = AlertCircle;
      label = 'Self-Reported';
      break;
    case 'pending':
      colorClass = 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200';
      Icon = HelpCircle;
      label = 'Pending Verification';
      break;
    case 'disputed':
      colorClass = 'bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200';
      Icon = AlertCircle;
      label = 'Disputed';
      break;
    case 'rejected':
      colorClass = 'bg-red-100 text-red-800 hover:bg-red-200 border-red-200';
      Icon = XCircle;
      label = 'Rejected';
      break;
  }

  return (
    <Badge variant="outline" className={`font-medium ${colorClass} ${className} flex items-center gap-1`}>
      {showIcon && <Icon className="w-3 h-3" />}
      {label}
    </Badge>
  );
}
