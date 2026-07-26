import { useMemo, useState } from 'react';
import { Card, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Crest, Stat, Empty, SectionHead, RankRow } from '../ui/data';
import {
  recruiters,
  industries,
  locations,
  titles,
  seniority,
  functions,
  networkSummary,
  alumniByCompany,
  searchAlumni,
  batchOutcomes,
  skills as networkSkills,
  compact,
  pct,
} from '../../data/linkedin';
import type { Company } from '../../data/linkedin';
import { Search, ExternalLink, MapPin, X } from 'lucide-react';

type Tier = 'All' | 'Flagship' | 'Core' | 'Emerging';
const TIERS: Tier[] = ['All', 'Flagship', 'Core', 'Emerging'];

export default function TPODashboard({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (t: string) => void;
}) {
  const [tier, setTier] = useState<Tier>('All');
  const [query, setQuery] = useState('');
  const [firm, setFirm] = useState<Company | null>(null);
  const [talentQuery, setTalentQuery] = useState('');

  const filtered = useMemo(
    () =>
      recruiters.filter(
        (c) =>
          (tier === 'All' || c.tier === tier) &&
          (!query ||
            c.name.toLowerCase().includes(query.toLowerCase()) ||
            c.industry.toLowerCase().includes(query.toLowerCase()) ||
            c.locations.some((l) => l.toLowerCase().includes(query.toLowerCase())))
      ),
    [tier, query]
  );

  const talent = useMemo(() => searchAlumni(talentQuery, 60), [talentQuery]);

  const flagships = recruiters.filter((c) => c.tier === 'Flagship');
  const enterprise = recruiters.filter((c) => c.sizeRank >= 6);
  const topFirmReach = flagships.reduce((s, c) => s + c.alumni, 0);

  return (
    <div className="space-y-5">
      {/* -------------------------------------------------------------- hero */}
      <section
        className="rounded-[18px] p-5 sm:p-6 animate-fadeIn"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        <div className="flex flex-col lg:flex-row justify-between gap-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="solid">TPO</Badge>
              <Badge tone="gold" dot>
                Live from LinkedIn export
              </Badge>
            </div>
            <h1 className="text-[22px] sm:text-[26px] font-bold tracking-tight mt-2.5">
              Placement Command Center
            </h1>
            <p className="text-[13px] mt-1.5 max-w-[68ch] leading-relaxed" style={{ color: 'var(--ink-70)' }}>
              {compact(networkSummary.employed)} of {compact(networkSummary.alumni)} alumni have a
              current employer on record — a verified hiring footprint across{' '}
              {networkSummary.companies} organisations and {networkSummary.locations} cities to
              target for outreach.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2 shrink-0 stagger">
            <Stat label="Employers" value={compact(recruiters.length)} tone="heritage" />
            <Stat label="Employed" value={`${networkSummary.employedRate}%`} tone="gold" />
            <Stat label="Flagship" value={flagships.length} sub="10+ alumni" />
            <Stat label="Enterprise" value={enterprise.length} sub="10k+ staff" />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- overview */}
      {activeTab === 'overview' && (
        <div className="space-y-4 animate-fadeUp">
          <div className="grid lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2" interactive>
              <CardHeader>
                <CardTitle sub={`${flagships.length} employers hold 10+ alumni each — ${topFirmReach} placements between them.`}>
                  Deepest employer relationships
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => onTabChange('employers')}>
                  All employers
                </Button>
              </CardHeader>
              <div className="space-y-3.5">
                {recruiters.slice(0, 8).map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setFirm(c)}
                    className="w-full text-left hover-slide"
                    style={{ background: 'transparent' }}
                  >
                    <RankRow
                      label={c.name}
                      count={c.alumni}
                      max={recruiters[0]?.alumni ?? 1}
                      value={
                        <span className="inline-flex items-center gap-1.5">
                          {c.alumni}
                          <span className="slide-arrow">›</span>
                        </span>
                      }
                      index={i}
                    />
                  </button>
                ))}
              </div>
            </Card>

            <div className="space-y-4">
              <Card interactive>
                <CardHeader>
                  <CardTitle sub="Sectors the network actually places into.">Industry mix</CardTitle>
                </CardHeader>
                <div className="space-y-3">
                  {industries.slice(0, 6).map((ind, i) => (
                    <RankRow
                      key={ind.name}
                      label={ind.name}
                      count={ind.count}
                      max={industries[0].count}
                      tone="gold"
                      index={i}
                    />
                  ))}
                </div>
              </Card>

              <Card interactive>
                <CardHeader>
                  <CardTitle sub="Where alumni are based.">Top hiring cities</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => onTabChange('geography')}>
                    Map
                  </Button>
                </CardHeader>
                <div className="space-y-3">
                  {locations.slice(0, 5).map((l, i) => (
                    <RankRow key={l.name} label={l.name} count={l.count} max={locations[0].count} index={i} />
                  ))}
                </div>
              </Card>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle sub="Most common current job titles across the network — the roles to brief employers on.">
                Role demand
              </CardTitle>
            </CardHeader>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
              {titles.slice(0, 12).map((t, i) => (
                <RankRow key={t.name} label={t.name} count={t.count} max={titles[0].count} index={i} />
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* --------------------------------------------------------- employers */}
      {activeTab === 'employers' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Employer network"
            sub={`${recruiters.length} organisations employing alumni. Tier reflects alumni footprint and verified headcount.`}
          />
          <div className="flex flex-col sm:flex-row gap-2.5 justify-between">
            <div className="flex gap-1.5 flex-wrap">
              {TIERS.map((t) => {
                const on = tier === t;
                return (
                  <button
                    key={t}
                    onClick={() => setTier(t)}
                    className="px-3 py-1.5 rounded-full text-[12px] font-bold transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      background: on ? 'var(--heritage)' : 'var(--surface)',
                      color: on ? 'var(--on-heritage)' : 'var(--ink-70)',
                      border: `1px solid ${on ? 'var(--heritage)' : 'var(--border)'}`,
                    }}
                  >
                    {t}
                    {t !== 'All' ? ` · ${recruiters.filter((c) => c.tier === t).length}` : ''}
                  </button>
                );
              })}
            </div>
            <div className="relative w-full sm:w-[280px]">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--ink-40)' }}
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search employers…"
                className="pl-9"
                aria-label="Search employers"
              />
            </div>
          </div>

          {filtered.length ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {filtered.map((c) => (
                <Card key={c.name} interactive onClick={() => setFirm(c)}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex gap-2.5 min-w-0">
                      <Crest label={c.name.slice(0, 2).toUpperCase()} size={38} tone="outline" />
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-bold truncate" title={c.name}>
                          {c.name}
                        </div>
                        <div className="text-tiny truncate mt-0.5" style={{ color: 'var(--ink-55)' }}>
                          {c.industry || 'Industry not listed'}
                        </div>
                      </div>
                    </div>
                    <Badge tone={c.tier === 'Flagship' ? 'gold' : c.tier === 'Core' ? 'heritage' : 'outline'}>
                      {c.tier}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <Stat label="Alumni" value={c.alumni} />
                    <Stat label="Headcount" value={c.sizeBand || '—'} />
                  </div>
                  {c.locations.length ? (
                    <div className="text-tiny mt-2.5 flex items-center gap-1" style={{ color: 'var(--ink-55)' }}>
                      <MapPin size={11} /> {c.locations.slice(0, 2).join(' · ')}
                    </div>
                  ) : null}
                </Card>
              ))}
            </div>
          ) : (
            <Empty title="No employers match" hint="Clear the search or pick another tier." />
          )}
        </div>
      )}

      {/* ------------------------------------------------------------ talent */}
      {activeTab === 'talent' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Talent pool"
            sub={`All ${compact(networkSummary.alumni)} profiles, searchable by name, employer, role, city or skill.`}
            right={
              <div className="relative w-full sm:w-[300px]">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: 'var(--ink-40)' }}
                />
                <Input
                  value={talentQuery}
                  onChange={(e) => setTalentQuery(e.target.value)}
                  placeholder="Search talent…"
                  className="pl-9"
                  aria-label="Search talent"
                />
              </div>
            }
          />
          <Card padding="none" className="overflow-hidden">
            <div className="scroll-x">
              <table className="w-full min-w-[720px] text-[12.5px]">
                <thead>
                  <tr style={{ background: 'var(--surface-sunk)', borderBottom: '1px solid var(--border)' }}>
                    {['Alumnus', 'Current role', 'Employer', 'Location', 'Batch'].map((h) => (
                      <th
                        key={h}
                        className="text-left py-2.5 px-4 text-micro font-bold uppercase"
                        style={{ color: 'var(--ink-55)' }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {talent.map((a) => (
                    <tr
                      key={a.id}
                      className="transition-colors"
                      style={{ borderBottom: '1px solid var(--border-soft)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--ink-05)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Crest label={a.initials} size={30} tone="outline" />
                          <span className="font-bold truncate">{a.name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-4" style={{ color: 'var(--ink-70)' }}>
                        {a.title || '—'}
                      </td>
                      <td className="py-2.5 px-4 font-bold" style={{ color: 'var(--heritage)' }}>
                        {a.company || '—'}
                      </td>
                      <td className="py-2.5 px-4" style={{ color: 'var(--ink-70)' }}>
                        {a.location || '—'}
                      </td>
                      <td className="py-2.5 px-4">
                        {a.batch ? <Badge tone="outline">{a.batch}</Badge> : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          {!talent.length ? <Empty title="No profiles match that search" /> : null}
        </div>
      )}

      {/* --------------------------------------------------------- geography */}
      {activeTab === 'geography' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Geography"
            sub={`Alumni are spread across ${networkSummary.locations} recorded locations.`}
          />
          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle sub="By number of alumni currently based there.">Cities</CardTitle>
              </CardHeader>
              <div className="space-y-3">
                {locations.slice(0, 12).map((l, i) => (
                  <RankRow
                    key={l.name}
                    label={l.name}
                    count={l.count}
                    max={locations[0].count}
                    value={`${l.count} · ${pct(l.count, networkSummary.alumni)}%`}
                    index={i}
                  />
                ))}
              </div>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle sub="Job families alumni work in, from the export's function field.">
                  Function mix
                </CardTitle>
              </CardHeader>
              <div className="space-y-3">
                {functions.slice(0, 10).map((f, i) => (
                  <RankRow key={f.name} label={f.name} count={f.count} max={functions[0].count} tone="gold" index={i} />
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------- analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead title="Analytics" sub="Every figure counted directly from the LinkedIn export." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 stagger">
            <Stat label="Alumni tracked" value={compact(networkSummary.alumni)} tone="heritage" />
            <Stat label="With employer" value={compact(networkSummary.employed)} sub={`${networkSummary.employedRate}%`} tone="gold" />
            <Stat label="Distinct skills" value={compact(networkSummary.skills)} />
            <Stat label="Industries" value={networkSummary.industries} />
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle sub="Share of each graduating cohort with an employer on record.">
                  Cohort employment
                </CardTitle>
              </CardHeader>
              <div className="space-y-3">
                {batchOutcomes.slice(0, 10).map((b, i) => (
                  <RankRow
                    key={b.year}
                    label={b.year}
                    count={b.rate}
                    max={100}
                    value={`${b.rate}% · ${b.placed}/${b.total}`}
                    index={i}
                  />
                ))}
              </div>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle sub="Seniority reached by alumni currently in work.">Seniority mix</CardTitle>
              </CardHeader>
              <div className="space-y-3">
                {seniority.map((s, i) => (
                  <RankRow
                    key={s.name}
                    label={s.name.charAt(0).toUpperCase() + s.name.slice(1)}
                    count={s.count}
                    max={seniority[0].count}
                    tone="gold"
                    index={i}
                  />
                ))}
              </div>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle sub="Skills most frequently listed across the network.">Skill supply</CardTitle>
            </CardHeader>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
              {networkSkills.slice(0, 15).map((s, i) => (
                <RankRow key={s.name} label={s.name} count={s.count} max={networkSkills[0].count} index={i} />
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* -------------------------------------------------------- firm modal */}
      {firm ? (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-5 animate-fadeIn"
          style={{ background: 'rgba(74,11,28,0.5)', backdropFilter: 'blur(3px)' }}
          onClick={() => setFirm(null)}
        >
          <div
            className="w-full sm:max-w-[560px] max-h-[88vh] overflow-y-auto rounded-t-[20px] sm:rounded-[18px] p-5 sm:p-6 animate-scaleIn"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3 min-w-0">
                <Crest label={firm.name.slice(0, 2).toUpperCase()} size={46} />
                <div className="min-w-0">
                  <h3 className="text-[17px] font-bold leading-tight">{firm.name}</h3>
                  <p className="text-[12.5px] mt-0.5" style={{ color: 'var(--ink-55)' }}>
                    {[firm.industry, firm.sizeBand && `${firm.sizeBand} employees`].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setFirm(null)}
                className="p-2 rounded-[10px] shrink-0"
                style={{ border: '1px solid var(--border)' }}
                aria-label="Close"
              >
                <X size={15} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <Stat label="Alumni" value={firm.alumni} tone="heritage" />
              <Stat label="Tier" value={firm.tier} tone="gold" />
              <Stat label="Cities" value={firm.locations.length || '—'} />
            </div>

            {firm.titles.length ? (
              <div className="mt-5">
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Roles held by alumni
                </div>
                <div className="space-y-2.5">
                  {firm.titles.map((t, i) => (
                    <RankRow key={t.name} label={t.name} count={t.count} max={firm.titles[0].count} index={i} />
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-5">
              <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                Alumni working here
              </div>
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {alumniByCompany(firm.name)
                  .slice(0, 20)
                  .map((a) => (
                    <div key={a.id} className="flex items-center gap-2.5">
                      <Crest label={a.initials} size={30} tone="outline" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[12.5px] font-bold truncate">{a.name}</div>
                        <div className="text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                          {[a.title, a.batch && `Batch ${a.batch}`].filter(Boolean).join(' · ')}
                        </div>
                      </div>
                      {a.linkedin ? (
                        <a
                          href={`https://linkedin.com/in/${a.linkedin}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 p-1.5 rounded-[8px] transition-transform hover:scale-110"
                          style={{ border: '1px solid var(--border)', color: 'var(--heritage)' }}
                          aria-label={`Open ${a.name} on LinkedIn`}
                        >
                          <ExternalLink size={12} />
                        </a>
                      ) : null}
                    </div>
                  ))}
              </div>
            </div>

            {firm.linkedin || firm.website ? (
              <div className="grid grid-cols-2 gap-2 mt-5">
                {firm.website ? (
                  <a
                    href={`https://${firm.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn h-10 px-4 text-[13px]"
                    style={{ background: 'var(--surface)', color: 'var(--heritage)', borderColor: 'var(--border)' }}
                  >
                    Website
                  </a>
                ) : null}
                {firm.linkedin ? (
                  <a
                    href={`https://${firm.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-shimmer h-10 px-4 text-[13px]"
                    style={{ background: 'var(--heritage)', color: 'var(--on-heritage)', borderColor: 'var(--heritage)' }}
                  >
                    <ExternalLink size={14} /> LinkedIn
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
