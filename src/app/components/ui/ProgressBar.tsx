import React from 'react';
import { motion } from 'motion/react';

export interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'success' | 'warning' | 'error';
  showLabel?: boolean;
  label?: string;
}

export function ProgressBar({ 
  value, 
  max = 100, 
  size = 'md', 
  variant = 'primary',
  showLabel = false,
  label
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  
  const sizes = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  };
  
  const variants = {
    primary: 'bg-[rgb(var(--color-primary))]',
    success: 'bg-[rgb(var(--color-success))]',
    warning: 'bg-[rgb(var(--color-warning))]',
    error: 'bg-[rgb(var(--color-error))]',
  };
  
  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm text-[rgb(var(--color-text-secondary))]">
              {label}
            </span>
          )}
          {showLabel && (
            <span className="text-sm font-medium text-[rgb(var(--color-text-primary))]">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full ${sizes[size]} bg-[rgb(var(--color-border-subtle))] rounded-full overflow-hidden`}>
        <motion.div
          className={`h-full ${variants[variant]} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  );
}