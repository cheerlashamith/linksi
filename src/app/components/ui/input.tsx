import React from 'react';

export function Input({ className = '', ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`field ${className}`} />;
}

export function Textarea({
  className = '',
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`field ${className}`}
      style={{ height: 'auto', minHeight: 96, padding: '12px 14px', resize: 'vertical', ...props.style }}
    />
  );
}

export function Label({
  children,
  htmlFor,
  className = '',
}: {
  children: React.ReactNode;
  htmlFor?: string;
  className?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-[12px] font-bold tracking-wide mb-1.5 ${className}`}
      style={{ color: 'var(--ink-70)' }}
    >
      {children}
    </label>
  );
}
