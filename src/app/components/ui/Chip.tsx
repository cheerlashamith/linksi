import React from 'react';
import { X } from 'lucide-react';
import { motion } from 'motion/react';

export interface ChipProps {
  label: string;
  onRemove?: () => void;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
}

export function Chip({ label, onRemove, variant = 'default', size = 'md' }: ChipProps) {
  const variants = {
    default: 'bg-[rgb(var(--color-border-subtle))] text-[rgb(var(--color-text-primary))] border-[rgb(var(--color-border))]',
    primary: 'bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary))] border-[rgb(var(--color-primary))]',
    success: 'bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))] border-[rgb(var(--color-success))]',
    warning: 'bg-[rgb(var(--color-warning-light))] text-[rgb(var(--color-warning))] border-[rgb(var(--color-warning))]',
    error: 'bg-[rgb(var(--color-error-light))] text-[rgb(var(--color-error))] border-[rgb(var(--color-error))]',
  };
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };
  
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className={`glossy-chip inline-flex items-center gap-1.5 rounded-full font-medium ${variants[variant]} ${sizes[size]}`}
    >
      <span>{label}</span>
      {onRemove && (
        <button
          onClick={onRemove}
          className="hover:opacity-70 transition-opacity"
          aria-label="Remove"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </motion.div>
  );
}