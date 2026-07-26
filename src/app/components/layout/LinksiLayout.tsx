import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Crest } from '../ui/data';
import {
  networkSummary,
  opportunities,
  mentors,
  recruiters,
  departments,
  batches,
  compact,
} from '../../data/linkedin';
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
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  short: string;
  icon: React.ElementType;
  badge?: string;
}

/** Nav badges are live counts from the LinkedIn DB, never fixed strings. */
export const NAV: Record<string, NavItem[]> = {
  student: [
    { id: 'overview', label: 'Overview', short: 'Home', icon: LayoutDashboard },
    { id: 'opportunities', label: 'Opportunities', short: 'Roles', icon: Briefcase, badge: compact(opportunities.length) },
    { id: 'referrals', label: 'Referral Paths', short: 'Refer', icon: Users, badge: compact(mentors.length) },
    { id: 'skills', label: 'Skill Gaps', short: 'Skills', icon: Award },
    { id: 'network', label: 'Alumni Network', short: 'Alumni', icon: GraduationCap, badge: compact(networkSummary.alumni) },
  ],
  tpo: [
    { id: 'overview', label: 'Overview', short: 'Home', icon: LayoutDashboard },
    { id: 'employers', label: 'Employers', short: 'Firms', icon: Building2, badge: compact(recruiters.length) },
    { id: 'talent', label: 'Talent Pool', short: 'Talent', icon: Users, badge: compact(networkSummary.alumni) },
    { id: 'geography', label: 'Geography', short: 'Geo', icon: Map },
    { id: 'analytics', label: 'Analytics', short: 'Stats', icon: BarChart3 },
  ],
  hod: [
    { id: 'overview', label: 'Overview', short: 'Home', icon: LayoutDashboard },
    { id: 'cohorts', label: 'Cohort Outcomes', short: 'Cohorts', icon: BarChart3, badge: String(batches.length) },
    { id: 'departments', label: 'Departments', short: 'Depts', icon: GraduationCap, badge: String(departments.length) },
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
  const { user, logout } = useAuth();
  const [drawer, setDrawer] = useState(false);
  const role = user?.role ?? 'student';
  const nav = NAV[role] ?? NAV.student;

  const roleLabel =
    role === 'student' ? 'Student Portal' : role === 'tpo' ? 'TPO Command Center' : 'HOD Executive Suite';

  const sideStats =
    role === 'student'
      ? [
          { v: compact(opportunities.length), l: 'Openings' },
          { v: compact(mentors.length), l: 'Mentors' },
        ]
      : role === 'tpo'
      ? [
          { v: compact(recruiters.length), l: 'Employers' },
          { v: `${networkSummary.employedRate}%`, l: 'Employed' },
        ]
      : [
          { v: String(departments.length), l: 'Depts' },
          { v: String(batches.length), l: 'Batches' },
        ];

  const NavButton = ({ item, onNav }: { item: NavItem; onNav: () => void }) => {
    const Icon = item.icon;
    const isActive = active === item.id;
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
          if (!isActive) {
            e.currentTarget.style.background = 'var(--ink-05)';
            e.currentTarget.style.color = 'var(--heritage)';
            e.currentTarget.style.transform = 'translateX(3px)';
          }
        }}
        onMouseLeave={(e) => {
          if (!isActive) {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'var(--ink-70)';
            e.currentTarget.style.transform = 'none';
          }
        }}
      >
        <Icon size={17} className="shrink-0" style={{ color: isActive ? 'var(--gold)' : 'var(--ink-55)' }} />
        <span className="flex-1 truncate">{item.label}</span>
        {item.badge ? (
          <span
            className="text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0"
            style={{
              background: isActive ? 'var(--gold)' : 'var(--surface-sunk)',
              color: isActive ? 'var(--on-gold)' : 'var(--ink-70)',
              border: `1px solid ${isActive ? 'var(--gold)' : 'var(--border)'}`,
            }}
          >
            {item.badge}
          </span>
        ) : null}
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--cream)' }}>
      {/* ------------------------------------------------------------ header */}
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
              className="hidden md:flex items-center gap-2 ml-3 pl-3"
              style={{ borderLeft: '1px solid var(--border)' }}
            >
              <Badge tone="solid">{role.toUpperCase()}</Badge>
              <span className="text-[13px] font-bold" style={{ color: 'var(--ink-70)' }}>
                {roleLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Badge tone="gold" dot className="hidden sm:inline-flex" title="Counts read live from the LinkedIn export">
              {compact(networkSummary.alumni)} profiles
            </Badge>
            <div className="hidden md:flex items-center gap-2.5">
              <Crest label={user?.initials ?? '?'} size={32} tone="outline" />
              <div className="leading-tight max-w-[190px]">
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
        {/* ----------------------------------------------------- desktop nav */}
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
              {compact(networkSummary.alumni)} alumni · {networkSummary.companies} employers ·{' '}
              {networkSummary.locations} locations, counted from the institute's LinkedIn export.
            </p>
          </div>
        </aside>

        {/* -------------------------------------------------------- mobile nav */}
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

        {/* ------------------------------------------------------------ main */}
        <main className="flex-1 min-w-0 p-4 sm:p-5 lg:p-6 pb-24 lg:pb-6">{children}</main>
      </div>

      {/* ------------------------------------------------------ mobile tabbar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 flex items-stretch justify-around px-1.5 py-1.5"
        style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}
      >
        {nav.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="flex flex-col items-center justify-center gap-1 px-2 py-1.5 rounded-[10px] min-w-[58px] transition-all duration-300"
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
    </div>
  );
}
