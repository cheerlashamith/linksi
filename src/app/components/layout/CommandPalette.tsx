import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, CornerDownLeft, Building2, User, ArrowRight } from 'lucide-react';
import { useData } from '../../data/DataContext';
import { useDebounced, useModal } from '../../hooks';
import { Crest } from '../ui/data';
import { NAV } from './LinksiLayout';

export interface PaletteResult {
  kind: 'alumni' | 'company' | 'nav';
  id: string;
  title: string;
  sub: string;
  initials: string;
}

/**
 * Global search across the whole dataset — 1,563 alumni, 854 employers and
 * every dashboard tab — reachable from anywhere with Cmd/Ctrl-K.
 */
export default function CommandPalette({
  open,
  onClose,
  role,
  onNavigate,
  onPickAlumni,
  onPickCompany,
}: {
  open: boolean;
  onClose: () => void;
  role: string;
  onNavigate: (tab: string) => void;
  onPickAlumni: (id: string) => void;
  onPickCompany: (name: string) => void;
}) {
  const data = useData();
  const ref = useModal(open, onClose);
  const inputRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState('');
  const [cursor, setCursor] = useState(0);
  const query = useDebounced(q, 120);

  useEffect(() => {
    if (open) {
      setQ('');
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo<PaletteResult[]>(() => {
    const term = query.trim().toLowerCase();
    const tabs = (NAV[role] ?? NAV.student)
      .filter((t) => !term || t.label.toLowerCase().includes(term))
      .map<PaletteResult>((t) => ({
        kind: 'nav',
        id: t.id,
        title: t.label,
        sub: 'Go to section',
        initials: '→',
      }));

    if (!term) return tabs;

    const companies = data.recruiters
      .filter((c) => c.search.includes(term))
      .slice(0, 6)
      .map<PaletteResult>((c) => ({
        kind: 'company',
        id: c.name,
        title: c.name,
        sub: `${c.alumni} alumni · ${c.industry || 'Industry not listed'}`,
        initials: c.name.slice(0, 2).toUpperCase(),
      }));

    const people = data
      .searchAlumni(term, 6)
      .map<PaletteResult>((a) => ({
        kind: 'alumni',
        id: a.id,
        title: a.name,
        sub: [a.title, a.company].filter(Boolean).join(' · ') || 'No current role listed',
        initials: a.initials,
      }));

    return [...tabs.slice(0, 3), ...companies, ...people];
  }, [query, data, role]);

  useEffect(() => setCursor(0), [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor((c) => Math.min(c + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor((c) => Math.max(c - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const r = results[cursor];
        if (r) pick(r);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, results, cursor]);

  const pick = (r: PaletteResult) => {
    if (r.kind === 'nav') onNavigate(r.id);
    else if (r.kind === 'company') onPickCompany(r.id);
    else onPickAlumni(r.id);
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-start justify-center pt-[12vh] px-4 animate-fadeIn"
      style={{ background: 'rgba(74,11,28,0.5)', backdropFilter: 'blur(4px)' }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-[580px] rounded-[18px] overflow-hidden animate-scaleIn"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div className="flex items-center gap-3 px-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <Search size={17} style={{ color: 'var(--ink-55)' }} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search alumni, employers, sections…"
            className="flex-1 h-[54px] bg-transparent outline-none text-[14px]"
            style={{ border: 'none', color: 'var(--ink-100)' }}
            aria-label="Search"
          />
          <kbd
            className="text-micro font-bold px-1.5 py-1 rounded-[6px] hidden sm:block"
            style={{ background: 'var(--surface-sunk)', border: '1px solid var(--border)', color: 'var(--ink-55)' }}
          >
            ESC
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {results.length ? (
            results.map((r, i) => (
              <button
                key={`${r.kind}-${r.id}`}
                onMouseEnter={() => setCursor(i)}
                onClick={() => pick(r)}
                className="w-full flex items-center gap-3 px-2.5 py-2.5 rounded-[11px] text-left transition-colors"
                style={{ background: cursor === i ? 'var(--ink-05)' : 'transparent' }}
              >
                {r.kind === 'nav' ? (
                  <span
                    className="w-8 h-8 rounded-[9px] flex items-center justify-center shrink-0"
                    style={{ background: 'var(--surface-sunk)', color: 'var(--heritage)' }}
                  >
                    <ArrowRight size={14} />
                  </span>
                ) : (
                  <Crest label={r.initials} size={32} tone={r.kind === 'company' ? 'outline' : 'heritage'} />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-bold truncate">{r.title}</span>
                  <span className="block text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                    {r.sub}
                  </span>
                </span>
                <span className="shrink-0 flex items-center gap-1.5">
                  {r.kind === 'company' ? (
                    <Building2 size={13} style={{ color: 'var(--ink-40)' }} />
                  ) : r.kind === 'alumni' ? (
                    <User size={13} style={{ color: 'var(--ink-40)' }} />
                  ) : null}
                  {cursor === i ? (
                    <CornerDownLeft size={13} style={{ color: 'var(--heritage)' }} />
                  ) : null}
                </span>
              </button>
            ))
          ) : (
            <div className="px-3 py-8 text-center text-[13px]" style={{ color: 'var(--ink-55)' }}>
              Nothing matches “{q}”.
            </div>
          )}
        </div>

        <div
          className="px-4 py-2.5 flex items-center justify-between text-micro font-bold"
          style={{ borderTop: '1px solid var(--border)', color: 'var(--ink-55)' }}
        >
          <span>↑↓ navigate · ↵ open</span>
          <span>
            {data.networkSummary.alumni} alumni · {data.recruiters.length} employers
          </span>
        </div>
      </div>
    </div>
  );
}
