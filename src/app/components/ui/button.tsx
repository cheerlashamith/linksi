import React from 'react';

type Variant = 'heritage' | 'gold' | 'ghost' | 'quiet';
type Size = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  block?: boolean;
}

const SIZES: Record<Size, string> = {
  sm: 'h-8 px-3 text-[12px]',
  md: 'h-10 px-4 text-[13px]',
  lg: 'h-12 px-6 text-[15px]',
  icon: 'h-9 w-9 p-0',
};

const STYLES: Record<Variant, React.CSSProperties> = {
  heritage: {
    background: 'var(--heritage)',
    color: 'var(--on-heritage)',
    borderColor: 'var(--heritage)',
  },
  gold: {
    background: 'var(--gold)',
    color: 'var(--on-gold)',
    borderColor: 'var(--gold)',
  },
  ghost: {
    background: 'var(--surface)',
    color: 'var(--heritage)',
    borderColor: 'var(--border)',
  },
  quiet: {
    background: 'transparent',
    color: 'var(--ink-70)',
    borderColor: 'transparent',
  },
};

export function Button({
  variant = 'heritage',
  size = 'md',
  className = '',
  children,
  loading = false,
  leftIcon,
  rightIcon,
  block = false,
  disabled,
  ...props
}: ButtonProps) {
  const shimmer = variant === 'heritage' || variant === 'gold';
  return (
    <button
      {...props}
      disabled={disabled || loading}
      style={{ ...STYLES[variant], ...props.style }}
      className={[
        'btn',
        shimmer ? 'btn-shimmer' : '',
        SIZES[size],
        block ? 'w-full' : '',
        variant === 'ghost' ? 'hover:!border-[var(--heritage)]' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {loading ? (
        <span
          className="animate-spin-slow rounded-full"
          style={{
            width: 14,
            height: 14,
            border: '2px solid currentColor',
            borderTopColor: 'transparent',
          }}
        />
      ) : (
        leftIcon
      )}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
