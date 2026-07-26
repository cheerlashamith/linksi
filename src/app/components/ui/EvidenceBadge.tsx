import React from 'react';
import { Badge } from './badge';
import { ExternalLink, ShieldCheck, FileCheck } from 'lucide-react';
import { EvidenceBase } from '../../types/domain';

interface EvidenceBadgeProps {
  evidence: EvidenceBase;
  className?: string;
}

export function EvidenceBadge({ evidence, className = '' }: EvidenceBadgeProps) {
  const hasProof = evidence.proofUrls && evidence.proofUrls.length > 0;
  
  let Icon = FileCheck;
  let label = evidence.source.charAt(0).toUpperCase() + evidence.source.slice(1);
  let colorClass = 'bg-blue-50 text-blue-800 border-blue-200';

  if (evidence.source === 'institution') {
    Icon = ShieldCheck;
    colorClass = 'bg-indigo-50 text-indigo-800 border-indigo-200';
  } else if (evidence.source === 'system') {
    Icon = ShieldCheck;
    colorClass = 'bg-purple-50 text-purple-800 border-purple-200';
  }

  const badgeContent = (
    <Badge variant="outline" className={`font-medium ${colorClass} ${className} flex items-center gap-1`}>
      <Icon className="w-3 h-3" />
      <span>{label}</span>
      {hasProof && <ExternalLink className="w-3 h-3 ml-1 opacity-70" />}
    </Badge>
  );

  if (hasProof) {
    return (
      <a 
        href={evidence.proofUrls![0]} 
        target="_blank" 
        rel="noopener noreferrer"
        className="hover:opacity-80 transition-opacity inline-block"
        title="View Proof Document"
      >
        {badgeContent}
      </a>
    );
  }

  return badgeContent;
}
