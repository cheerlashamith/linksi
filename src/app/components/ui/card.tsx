import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: 'div' | 'section';
  onClick?: () => void;
}

export function Card({ children, className = '', hover = false, padding = 'md', as = 'div', onClick }: CardProps) {
  const Comp = as as any;
  const padMap: any = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4 sm:p-5',
    lg: 'p-6 sm:p-7',
  };
  return (
    <Comp
      onClick={onClick}
      className={`
        linksi-card card-fixed
        ${padMap[padding]}
        ${hover ? 'cursor-pointer hover:shadow-[0_12px_24px_rgba(107,16,41,0.10)] hover:-translate-y-[1px] hover:border-[#D5B89F]' : ''}
        ${className}
      `}
      style={{ boxSizing: 'border-box' }}
    >
      {children}
    </Comp>
  );
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mb-3 flex items-center justify-between gap-3 flex-wrap ${className}`}>{children}</div>;
}
export function CardTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <h3 className={`font-bold text-[15px] sm:text-[16px] text-[#2D1A1E] !font-['Libre_Baskerville'] ${className}`}>{children}</h3>;
}
export function CardDesc({ children }: { children: React.ReactNode }) {
  return <p className="text-[13px] text-[#8B6B60] leading-snug">{children}</p>;
}
