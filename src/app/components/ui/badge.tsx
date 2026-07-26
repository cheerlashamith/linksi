import React from 'react';

type BadgeVariant = 'heritage' | 'gold' | 'success' | 'warning' | 'danger' | 'neutral' | 'info';

export function Badge({ children, variant='neutral', className='' }: { children: React.ReactNode; variant?: BadgeVariant; className?: string }) {
  const map: Record<BadgeVariant,string> = {
    heritage: 'bg-[#FBEAF0] text-[#6B1029] border-[#E7B0C0]',
    gold: 'bg-[#FDF6DF] text-[#7A5F10] border-[#E7D39A]',
    success: 'bg-[#E4F2E8] text-[#2F5A3D] border-[#B8D9C2]',
    warning: 'bg-[#FDF3E0] text-[#8A5A12] border-[#E7D39A]',
    danger: 'bg-[#FDE8EA] text-[#7A1E2E] border-[#F0A8B0]',
    info: 'bg-[#E8F0F9] text-[#2F4A6D] border-[#B9C9E2]',
    neutral: 'bg-[#FBF6F1] text-[#7A5E52] border-[#E7D2C0]',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border tracking-wide uppercase ${map[variant]} ${className}`}>
      {children}
    </span>
  );
}
