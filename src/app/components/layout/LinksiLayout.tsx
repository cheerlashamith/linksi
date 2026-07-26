import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../data/DataContext';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Crest } from '../ui/data';
import { Modal } from '../ui/overlay';
import CommandPalette from './CommandPalette';
import { compact } from '../../data/build';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Award,
  Building2,
  BarChart3,
  GraduationCap,
  Map,
  LogOut,
  Menu,
  X,
  Search,
  Bookmark,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  short: string;
  icon: React.ElementType;
}

/** Tabs per role. Badge counts are attached at render time from live data. */
export const NAV: Record<string, NavItem[]> = {
  student: [
    { id: 'overview', label: 'Overview', short: 'Home', icon: LayoutDashboard },
    { id: 'opportunities', label: 'Opportunities', short: 'Roles', icon: Briefcase },
    { id: 'referrals', label: 'Referral Paths', short: 'Refer', icon: Users },
    { id: 'skills', label: 'Skill Gaps', short: 'Skills', icon: Award },
    { id: 'network', label: 'Alumni Network', short: 'Alumni', icon: GraduationCap },
    { id: 'saved', label: 'Saved', short: 'Saved', icon: Bookmark },
  ],
  tpo: [
    { id: 'overview', label: 'Overview', short: 'Home', icon: LayoutDashboard },
    { id: 'employers', label: 'Employers', short: 'Firms', icon: Building2 },
    { id: 'talent', label: 'Talent Pool', short: 'Talent', icon: Users },
    { id: 'geography', label: 'Geography', short: 'Geo', icon: Map },
    { id: 'analytics', label: 'Analytics', short: 'Stats', icon: BarChart3 },
  ],
  hod: [
    { id: 'overview', label: 'Overview', short: 'Home', icon: LayoutDashboard },
    { id: 'cohorts', label: 'Cohort Outcomes', short: 'Cohorts', icon: BarChart3 },
    { id: 'departments', label: 'Departments', short: 'Depts', icon: GraduationCap },
    { id: 'curriculum', label: 'Curriculum Signal', short: 'Skills', icon: Award },
    { id: 'employers', label: 'Employer Pipeline', short: 'Firms', icon: Building2 },
  ],
};

