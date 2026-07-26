import React from 'react';

type Variant = 'heritage' | 'gold' | 'ghost' | 'outline' | 'danger';
type Size = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({ variant='heritage', size='md', className='', children, loading, leftIcon, rightIcon, disabled, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-[10px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap box-border max-w-full';
  const variants: Record<Variant,string> = {
    heritage: 'bg-[#6B1029] text-white border border-[#6B1029] hover:bg-[#5A0D22] hover:shadow-[0_6px_16px_rgba(107,16,41,0.22)] active:translate-y-0 hover:-translate-y-[1px]',
    gold: 'bg-[#C9A227] text-[#2D1A1E] border border-[#C9A227] hover:bg-[#B89220] hover:shadow-[0_6px_16px_rgba(201,162,39,0.28)] font-bold hover:-translate-y-[1px]',
    ghost: 'bg-white text-[#6B1029] border border-[#E7D2C0] hover:border-[#6B1029] hover:bg-[#FBF6F1]',
    outline: 'bg-transparent border border-[#E7D2C0] text-[#5A3A3A] hover:border-[#6B1029] hover:text-[#6B1029]',
    danger: 'bg-[#9F1C32] text-white border border-[#9F1C32] hover:bg-[#7E1628]',
  };
  const sizes: Record<Size,string> = {
    sm: 'h-8 px-3 text-[13px]',
    md: 'h-10 px-4 text-[14px]',
    lg: 'h-12 px-6 text-[15px]',
    icon: 'h-9 w-9 p-0',
  };
  return (
    <button disabled={disabled||loading} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {loading ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
