import React from 'react';
import { Badge } from './badge';

/* ------------------------------------------------------------------ crest */

/**
 * Monogram crest. There are no avatar images in the LinkedIn export
 * (image_url is null for every profile), so identity is rendered as initials
 * rather than pulling placeholder faces from a third-party service.
 */
export function Crest({
  label,
  size = 40,
  tone = 'heritage',
  className = '',
}: {
  label: string;
  size?: number;
  tone?: 'heritage' | 'gold' | 'outline';
  className?: string;
}) {
  const palette =
    tone === 'gold'
      ? { background: 'var(--gold)', color: 'var(--on-gold)', border: '1px solid var(--gold)' }
      : tone === 'outline'
      ? { background: 'var(--surface-sunk)', color: 'var(--heritage)', border: '1px solid var(--border)' }
      : { background: 'var(--heritage)', color: 'var(--on-heritage)', border: '1px solid var(--heritage)' };

  return (
    <span
      aria-hidden
      className={`inline-flex items-center justify-center shrink-0 font-bold ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.3),
        fontSize: Math.max(10, Math.round(size * 0.34)),
        letterSpacing: '0.01em',
        ...palette,
      }}
    >
      {label}
    </span>
  );
}

/* ------------------------------------------------------------------ meter */

export function Meter({
  value,
  tone = 'heritage',
  delay = 0,
}: {
  value: number;
  tone?: 'heritage' | 'gold';
  delay?: number;
}) {
  const w = Math.max(0, Math.min(100, value));
  return (
    <div className={`meter ${tone === 'gold' ? 'meter--gold' : ''}`}>
      <span style={{ width: `${w}%`, animationDelay: `${delay}ms` }} />
    </div>
  );
}

/* -------------------------------------------------------------- stat tile */

export function Stat({
  label,
  value,
  sub,
  tone = 'plain',
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  tone?: 'plain' | 'heritage' | 'gold';
}) {
  const box =
    tone === 'heritage'
      ? { background: 'var(--heritage)', borderColor: 'var(--heritage)', color: 'var(--on-heritage)' }
      : tone === 'gold'
      ? { background: 'var(--gold-12)', borderColor: 'var(--gold-40)', color: 'var(--ink-100)' }
      : { background: 'var(--surface-sunk)', borderColor: 'var(--border)', color: 'var(--ink-100)' };

  const labelColor = tone === 'heritage' ? 'var(--on-heritage-dim)' : 'var(--ink-55)';

  return (
    <div
      className="rounded-[12px] border p-3 hover-lift"
      style={{ ...box, borderWidth: 1, borderStyle: 'solid' }}
    >
      <div className="text-[21px] font-bold leading-none">{value}</div>
      <div className="text-micro font-bold uppercase mt-1.5" style={{ color: labelColor }}>
        {label}
      </div>
      {sub ? (
        <div className="text-tiny mt-1" style={{ color: labelColor }}>
          {sub}
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------- rank rows */

export function RankRow({
  label,
  value,
  count,
  max,
  tone = 'heritage',
  index = 0,
}: {
  label: string;
  value?: React.ReactNode;
  count: number;
  max: number;
  tone?: 'heritage' | 'gold';
  index?: number;
}) {
  return (
    <div className="group">
      <div className="flex items-baseline justify-between gap-3 mb-1.5">
        <span
          className="text-[13px] font-bold truncate transition-colors"
          style={{ color: 'var(--ink-100)' }}
          title={label}
        >
          {label}
        </span>
        <span className="text-[12px] font-bold shrink-0" style={{ color: 'var(--ink-70)' }}>
          {value ?? count}
        </span>
      </div>
      <Meter value={max ? (count / max) * 100 : 0} tone={tone} delay={index * 55} />
    </div>
  );
}

/* --------------------------------------------------------------- chiplist */

export function Chips({
  items,
  tone = 'quiet',
  max,
}: {
  items: string[];
  tone?: 'quiet' | 'gold' | 'heritage' | 'outline';
  max?: number;
}) {
  const shown = max ? items.slice(0, max) : items;
  const rest = max ? items.length - shown.length : 0;
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((s) => (
        <Badge key={s} tone={tone}>
          {s}
        </Badge>
      ))}
      {rest > 0 ? <Badge tone="outline">+{rest}</Badge> : null}
    </div>
  );
}

/* ---------------------------------------------------------------- toolbar */

export function Toolbar({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex flex-wrap items-center gap-2.5 rounded-[13px] p-2.5"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------- empty state */

export function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div
      className="rounded-[14px] border border-dashed p-8 text-center animate-fadeIn"
      style={{ borderColor: 'var(--border-strong)', background: 'var(--surface-sunk)' }}
    >
      <div className="text-[14px] font-bold" style={{ color: 'var(--ink-100)' }}>
        {title}
      </div>
      {hint ? (
        <div className="text-[12px] mt-1.5" style={{ color: 'var(--ink-55)' }}>
          {hint}
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------ section head */

export function SectionHead({
  title,
  sub,
  right,
}: {
  title: string;
  sub?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h2 className="text-[19px] sm:text-[21px] font-bold leading-tight" style={{ color: 'var(--ink-100)' }}>
          {title}
        </h2>
        {sub ? (
          <p className="text-[12.5px] mt-1" style={{ color: 'var(--ink-55)' }}>
            {sub}
          </p>
        ) : null}
      </div>
      {right}
    </div>
  );
}

/* --------------------------------------------------------- linkedin link */

export function LinkedInLink({
  href,
  children,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (!href) return <span className={className}>{children}</span>;
  const url = href.startsWith('http') ? href : `https://${href}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`underline-grow ${className}`}
      style={{ color: 'var(--heritage)' }}
    >
      {children}
    </a>
  );
}
