import React from 'react';

export function Input({ className='', ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full h-11 px-4 rounded-[10px] border-[1.5px] border-[#E7D2C0] bg-white text-[14px] text-[#2D1A1E] placeholder:text-[#B89A8A] focus:border-[#6B1029] focus:ring-2 focus:ring-[#6B1029]/10 outline-none transition-all box-border ${className}`}
      {...props}
    />
  );
}
export function Textarea({ className='', ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`w-full min-h-[90px] p-4 rounded-[10px] border-[1.5px] border-[#E7D2C0] bg-white text-[14px] text-[#2D1A1E] placeholder:text-[#B89A8A] focus:border-[#6B1029] focus:ring-2 focus:ring-[#6B1029]/10 outline-none transition-all box-border resize-none ${className}`}
      {...props}
    />
  );
}
export function Label({ children, className='' }: { children: React.ReactNode; className?: string }) {
  return <label className={`text-[13px] font-semibold text-[#5A3A3A] tracking-wide ${className}`}>{children}</label>;
}
