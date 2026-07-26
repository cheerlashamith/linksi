import { useId, useMemo, useState } from 'react';

/**
 * Lightweight inline SVG charts. Deliberately dependency-free — a charting
 * library would add more weight than the whole dataset. All colours come from
 * the four-colour token set.
 */

const HERITAGE = 'var(--heritage)';
const GOLD = 'var(--gold)';

/* --------------------------------------------------------------- sparkline */

export function TrendChart({
  points,
  height = 190,
  labelEvery = 1,
  valueSuffix = '',
}: {
  points: { label: string; value: number }[];
  height?: number;
  labelEvery?: number;
  valueSuffix?: string;
}) {
  const id = useId();
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = height;
  const padX = 34;
  const padY = 18;

  const { path, area, coords, max, min } = useMemo(() => {
    if (!points.length) return { path: '', area: '', coords: [], max: 0, min: 0 };
    const vals = points.map((p) => p.value);
    const max = Math.max(...vals, 1);
    const min = 0;
    const stepX = (W - padX * 2) / Math.max(points.length - 1, 1);
    const coords = points.map((p, i) => {
      const x = padX + i * stepX;
      const y = padY + (1 - (p.value - min) / (max - min || 1)) * (H - padY * 2);
      return { x, y, ...p };
    });
    const path = coords.map((c, i) => `${i ? 'L' : 'M'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const area = `${path} L${coords[coords.length - 1].x.toFixed(1)},${H - padY} L${coords[0].x.toFixed(
      1
    )},${H - padY} Z`;
    return { path, area, coords, max, min };
  }, [points, H]);

  if (!points.length) return null;

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        style={{ height, overflow: 'visible' }}
        role="img"
        aria-label="Trend over time"
      >
        <defs>
          <linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--heritage)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--heritage)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((f) => {
          const y = padY + f * (H - padY * 2);
          return (
            <line
              key={f}
              x1={padX}
              x2={W - padX}
              y1={y}
              y2={y}
              stroke="var(--border)"
              strokeWidth="1"
              strokeDasharray={f === 1 ? '' : '3 4'}
            />
          );
        })}

        <path d={area} fill={`url(#fill-${id})`} />
        <path
          d={path}
          fill="none"
          stroke={HERITAGE}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 2000,
            strokeDashoffset: 2000,
            animation: 'drawLine 1.4s cubic-bezier(0.22,1,0.36,1) forwards',
          }}
        />

        {coords.map((c, i) => (
          <g key={c.label}>
            <circle
              cx={c.x}
              cy={c.y}
              r={hover === i ? 6 : 3.5}
              fill={hover === i ? GOLD : 'var(--surface)'}
              stroke={hover === i ? 'var(--heritage)' : HERITAGE}
              strokeWidth="2"
              style={{ transition: 'r 0.18s ease, fill 0.18s ease' }}
            />
            <rect
              x={c.x - 16}
              y={padY}
              width={32}
              height={H - padY * 2}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: 'pointer' }}
            />
            {i % labelEvery === 0 ? (
              <text
                x={c.x}
                y={H - 2}
                textAnchor="middle"
                style={{ fontSize: 10, fill: 'var(--ink-55)', fontWeight: 700 }}
              >
                {c.label}
              </text>
            ) : null}
          </g>
        ))}

        {hover !== null ? (
          <g transform={`translate(${coords[hover].x},${coords[hover].y - 14})`}>
            <rect
              x={-32}
              y={-24}
              width={64}
              height={22}
              rx={6}
              fill="var(--heritage)"
              style={{ filter: 'drop-shadow(0 4px 10px rgba(107,16,41,0.25))' }}
            />
            <text
              x={0}
              y={-9}
              textAnchor="middle"
              style={{ fontSize: 11, fill: 'var(--on-heritage)', fontWeight: 700 }}
            >
              {coords[hover].value}
              {valueSuffix}
            </text>
          </g>
        ) : null}
      </svg>
      <div className="flex justify-between text-micro font-bold mt-1" style={{ color: 'var(--ink-55)' }}>
        <span>min {min}</span>
        <span>max {max}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ donut */

export function DonutChart({
  slices,
  size = 190,
  centerLabel,
  centerValue,
}: {
  slices: { label: string; value: number }[];
  size?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const R = size / 2;
  const stroke = size * 0.17;
  const r = R - stroke / 2 - 2;
  const circ = 2 * Math.PI * r;

  // heritage → gold ramp, so every slice stays inside the palette
  const tone = (i: number) => {
    const steps = ['var(--heritage)', 'var(--heritage-warm)', 'var(--ink-70)', 'var(--gold-ink)', 'var(--gold)', 'var(--gold-40)'];
    return steps[i % steps.length];
  };

  let offset = 0;
  return (
    <div className="flex flex-wrap items-center gap-5 justify-center">
      <svg width={size} height={size} role="img" aria-label={centerLabel ?? 'Distribution'}>
        <g transform={`rotate(-90 ${R} ${R})`}>
          {slices.map((s, i) => {
            const frac = s.value / total;
            const dash = frac * circ;
            const el = (
              <circle
                key={s.label}
                cx={R}
                cy={R}
                r={r}
                fill="none"
                stroke={tone(i)}
                strokeWidth={hover === i ? stroke + 5 : stroke}
                strokeDasharray={`${dash} ${circ - dash}`}
                strokeDashoffset={-offset}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                style={{
                  transition: 'stroke-width 0.22s ease',
                  cursor: 'pointer',
                  animation: `donutIn 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 70}ms both`,
                }}
              />
            );
            offset += dash;
            return el;
          })}
        </g>
        <text
          x={R}
          y={R - 4}
          textAnchor="middle"
          style={{ fontSize: 22, fontWeight: 700, fill: 'var(--ink-100)' }}
        >
          {hover !== null ? slices[hover].value : centerValue}
        </text>
        <text
          x={R}
          y={R + 15}
          textAnchor="middle"
          style={{ fontSize: 10, fontWeight: 700, fill: 'var(--ink-55)', letterSpacing: '0.06em' }}
        >
          {(hover !== null ? slices[hover].label : centerLabel ?? '').toUpperCase().slice(0, 18)}
        </text>
      </svg>

      <div className="space-y-1.5 min-w-[150px]">
        {slices.map((s, i) => (
          <button
            key={s.label}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            className="flex items-center gap-2 w-full text-left rounded-[8px] px-1.5 py-1 transition-colors"
            style={{ background: hover === i ? 'var(--ink-05)' : 'transparent' }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ background: tone(i) }}
            />
            <span className="text-[12px] font-bold truncate flex-1" style={{ color: 'var(--ink-100)' }}>
              {s.label}
            </span>
            <span className="text-[11px] shrink-0" style={{ color: 'var(--ink-55)' }}>
              {Math.round((s.value / total) * 100)}%
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- bar column */

export function ColumnChart({
  bars,
  height = 180,
  suffix = '',
}: {
  bars: { label: string; value: number }[];
  height?: number;
  suffix?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...bars.map((b) => b.value), 1);

  return (
    <div className="w-full">
      <div className="flex items-end gap-1.5 sm:gap-2" style={{ height }}>
        {bars.map((b, i) => {
          const h = (b.value / max) * 100;
          const on = hover === i;
          return (
            <button
              key={b.label}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="flex-1 min-w-0 h-full flex flex-col justify-end items-center gap-1.5 group"
              aria-label={`${b.label}: ${b.value}${suffix}`}
            >
              <span
                className="text-[11px] font-bold transition-opacity"
                style={{ color: 'var(--ink-100)', opacity: on ? 1 : 0 }}
              >
                {b.value}
                {suffix}
              </span>
              <span
                className="w-full rounded-t-[5px]"
                style={{
                  height: `${h}%`,
                  minHeight: 3,
                  background: on
                    ? 'linear-gradient(180deg, var(--gold) 0%, var(--gold-80) 100%)'
                    : 'linear-gradient(180deg, var(--heritage) 0%, var(--heritage-warm) 100%)',
                  transition: 'background 0.25s ease, transform 0.25s ease',
                  transform: on ? 'scaleY(1.02)' : 'none',
                  transformOrigin: 'bottom',
                  animation: `growUp 0.75s cubic-bezier(0.22,1,0.36,1) ${i * 45}ms both`,
                }}
              />
            </button>
          );
        })}
      </div>
      <div className="flex gap-1.5 sm:gap-2 mt-2">
        {bars.map((b) => (
          <span
            key={b.label}
            className="flex-1 min-w-0 text-center text-micro font-bold truncate"
            style={{ color: 'var(--ink-55)' }}
            title={b.label}
          >
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}
