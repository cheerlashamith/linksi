import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  /** Adds lift + gold hairline wipe on hover. */
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: 'div' | 'section' | 'article' | 'li';
  onClick?: () => void;
  style?: React.CSSProperties;
}

const PAD: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-6',
};

export function Card({
  children,
  className = '',
  interactive = false,
  padding = 'md',
  as = 'div',
  onClick,
  style,
}: CardProps) {
  const Comp = as as React.ElementType;
  const clickable = Boolean(onClick);
  return (
    <Comp
      onClick={onClick}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={
        clickable
          ? (e: React.KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      style={style}
      className={[
        'linksi-card',
        interactive || clickable ? 'linksi-card--interactive' : '',
        clickable ? 'cursor-pointer text-left w-full' : '',
        PAD[padding],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Comp>
  );
}

export function CardHeader({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mb-4 flex flex-wrap items-start justify-between gap-3 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className = '',
  sub,
}: {
  children: React.ReactNode;
  className?: string;
  sub?: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <h3
        className={`text-[15px] sm:text-[16px] font-bold leading-tight ${className}`}
        style={{ color: 'var(--ink-100)' }}
      >
        {children}
      </h3>
      {sub ? (
        <p className="text-[12px] mt-1 leading-snug" style={{ color: 'var(--ink-55)' }}>
          {sub}
        </p>
      ) : null}
    </div>
  );
}

export function CardDesc({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] leading-snug" style={{ color: 'var(--ink-70)' }}>
      {children}
    </p>
  );
}