export default function LinksiLayout({
  children,
  active,
  onChange,
}: {
  children: React.ReactNode;
  active: string;
  onChange: (id: string) => void;
}) {
  const { user, logout, switchProfile } = useAuth();
  const data = useData();
  const [drawer, setDrawer] = useState(false);
  const [palette, setPalette] = useState(false);
  const [firm, setFirm] = useState<string | null>(null);

  const role = user?.role ?? 'student';
  const nav = NAV[role] ?? NAV.student;

  // Cmd/Ctrl-K opens global search from anywhere
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const badges: Record<string, string> = {
    opportunities: compact(data.opportunities.length),
    referrals: compact(data.mentors.length),
    network: compact(data.networkSummary.alumni),
    employers: compact(data.recruiters.length),
    talent: compact(data.networkSummary.alumni),
    cohorts: String(data.batches.length),
    departments: String(data.departments.length),
  };

  const roleLabel =
    role === 'student'
      ? 'Student Portal'
      : role === 'tpo'
      ? 'TPO Command Center'
      : 'HOD Executive Suite';

  const sideStats =
    role === 'student'
      ? [
          { v: compact(data.opportunities.length), l: 'Openings' },
          { v: compact(data.mentors.length), l: 'Mentors' },
        ]
      : role === 'tpo'
      ? [
          { v: compact(data.recruiters.length), l: 'Employers' },
          { v: `${data.networkSummary.employedRate}%`, l: 'Employed' },
        ]
      : [
          { v: String(data.departments.length), l: 'Depts' },
          { v: String(data.batches.length), l: 'Batches' },
        ];

  const NavButton = ({ item, onNav }: { item: NavItem; onNav: () => void }) => {
    const Icon = item.icon;
    const isActive = active === item.id;
    const badge = badges[item.id];
    return (
      <button
        onClick={onNav}
        aria-current={isActive ? 'page' : undefined}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[11px] text-[13px] font-bold text-left transition-all duration-300"
        style={{
          background: isActive ? 'var(--heritage)' : 'transparent',
          color: isActive ? 'var(--on-heritage)' : 'var(--ink-70)',
          boxShadow: isActive ? 'var(--shadow-md)' : 'none',
          transform: isActive ? 'translateX(2px)' : 'none',
        }}
        onMouseEnter={(e) => {
          if (isActive) return;
          e.currentTarget.style.background = 'var(--ink-05)';
          e.currentTarget.style.color = 'var(--heritage)';
          e.currentTarget.style.transform = 'translateX(3px)';
        }}
        onMouseLeave={(e) => {
          if (isActive) return;
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = 'var(--ink-70)';
          e.currentTarget.style.transform = 'none';
        }}
      >
        <Icon size={17} className="shrink-0" style={{ color: isActive ? 'var(--gold)' : 'var(--ink-55)' }} />
        <span className="flex-1 truncate">{item.label}</span>
        {badge ? (
          <span
            className="text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0"
            style={{
              background: isActive ? 'var(--gold)' : 'var(--surface-sunk)',
              color: isActive ? 'var(--on-gold)' : 'var(--ink-70)',
              border: `1px solid ${isActive ? 'var(--gold)' : 'var(--border)'}`,
            }}
          >
            {badge}
          </span>
        ) : null}
      </button>
    );
  };

  const firmData = firm ? data.recruiters.find((c) => c.name === firm) : null;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--cream)' }}>
      <header
        className="h-[62px] sticky top-0 z-50"
        style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="h-full max-w-[1480px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              className="lg:hidden p-2 rounded-[10px]"
              style={{ border: '1px solid var(--border)', color: 'var(--heritage)' }}
              onClick={() => setDrawer(true)}
              aria-label="Open navigation"
            >
              <Menu size={17} />
            </button>

            <Crest label="L" size={34} />
            <div className="min-w-0 hidden sm:block">
              <div className="text-[16px] font-bold leading-none">Linksi</div>
              <div className="text-micro uppercase font-bold mt-1" style={{ color: 'var(--ink-55)' }}>
                Where expertise meets connectivity
              </div>
            </div>

            <div
              className="hidden xl:flex items-center gap-2 ml-3 pl-3"
              style={{ borderLeft: '1px solid var(--border)' }}
            >
              <Badge tone="solid">{role.toUpperCase()}</Badge>
              <span className="text-[13px] font-bold" style={{ color: 'var(--ink-70)' }}>
                {roleLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setPalette(true)}
              className="flex items-center gap-2 h-9 px-3 rounded-[10px] transition-all hover:-translate-y-0.5"
              style={{
                background: 'var(--surface-sunk)',
                border: '1px solid var(--border)',
                color: 'var(--ink-55)',
              }}
              aria-label="Search Linksi"
            >
              <Search size={14} />
              <span className="text-[12.5px] hidden md:inline">Search…</span>
              <kbd
                className="text-micro font-bold px-1.5 py-0.5 rounded-[5px] hidden md:inline"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                ⌘K
              </kbd>
            </button>

            <div className="hidden lg:flex items-center gap-2.5">
              <Crest label={user?.initials ?? '?'} size={32} tone="outline" />
              <div className="leading-tight max-w-[170px]">
                <div className="text-[13px] font-bold truncate">{user?.name}</div>
                <div className="text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                  {user?.title}
                </div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={logout} leftIcon={<LogOut size={14} />}>
              <span className="hidden sm:inline">Exit</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 w-full max-w-[1480px] mx-auto">
        <aside className="hidden lg:flex w-[248px] shrink-0 flex-col gap-3.5 p-4 sticky top-[62px] h-[calc(100vh-62px)] overflow-y-auto">
          <div
            className="rounded-[14px] p-4"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <div className="flex items-center gap-2.5 mb-3.5">
              <Crest label={user?.initials ?? '?'} size={38} />
              <div className="min-w-0">
                <div className="text-[13.5px] font-bold truncate">{user?.name}</div>
                <div className="text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                  {user?.title}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {sideStats.map((s) => (
                <div
                  key={s.l}
                  className="rounded-[10px] p-2 text-center hover-lift"
                  style={{ background: 'var(--surface-sunk)', border: '1px solid var(--border)' }}
                >
                  <div className="text-[15px] font-bold" style={{ color: 'var(--heritage)' }}>
                    {s.v}
                  </div>
                  <div className="text-micro uppercase" style={{ color: 'var(--ink-55)' }}>
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <nav
            className="rounded-[14px] p-2 flex flex-col gap-1"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            {nav.map((item) => (
              <NavButton key={item.id} item={item} onNav={() => onChange(item.id)} />
            ))}
          </nav>

          <div className="heritage-panel rounded-[14px] p-4 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <span className="live-dot" />
              <span className="text-[13px] font-bold">Live dataset</span>
            </div>
            <p className="text-[11.5px] leading-snug" style={{ color: 'var(--on-heritage-dim)' }}>
              {compact(data.networkSummary.alumni)} alumni · {data.networkSummary.companies} employers ·{' '}
              {data.networkSummary.locations} locations, counted from the institute's LinkedIn export.
            </p>
          </div>
        </aside>

        {drawer ? (
          <div className="lg:hidden fixed inset-0 z-[60] flex">
            <div
              className="flex-1 animate-fadeIn"
              style={{ background: 'rgba(74,11,28,0.45)', backdropFilter: 'blur(2px)' }}
              onClick={() => setDrawer(false)}
            />
            <div
              className="w-[280px] h-full overflow-y-auto p-4 flex flex-col gap-3 animate-slideIn"
              style={{ background: 'var(--cream)', borderLeft: '1px solid var(--border)' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Crest label="L" size={30} />
                  <span className="text-[15px] font-bold">Linksi</span>
                </div>
                <button
                  onClick={() => setDrawer(false)}
                  className="p-2 rounded-[10px]"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                  aria-label="Close navigation"
                >
                  <X size={15} />
                </button>
              </div>
              <nav
                className="rounded-[14px] p-2 flex flex-col gap-1"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                {nav.map((item) => (
                  <NavButton
                    key={item.id}
                    item={item}
                    onNav={() => {
                      onChange(item.id);
                      setDrawer(false);
                    }}
                  />
                ))}
              </nav>
            </div>
          </div>
        ) : null}

        <main className="flex-1 min-w-0 p-4 sm:p-5 lg:p-6 pb-24 lg:pb-6">{children}</main>
      </div>

      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 flex items-stretch justify-around px-1.5 py-1.5"
        style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}
      >
        {nav.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="flex flex-col items-center justify-center gap-1 px-2 py-1.5 rounded-[10px] min-w-[56px] transition-all duration-300"
              style={{
                background: isActive ? 'var(--heritage)' : 'transparent',
                color: isActive ? 'var(--on-heritage)' : 'var(--ink-55)',
              }}
            >
              <Icon size={17} style={{ color: isActive ? 'var(--gold)' : 'var(--ink-55)' }} />
              <span className="text-micro font-bold">{item.short}</span>
            </button>
          );
        })}
      </nav>

      <CommandPalette
        open={palette}
        onClose={() => setPalette(false)}
        role={role}
        onNavigate={onChange}
        onPickAlumni={(id) => {
          if (role === 'student') switchProfile(id);
          onChange(role === 'student' ? 'overview' : 'talent');
        }}
        onPickCompany={(name) => setFirm(name)}
      />

      {firmData ? (
        <Modal
          open
          onClose={() => setFirm(null)}
          title={firmData.name}
          subtitle={[firmData.industry, firmData.sizeBand && `${firmData.sizeBand} employees`]
            .filter(Boolean)
            .join(' · ')}
          icon={<Crest label={firmData.name.slice(0, 2).toUpperCase()} size={44} />}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {[
                { l: 'Alumni', v: firmData.alumni },
                { l: 'Tier', v: firmData.tier },
                { l: 'Cities', v: firmData.locations.length || '—' },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-[12px] border p-3 text-center"
                  style={{ background: 'var(--surface-sunk)', borderColor: 'var(--border)' }}
                >
                  <div className="text-[19px] font-bold">{s.v}</div>
                  <div className="text-micro uppercase mt-1" style={{ color: 'var(--ink-55)' }}>
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                Alumni working here
              </div>
              <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                {data.alumniByCompany(firmData.name).map((a) => (
                  <div key={a.id} className="flex items-center gap-2.5">
                    <Crest label={a.initials} size={30} tone="outline" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[12.5px] font-bold truncate">{a.name}</div>
                      <div className="text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                        {[a.title, a.batch && `Batch ${a.batch}`].filter(Boolean).join(' · ')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}
