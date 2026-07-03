import React from 'react';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  label?: string;
}

export function Divider({ orientation = 'horizontal', className = '', label }: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div 
        className={`w-px bg-[rgb(var(--color-border))] ${className}`} 
        role="separator" 
        aria-orientation="vertical"
      />
    );
  }
  
  if (label) {
    return (
      <div className={`flex items-center gap-4 ${className}`} role="separator">
        <div className="flex-1 h-px bg-[rgb(var(--color-border))]" />
        <span className="text-sm text-[rgb(var(--color-text-tertiary))]">{label}</span>
        <div className="flex-1 h-px bg-[rgb(var(--color-border))]" />
      </div>
    );
  }
  
  return (
    <div 
      className={`h-px bg-[rgb(var(--color-border))] ${className}`} 
      role="separator" 
      aria-orientation="horizontal"
    />
  );
}
