import React from 'react';

/**
 * Badge tones. Every tone is heritage, gold, cream or border composited over
 * cream — the palette never widens to a fifth hue, so "danger" reads as deep
 * heritage and "positive" reads as gold rather than red/green.
 */
type Tone = 'heritage' | 'gold' | 'outline' | 'solid' | 'quiet';

const TONES: Record<Tone, React.CSSProperties> = {
  heritage: {
    background: 'var(--ink-08)',
    color: 'var(--heritage)',
    borderColor: 'var(--ink-20)',
  },
  gold: {
    background: 'var(--gold-12)',
    color: 'var(--gold-ink)',
    borderColor: 'var(--gold-40)',
  },
  outline: {
    background: 'transparent',
    color: 'var(--ink-70)',
    borderColor: 'var(--border)',
  },
  solid: {
    background: 'var(--heritage)',
    color: 'var(--on-heritage)',
    borderColor: 'var(--heritage)',
  },
  quiet: {
    background: 'var(--surface-sunk)',
    color: 'var(--ink-70)',
    borderColor: 'var(--border)',
  },
};

export function Badge({
  children,
  tone = 'quiet',
  className = '',
  dot = false,
  title,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
  dot?: boolean;
  title?: string;
}) {
  return (
    <span title={title} className={`badge ${className}`} style={TONES[tone]}>
      {dot ? <span className="live-dot" aria-hidden /> : null}
      {children}
    </span>
  );
}
