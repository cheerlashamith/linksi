import React, { useState } from 'react';
import { useAuth, type UserRole } from '../../contexts/AuthContext';
import { useData } from '../../data/DataContext';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Crest } from '../ui/data';
import { compact } from '../../data/build';
import { GraduationCap, Briefcase, LineChart, ArrowRight } from 'lucide-react';

const ROLES: { id: UserRole; label: string; blurb: string; icon: React.ElementType }[] = [
  {
    id: 'student',
    label: 'Student',
    blurb: 'Openings, alumni referral paths, skill gaps',
    icon: GraduationCap,
  },
  {
    id: 'tpo',
    label: 'Placement Officer',
    blurb: 'Employer network, outreach, hiring footprint',
    icon: Briefcase,
  },
  {
    id: 'hod',
    label: 'Head of Department',
    blurb: 'Cohort outcomes, curriculum signal, seniority',
    icon: LineChart,
  },
];

export default function LoginScreen() {
  const { login, loading, defaultStudent } = useAuth();
  const { networkSummary, companies, batches } = useData();
  const [role, setRole] = useState<UserRole>('student');
  const [pending, setPending] = useState<UserRole | null>(null);

  const submit = async (r: UserRole) => {
    setPending(r);
    await login(r);
    setPending(null);
  };

  const topEmployers = companies.filter((c) => !c.isAlmaMater).slice(0, 5);
  const swatches: [string, string][] = [
    ['#6B1029', 'Heritage'],
    ['#C9A227', 'Gold'],
    ['#FBF6F1', 'Cream'],
    ['#E7D2C0', 'Border'],
  ];

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6" style={{ background: 'var(--cream)' }}>
      <div className="w-full max-w-[1120px] grid lg:grid-cols-[1.05fr_0.95fr] gap-5 items-stretch">
        {/* ---------------------------------------------------------- brand */}
        <div className="heritage-panel rounded-[20px] p-7 sm:p-9 relative overflow-hidden flex flex-col justify-between min-h-[440px] animate-fadeIn">
          <div
            className="absolute -top-24 -right-20 w-[300px] h-[300px] rounded-full animate-float"
            style={{ background: 'rgba(201,162,39,0.18)', filter: 'blur(50px)' }}
            aria-hidden
          />

          <div className="relative">
            <div className="flex items-center gap-3">
              <Crest label="L" size={44} tone="gold" />
              <div>
                <div className="text-[20px] font-bold leading-none">Linksi</div>
                <div
                  className="text-micro uppercase font-bold mt-1.5"
                  style={{ color: 'var(--on-heritage-dim)' }}
                >
                  Where expertise meets connectivity
                </div>
              </div>
            </div>

            <h1 className="text-[30px] sm:text-[38px] font-bold leading-[1.08] tracking-tight mt-9">
              Placements, read
              <br />
              from the{' '}
              <span style={{ color: 'var(--gold)' }}>alumni network</span>
              <br />
              that already exists.
            </h1>

            <p
              className="text-[13.5px] leading-relaxed mt-4 max-w-[46ch]"
              style={{ color: 'var(--on-heritage-dim)' }}
            >
              Every number in this portal is counted from the institute's LinkedIn
              export — {compact(networkSummary.alumni)} alumni across{' '}
              {networkSummary.companies} employers, {networkSummary.batchesTracked} graduating
              batches. No sample rows, no placeholder companies.
            </p>

            <div className="grid grid-cols-3 gap-2.5 mt-8 stagger">
              {[
                { k: compact(networkSummary.alumni), l: 'Alumni' },
                { k: String(networkSummary.companies), l: 'Employers' },
                { k: String(networkSummary.locations), l: 'Locations' },
              ].map((i) => (
                <div
                  key={i.l}
                  className="rounded-[12px] p-3 text-center hover-lift"
                  style={{ background: 'rgba(251,246,241,0.10)', border: '1px solid rgba(251,246,241,0.16)' }}
                >
                  <div className="text-[20px] font-bold leading-none">{i.k}</div>
                  <div className="text-micro uppercase mt-1.5" style={{ color: 'var(--on-heritage-dim)' }}>
                    {i.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8">
            <div
              className="text-micro uppercase font-bold mb-2"
              style={{ color: 'var(--on-heritage-dim)' }}
            >
              Largest employers in the network
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topEmployers.map((c) => (
                <span
                  key={c.name}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                  style={{
                    background: 'rgba(251,246,241,0.10)',
                    border: '1px solid rgba(251,246,241,0.16)',
                    color: 'var(--on-heritage)',
                  }}
                >
                  {c.name} · {c.alumni}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 mt-5">
              {swatches.map(([hex, name]) => (
                <span
                  key={hex}
                  title={`${hex} ${name}`}
                  className="w-5 h-5 rounded-full"
                  style={{ background: hex, border: '1.5px solid rgba(251,246,241,0.3)' }}
                />
              ))}
              <span className="text-tiny ml-1" style={{ color: 'var(--on-heritage-dim)' }}>
                Four-colour heritage system · Libre Baskerville
              </span>
            </div>
          </div>
        </div>

        {/* ---------------------------------------------------------- roles */}
        <div
          className="linksi-card p-6 sm:p-8 flex flex-col justify-center animate-fadeUp"
          style={{ boxShadow: 'var(--shadow-lg)' }}
        >
          <div>
            <h2 className="text-[23px] font-bold">Choose your view</h2>
            <p className="text-[13px] mt-1.5" style={{ color: 'var(--ink-55)' }}>
              Three dashboards over one shared dataset.
            </p>
          </div>

          <div className="mt-6 space-y-2.5 stagger">
            {ROLES.map((r) => {
              const Icon = r.icon;
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  onDoubleClick={() => submit(r.id)}
                  aria-pressed={active}
                  className="w-full text-left rounded-[14px] p-4 flex items-center gap-3.5 hover-lift"
                  style={{
                    background: active ? 'var(--ink-05)' : 'var(--surface)',
                    border: `1.5px solid ${active ? 'var(--heritage)' : 'var(--border)'}`,
                  }}
                >
                  <span
                    className="w-10 h-10 rounded-[11px] flex items-center justify-center shrink-0"
                    style={{
                      background: active ? 'var(--heritage)' : 'var(--surface-sunk)',
                      color: active ? 'var(--gold)' : 'var(--heritage)',
                      border: '1px solid ' + (active ? 'var(--heritage)' : 'var(--border)'),
                    }}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-bold">{r.label}</span>
                    <span className="block text-[12px] mt-0.5" style={{ color: 'var(--ink-55)' }}>
                      {r.blurb}
                    </span>
                  </span>
                  {active ? <Badge tone="gold">Selected</Badge> : null}
                </button>
              );
            })}
          </div>

          <Button
            variant="heritage"
            size="lg"
            block
            className="mt-6"
            loading={loading && pending === role}
            rightIcon={<ArrowRight size={16} className="slide-arrow" />}
            onClick={() => submit(role)}
          >
            Enter as {ROLES.find((r) => r.id === role)?.label}
          </Button>

          {role === 'student' ? (
            <div
              className="mt-4 rounded-[12px] p-3.5"
              style={{ background: 'var(--gold-06)', border: '1px solid var(--gold-40)' }}
            >
              <div className="text-micro font-bold uppercase" style={{ color: 'var(--gold-ink)' }}>
                Signing in as a real profile
              </div>
              <div className="text-[12.5px] mt-1.5 leading-snug" style={{ color: 'var(--ink-70)' }}>
                <strong style={{ color: 'var(--ink-100)' }}>{defaultStudent.name}</strong>
                {defaultStudent.batch ? ` · Batch of ${defaultStudent.batch}` : ''}
                {defaultStudent.location ? ` · ${defaultStudent.location}` : ''} — drawn from the
                export. You can switch to any of the {compact(networkSummary.alumni)} profiles once
                inside.
              </div>
            </div>
          ) : (
            <div
              className="mt-4 rounded-[12px] p-3.5"
              style={{ background: 'var(--surface-sunk)', border: '1px solid var(--border)' }}
            >
              <div className="text-micro font-bold uppercase" style={{ color: 'var(--ink-70)' }}>
                Staff view
              </div>
              <div className="text-[12.5px] mt-1.5 leading-snug" style={{ color: 'var(--ink-70)' }}>
                A LinkedIn export records alumni, not institutional staff — so this signs you into
                the role, not a named person. Cohort data covers batches{' '}
                {batches[batches.length - 1]?.year}–{batches[0]?.year}.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
