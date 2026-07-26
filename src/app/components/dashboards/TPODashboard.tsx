import { useMemo, useState } from 'react';
import { Card, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Crest, Stat, Empty, SectionHead, RankRow, Toolbar, Meter } from '../ui/data';
import { Modal, useToast } from '../ui/overlay';
import { TrendChart, DonutChart, ColumnChart } from '../ui/chart';
import { useData } from '../../data/DataContext';
import { compact, pct } from '../../data/build';
import type { Company, Alumni } from '../../data/schema';
import { useDebounced, usePaged, usePersistentSet } from '../../hooks';
import { Search, ExternalLink, MapPin, Download, Star, StarOff } from 'lucide-react';

type Tier = 'All' | 'Flagship' | 'Core' | 'Emerging';
const TIERS: Tier[] = ['All', 'Flagship', 'Core', 'Emerging'];
type Sort = 'alumni' | 'name' | 'size';

export default function TPODashboard({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (t: string) => void;
}) {
  const data = useData();
  const toast = useToast();
  const shortlist = usePersistentSet('linksi.tpo.shortlist');

  const [tier, setTier] = useState<Tier>('All');
  const [rawQuery, setRawQuery] = useState('');
  const [sort, setSort] = useState<Sort>('alumni');
  const [firm, setFirm] = useState<Company | null>(null);
  const [rawTalent, setRawTalent] = useState('');
  const [person, setPerson] = useState<Alumni | null>(null);

  const query = useDebounced(rawQuery, 180);
  const talentQuery = useDebounced(rawTalent, 180);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = data.recruiters.filter(
      (c) => (tier === 'All' || c.tier === tier) && (!term || c.name.toLowerCase().includes(term) ||
        c.industry.toLowerCase().includes(term) ||
        c.locations.some((l) => l.toLowerCase().includes(term)))
    );
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'size') list = [...list].sort((a, b) => b.sizeRank - a.sizeRank || b.alumni - a.alumni);
    return list;
  }, [data, tier, query, sort]);

  const firmPage = usePaged(filtered, 24);

  const talent = useMemo(() => data.searchAlumni(talentQuery, 400), [data, talentQuery]);
  const talentPage = usePaged(talent, 40);

  const flagships = data.recruiters.filter((c) => c.tier === 'Flagship');
  const enterprise = data.recruiters.filter((c) => c.sizeRank >= 6);
  const topFirmReach = flagships.reduce((s, c) => s + c.alumni, 0);

  const cohortTrend = useMemo(
    () =>
      [...data.batchOutcomes]
        .filter((b) => Number(b.year) >= 2012 && Number(b.year) <= 2024)
        .sort((a, b) => Number(a.year) - Number(b.year))
        .map((b) => ({ label: b.year.slice(2), value: b.rate })),
    [data]
  );

  const shortlisted = data.recruiters.filter((c) => shortlist.has(c.name));

  /** CSV export of whatever the user is currently looking at. */
  const exportCsv = () => {
    const rows = [
      ['Employer', 'Alumni', 'Industry', 'Headcount', 'Tier', 'Locations', 'LinkedIn'],
      ...filtered.map((c) => [
        c.name,
        String(c.alumni),
        c.industry,
        c.sizeBand,
        c.tier,
        c.locations.join(' / '),
        c.linkedin,
      ]),
    ];
    const csv = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `linksi-employers-${tier.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast(`Exported ${filtered.length} employers`, 'gold');
  };

  return (
    <div className="space-y-5">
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
              {compact(data.networkSummary.employed)} of {compact(data.networkSummary.alumni)} alumni have a
              current employer on record — a verified hiring footprint across {data.networkSummary.companies}{' '}
              organisations and {data.networkSummary.locations} cities to target for outreach.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2 shrink-0 stagger">
            <Stat label="Employers" value={compact(data.recruiters.length)} tone="heritage" />
            <Stat label="Employed" value={`${data.networkSummary.employedRate}%`} tone="gold" />
            <Stat label="Flagship" value={flagships.length} sub="10+ alumni" />
            <Stat label="Enterprise" value={enterprise.length} sub="10k+ staff" />
          </div>
        </div>
      </section>

      {activeTab === 'overview' && (
        <div className="space-y-4 animate-fadeUp">
          <Card>
            <CardHeader>
              <CardTitle sub="Share of each graduating cohort with an employer on record. Recent years trail because alumni need time to register a role.">
                Placement trend by cohort
              </CardTitle>
              <Badge tone="gold">2012–2024</Badge>
            </CardHeader>
            <TrendChart points={cohortTrend} valueSuffix="%" labelEvery={2} />
          </Card>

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
                {data.recruiters.slice(0, 8).map((c, i) => (
                  <button key={c.name} onClick={() => setFirm(c)} className="w-full text-left hover-slide">
                    <RankRow
                      label={c.name}
                      count={c.alumni}
                      max={data.recruiters[0]?.alumni ?? 1}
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

            <Card>
              <CardHeader>
                <CardTitle sub="Sectors the network places into.">Industry mix</CardTitle>
              </CardHeader>
              <DonutChart
                slices={data.industries.slice(0, 6).map((i) => ({ label: i.name, value: i.count }))}
                centerLabel="sectors"
                centerValue={String(data.networkSummary.industries)}
              />
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle sub="Where alumni are based.">Top hiring cities</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => onTabChange('geography')}>
                  Map
                </Button>
              </CardHeader>
              <ColumnChart
                bars={data.locations.slice(0, 8).map((l) => ({ label: l.name.slice(0, 8), value: l.count }))}
              />
            </Card>
            <Card>
              <CardHeader>
                <CardTitle sub="Most common current job titles — the roles to brief employers on.">
                  Role demand
                </CardTitle>
              </CardHeader>
              <div className="space-y-3">
                {data.titles.slice(0, 8).map((t, i) => (
                  <RankRow key={t.name} label={t.name} count={t.count} max={data.titles[0].count} index={i} />
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'employers' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Employer network"
            sub={`${data.recruiters.length} hiring organisations. Tier reflects alumni footprint and verified headcount; universities are excluded as they are places of study.`}
            right={
              <div className="flex gap-2">
                <Badge tone="gold">{shortlist.size} shortlisted</Badge>
                <Button variant="ghost" size="sm" onClick={exportCsv} leftIcon={<Download size={13} />}>
                  CSV
                </Button>
              </div>
            }
          />
          <Toolbar>
            <div className="relative flex-1 min-w-[200px]">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--ink-40)' }}
              />
              <Input
                value={rawQuery}
                onChange={(e) => setRawQuery(e.target.value)}
                placeholder="Search employers, industries, cities…"
                className="pl-9"
                aria-label="Search employers"
              />
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {TIERS.map((t) => (
                <Pill key={t} on={tier === t} onClick={() => setTier(t)}>
                  {t}
                  {t !== 'All' ? ` · ${data.recruiters.filter((c) => c.tier === t).length}` : ''}
                </Pill>
              ))}
            </div>
            <div className="flex gap-1.5">
              {(['alumni', 'size', 'name'] as Sort[]).map((s) => (
                <Pill key={s} on={sort === s} onClick={() => setSort(s)}>
                  {s === 'alumni' ? 'Most alumni' : s === 'size' ? 'Largest' : 'A–Z'}
                </Pill>
              ))}
            </div>
          </Toolbar>

          <p className="text-[12.5px]" style={{ color: 'var(--ink-55)' }}>
            {firmPage.total} employer{firmPage.total === 1 ? '' : 's'} · showing {firmPage.visible.length}
          </p>

          {firmPage.total ? (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {firmPage.visible.map((c) => (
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
              {firmPage.hasMore ? (
                <Button variant="ghost" block onClick={firmPage.more}>
                  Load {Math.min(24, firmPage.remaining)} more · {firmPage.remaining} remaining
                </Button>
              ) : null}
            </>
          ) : (
            <Empty title="No employers match" hint="Clear the search or pick another tier." />
          )}

          {shortlisted.length ? (
            <Card>
              <CardHeader>
                <CardTitle sub="Kept on this device for your next outreach round.">
                  Outreach shortlist
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => { shortlist.clear(); toast('Shortlist cleared'); }}>
                  Clear
                </Button>
              </CardHeader>
              <div className="flex flex-wrap gap-2">
                {shortlisted.map((c) => (
                  <button key={c.name} onClick={() => setFirm(c)} className="badge" style={{ background: 'var(--gold-12)', color: 'var(--gold-ink)', borderColor: 'var(--gold-40)' }}>
                    {c.name} · {c.alumni}
                  </button>
                ))}
              </div>
            </Card>
          ) : null}
        </div>
      )}

      {activeTab === 'talent' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Talent pool"
            sub={`All ${compact(data.networkSummary.alumni)} profiles, searchable by name, employer, role, city or skill.`}
            right={
              <div className="relative w-full sm:w-[300px]">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: 'var(--ink-40)' }}
                />
                <Input
                  value={rawTalent}
                  onChange={(e) => setRawTalent(e.target.value)}
                  placeholder="Search talent…"
                  className="pl-9"
                  aria-label="Search talent"
                />
              </div>
            }
          />
          <p className="text-[12.5px]" style={{ color: 'var(--ink-55)' }}>
            {talent.length} profile{talent.length === 1 ? '' : 's'} · showing {talentPage.visible.length}
          </p>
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
                  {talentPage.visible.map((a) => (
                    <tr
                      key={a.id}
                      onClick={() => setPerson(a)}
                      className="cursor-pointer transition-colors"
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
                      <td className="py-2.5 px-4">{a.batch ? <Badge tone="outline">{a.batch}</Badge> : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          {talentPage.hasMore ? (
            <Button variant="ghost" block onClick={talentPage.more}>
              Load {Math.min(40, talentPage.remaining)} more · {talentPage.remaining} remaining
            </Button>
          ) : null}
          {!talent.length ? <Empty title="No profiles match that search" /> : null}
        </div>
      )}

      {activeTab === 'geography' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Geography"
            sub={`Alumni are spread across ${data.networkSummary.locations} recorded locations.`}
          />
          <Card>
            <CardHeader>
              <CardTitle sub="Top cities by number of alumni currently based there.">City concentration</CardTitle>
            </CardHeader>
            <ColumnChart
              bars={data.locations.slice(0, 12).map((l) => ({ label: l.name.slice(0, 9), value: l.count }))}
              height={210}
            />
          </Card>
          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle sub="Full ranking with share of the network.">All cities</CardTitle>
              </CardHeader>
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {data.locations.slice(0, 30).map((l, i) => (
                  <RankRow
                    key={l.name}
                    label={l.name}
                    count={l.count}
                    max={data.locations[0].count}
                    value={`${l.count} · ${pct(l.count, data.networkSummary.alumni)}%`}
                    index={i}
                  />
                ))}
              </div>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle sub="Job families alumni work in.">Function mix</CardTitle>
              </CardHeader>
              <DonutChart
                slices={data.functions.slice(0, 6).map((f) => ({ label: f.name, value: f.count }))}
                centerLabel="functions"
                centerValue={String(data.functions.length)}
              />
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead title="Analytics" sub="Every figure counted directly from the LinkedIn export." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 stagger">
            <Stat label="Alumni tracked" value={compact(data.networkSummary.alumni)} tone="heritage" />
            <Stat
              label="With employer"
              value={compact(data.networkSummary.employed)}
              sub={`${data.networkSummary.employedRate}%`}
              tone="gold"
            />
            <Stat label="Distinct skills" value={compact(data.networkSummary.skills)} />
            <Stat label="Industries" value={data.networkSummary.industries} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle sub="Employment rate per graduating cohort.">Cohort employment trend</CardTitle>
            </CardHeader>
            <TrendChart points={cohortTrend} valueSuffix="%" labelEvery={2} />
          </Card>

          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle sub="Seniority reached by alumni currently in work.">Seniority mix</CardTitle>
              </CardHeader>
              <DonutChart
                slices={data.seniority.slice(0, 6).map((s) => ({
                  label: s.name.charAt(0).toUpperCase() + s.name.slice(1),
                  value: s.count,
                }))}
                centerLabel="in work"
                centerValue={compact(data.networkSummary.employed)}
              />
            </Card>
            <Card>
              <CardHeader>
                <CardTitle sub="Skills most frequently listed across the network.">Skill supply</CardTitle>
              </CardHeader>
              <div className="space-y-3 max-h-[330px] overflow-y-auto pr-1">
                {data.skills.slice(0, 20).map((s, i) => (
                  <RankRow key={s.name} label={s.name} count={s.count} max={data.skills[0].count} index={i} />
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------------- modals */}
      <Modal
        open={Boolean(firm)}
        onClose={() => setFirm(null)}
        title={firm?.name ?? ''}
        subtitle={[firm?.industry, firm?.sizeBand && `${firm.sizeBand} employees`].filter(Boolean).join(' · ')}
        icon={<Crest label={(firm?.name ?? '').slice(0, 2).toUpperCase()} size={44} />}
        footer={
          firm ? (
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={shortlist.has(firm.name) ? 'gold' : 'ghost'}
                onClick={() => {
                  const on = shortlist.toggle(firm.name);
                  toast(on ? `Shortlisted ${firm.name}` : `Removed ${firm.name}`, 'gold');
                }}
                leftIcon={shortlist.has(firm.name) ? <StarOff size={14} /> : <Star size={14} />}
              >
                {shortlist.has(firm.name) ? 'Shortlisted' : 'Shortlist'}
              </Button>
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
              ) : (
                <Button variant="heritage" disabled>
                  No page on file
                </Button>
              )}
            </div>
          ) : null
        }
      >
        {firm ? (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-2">
              <Stat label="Alumni" value={firm.alumni} tone="heritage" />
              <Stat label="Tier" value={firm.tier} tone="gold" />
              <Stat label="Cities" value={firm.locations.length || '—'} />
            </div>

            {firm.titles.length ? (
              <div>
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

            {firm.seniority.length ? (
              <div>
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Seniority spread
                </div>
                <div className="space-y-2">
                  {firm.seniority.map((s) => (
                    <div key={s.name}>
                      <div className="flex justify-between text-[12px] mb-1">
                        <span className="font-bold capitalize">{s.name}</span>
                        <span style={{ color: 'var(--ink-55)' }}>{s.count}</span>
                      </div>
                      <Meter value={(s.count / firm.seniority[0].count) * 100} tone="gold" />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div>
              <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                Alumni working here
              </div>
              <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
                {data.alumniByCompany(firm.name).map((a) => (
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
          </div>
        ) : null}
      </Modal>

      <Modal
        open={Boolean(person)}
        onClose={() => setPerson(null)}
        title={person?.name ?? ''}
        subtitle={[person?.title, person?.company].filter(Boolean).join(' · ')}
        icon={<Crest label={person?.initials ?? '?'} size={44} />}
        footer={
          person?.linkedin ? (
            <a
              href={`https://linkedin.com/in/${person.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-shimmer h-10 px-4 text-[13px] w-full"
              style={{ background: 'var(--heritage)', color: 'var(--on-heritage)', borderColor: 'var(--heritage)' }}
            >
              <ExternalLink size={14} /> Open LinkedIn profile
            </a>
          ) : null
        }
      >
        {person ? (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-2">
              <Stat label="Batch" value={person.batch || '—'} tone="heritage" />
              <Stat label="Seniority" value={person.seniority || '—'} tone="gold" />
              <Stat label="Skills" value={person.skills.length} />
            </div>
            {person.location ? (
              <div className="text-[12.5px] flex items-center gap-1.5" style={{ color: 'var(--ink-70)' }}>
                <MapPin size={13} /> {person.location}
              </div>
            ) : null}
            {person.skills.length ? (
              <div>
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Skills
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {person.skills.map((s) => (
                    <Badge key={s} tone="outline">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

function Pill({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className="px-3 py-1.5 rounded-full text-[12px] font-bold transition-all duration-300 hover:-translate-y-0.5 shrink-0"
      style={{
        background: on ? 'var(--heritage)' : 'var(--surface)',
        color: on ? 'var(--on-heritage)' : 'var(--ink-70)',
        border: `1px solid ${on ? 'var(--heritage)' : 'var(--border)'}`,
      }}
    >
      {children}
    </button>
  );
}
