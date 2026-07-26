import { useMemo, useState } from 'react';
import { Card, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Crest, Stat, Empty, SectionHead, RankRow, Meter, Chips } from '../ui/data';
import { useData } from '../../data/DataContext';
import { compact, pct, departmentOf } from '../../data/build';
import { TrendChart, DonutChart, ColumnChart } from '../ui/chart';
import { TrendingUp, TrendingDown, Minus, Users, Award } from 'lucide-react';

export default function HODDashboard({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (t: string) => void;
}) {
  const data = useData();
  const {
    departments,
    batchOutcomes,
    majors,
    skills: networkSkills,
    seniority,
    functions,
    industries,
    recruiters,
    networkSummary,
  } = data;
  const [dept, setDept] = useState<string>(departments[0]?.short ?? '');

  /** Recent cohorts, most-recent first — the ones a HOD is accountable for. */
  const recent = useMemo(() => batchOutcomes.filter((b) => Number(b.year) >= 2016), []);
  const decade = useMemo(() => batchOutcomes.slice(0, 10), []);

  const totalRecent = recent.reduce((s, b) => s + b.total, 0);
  const placedRecent = recent.reduce((s, b) => s + b.placed, 0);
  const recentRate = pct(placedRecent, totalRecent);

  /** Direction of travel: last three cohorts vs the three before them. */
  const trend = useMemo(() => {
    const sorted = [...batchOutcomes].sort((a, b) => Number(b.year) - Number(a.year));
    const latest = sorted.slice(0, 3);
    const prior = sorted.slice(3, 6);
    const avg = (rows: typeof sorted) =>
      rows.length ? rows.reduce((s, r) => s + r.rate, 0) / rows.length : 0;
    const delta = Math.round((avg(latest) - avg(prior)) * 10) / 10;
    return { delta, latest, prior };
  }, []);

  const trendPoints = useMemo(
    () =>
      [...batchOutcomes]
        .filter((b) => Number(b.year) >= 2012 && Number(b.year) <= 2024)
        .sort((a, b) => Number(a.year) - Number(b.year))
        .map((b) => ({ label: b.year.slice(2), value: b.rate })),
    [batchOutcomes]
  );

  const strongestBatch = [...batchOutcomes].sort((a, b) => b.rate - a.rate || b.total - a.total)[0];
  const largestBatch = [...batchOutcomes].sort((a, b) => b.total - a.total)[0];

  const deptMajors = useMemo(
    () => majors.filter((m) => departmentOf(m.name)?.short === dept),
    [dept]
  );

  const seniorShare = useMemo(() => {
    const total = seniority.reduce((s, x) => s + x.count, 0);
    const senior = seniority
      .filter((s) => ['senior', 'manager', 'director', 'vp', 'c-level'].includes(s.name.toLowerCase()))
      .reduce((s, x) => s + x.count, 0);
    return pct(senior, total);
  }, []);

  const TrendIcon = trend.delta > 0.5 ? TrendingUp : trend.delta < -0.5 ? TrendingDown : Minus;

  return (
    <div className="space-y-5">
      {/* -------------------------------------------------------------- hero */}
      <section
        className="rounded-[18px] p-5 sm:p-6 animate-fadeIn"
        style={{
          background: 'linear-gradient(135deg, var(--surface) 0%, var(--surface-sunk) 100%)',
          border: '1px solid var(--border)',
        }}
      >
        <div className="flex flex-col lg:flex-row justify-between gap-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="solid">HOD</Badge>
              <Badge tone="gold" dot>
                {networkSummary.batchesTracked} batches tracked
              </Badge>
            </div>
            <h1 className="text-[22px] sm:text-[26px] font-bold tracking-tight mt-2.5">
              Departmental Executive Suite
            </h1>
            <p className="text-[13px] mt-1.5 max-w-[70ch] leading-relaxed" style={{ color: 'var(--ink-70)' }}>
              Outcomes for {compact(networkSummary.alumni)} graduates. Cohorts from 2016 onward show{' '}
              <strong style={{ color: 'var(--ink-100)' }}>{recentRate}%</strong> with a verified
              employer, and {seniorShare}% of working alumni have reached senior level or above.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2 shrink-0 stagger">
            <Stat label="Employed" value={`${networkSummary.employedRate}%`} tone="heritage" />
            <Stat label="Senior+" value={`${seniorShare}%`} tone="gold" />
            <Stat label="Employers" value={compact(recruiters.length)} />
            <Stat label="Graduates" value={compact(networkSummary.alumni)} />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- overview */}
      {activeTab === 'overview' && (
        <div className="space-y-4 animate-fadeUp">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 stagger">
            <Card padding="md" style={{ borderLeft: '3px solid var(--heritage)' }} interactive>
              <div className="flex items-start justify-between">
                <span
                  className="w-8 h-8 rounded-[9px] flex items-center justify-center"
                  style={{ background: 'var(--ink-08)', color: 'var(--heritage)' }}
                >
                  <Users size={15} />
                </span>
                <Badge tone="heritage">{recent.length} cohorts</Badge>
              </div>
              <div className="text-[21px] font-bold mt-3 leading-none">{compact(totalRecent)}</div>
              <div className="text-micro uppercase font-bold mt-1.5" style={{ color: 'var(--ink-55)' }}>
                Graduates since 2016
              </div>
            </Card>

            <Card padding="md" style={{ borderLeft: '3px solid var(--gold)' }} interactive>
              <div className="flex items-start justify-between">
                <span
                  className="w-8 h-8 rounded-[9px] flex items-center justify-center"
                  style={{ background: 'var(--gold-12)', color: 'var(--gold-ink)' }}
                >
                  <Award size={15} />
                </span>
                <Badge tone="gold">Best</Badge>
              </div>
              <div className="text-[21px] font-bold mt-3 leading-none">
                {strongestBatch ? `${strongestBatch.rate}%` : '—'}
              </div>
              <div className="text-micro uppercase font-bold mt-1.5" style={{ color: 'var(--ink-55)' }}>
                Batch of {strongestBatch?.year} · strongest
              </div>
            </Card>

            <Card padding="md" style={{ borderLeft: '3px solid var(--border-strong)' }} interactive>
              <div className="flex items-start justify-between">
                <span
                  className="w-8 h-8 rounded-[9px] flex items-center justify-center"
                  style={{ background: 'var(--surface-sunk)', color: 'var(--ink-70)' }}
                >
                  <TrendIcon size={15} />
                </span>
                <Badge tone={trend.delta >= 0 ? 'gold' : 'heritage'}>
                  {trend.delta > 0 ? '+' : ''}
                  {trend.delta} pts
                </Badge>
              </div>
              <div className="text-[21px] font-bold mt-3 leading-none">
                {trend.latest[0] ? `${trend.latest[0].rate}%` : '—'}
              </div>
              <div className="text-micro uppercase font-bold mt-1.5" style={{ color: 'var(--ink-55)' }}>
                Latest cohort vs prior 3
              </div>
            </Card>

            <Card padding="md" style={{ borderLeft: '3px solid var(--heritage)' }} interactive>
              <div className="flex items-start justify-between">
                <span
                  className="w-8 h-8 rounded-[9px] flex items-center justify-center"
                  style={{ background: 'var(--ink-08)', color: 'var(--heritage)' }}
                >
                  <Users size={15} />
                </span>
                <Badge tone="outline">Peak</Badge>
              </div>
              <div className="text-[21px] font-bold mt-3 leading-none">{largestBatch?.total ?? '—'}</div>
              <div className="text-micro uppercase font-bold mt-1.5" style={{ color: 'var(--ink-55)' }}>
                Largest cohort · {largestBatch?.year}
              </div>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle sub="Employment rate by graduating year. The recent dip is reporting lag — newer alumni have had less time to register a role.">
                Outcome trend
              </CardTitle>
              <Badge tone="gold">{trendPoints.length} cohorts</Badge>
            </CardHeader>
            <TrendChart points={trendPoints} valueSuffix="%" labelEvery={2} />
          </Card>

          <div className="grid lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2" interactive>
              <CardHeader>
                <CardTitle sub="Share of each graduating cohort with a current employer on record.">
                  Cohort outcomes
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => onTabChange('cohorts')}>
                  All cohorts
                </Button>
              </CardHeader>
              <div className="space-y-3">
                {decade.map((b, i) => (
                  <RankRow
                    key={b.year}
                    label={b.year}
                    count={b.rate}
                    max={100}
                    value={`${b.rate}% · ${b.placed}/${b.total}`}
                    tone={b.rate >= recentRate ? 'gold' : 'heritage'}
                    index={i}
                  />
                ))}
              </div>
              <div
                className="mt-5 rounded-[12px] p-3.5"
                style={{ background: 'var(--ink-05)', border: '1px solid var(--ink-12)' }}
              >
                <div className="text-micro font-bold uppercase" style={{ color: 'var(--heritage)' }}>
                  Reading this chart
                </div>
                <p className="text-[12.5px] mt-1.5 leading-snug" style={{ color: 'var(--ink-70)' }}>
                  Recent cohorts trail older ones because alumni who graduated last year have had
                  less time to register a role on LinkedIn — the dip is reporting lag, not
                  necessarily an outcomes drop.
                </p>
              </div>
            </Card>

            <div className="space-y-4">
              <Card interactive>
                <CardHeader>
                  <CardTitle sub="Graduates by discipline in the export.">Department split</CardTitle>
                </CardHeader>
                <DonutChart
                  slices={departments.map((d) => ({ label: d.short, value: d.majors }))}
                  size={168}
                  centerLabel="departments"
                  centerValue={String(departments.length)}
                />
              </Card>
              <Card interactive>
                <CardHeader>
                  <CardTitle sub="Career stage reached across the network.">Seniority reached</CardTitle>
                </CardHeader>
                <div className="space-y-3">
                  {seniority.slice(0, 5).map((s, i) => (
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
          </div>
        </div>
      )}

      {/* ----------------------------------------------------------- cohorts */}
      {activeTab === 'cohorts' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Cohort outcomes"
            sub={`Every graduating batch on record, ${batchOutcomes[batchOutcomes.length - 1]?.year}–${batchOutcomes[0]?.year}.`}
          />
          <Card padding="none" className="overflow-hidden">
            <div className="scroll-x">
              <table className="w-full min-w-[620px] text-[12.5px]">
                <thead>
                  <tr style={{ background: 'var(--surface-sunk)', borderBottom: '1px solid var(--border)' }}>
                    {['Batch', 'Graduates', 'With employer', 'Rate', 'Distribution'].map((h) => (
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
                  {batchOutcomes.map((b, i) => (
                    <tr
                      key={b.year}
                      style={{ borderBottom: '1px solid var(--border-soft)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--ink-05)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td className="py-2.5 px-4 font-bold">{b.year}</td>
                      <td className="py-2.5 px-4" style={{ color: 'var(--ink-70)' }}>
                        {b.total}
                      </td>
                      <td className="py-2.5 px-4" style={{ color: 'var(--ink-70)' }}>
                        {b.placed}
                      </td>
                      <td className="py-2.5 px-4">
                        <Badge tone={b.rate >= recentRate ? 'gold' : 'outline'}>{b.rate}%</Badge>
                      </td>
                      <td className="py-2.5 px-4 min-w-[160px]">
                        <Meter value={b.rate} tone={b.rate >= recentRate ? 'gold' : 'heritage'} delay={i * 30} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* ------------------------------------------------------- departments */}
      {activeTab === 'departments' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Departments"
            sub="Disciplines grouped from the majors recorded on each alumnus's education history."
          />
          <div className="flex gap-1.5 flex-wrap">
            {departments.map((d) => {
              const on = dept === d.short;
              return (
                <button
                  key={d.short}
                  onClick={() => setDept(d.short)}
                  className="px-3 py-1.5 rounded-full text-[12px] font-bold transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: on ? 'var(--heritage)' : 'var(--surface)',
                    color: on ? 'var(--on-heritage)' : 'var(--ink-70)',
                    border: `1px solid ${on ? 'var(--heritage)' : 'var(--border)'}`,
                  }}
                >
                  {d.short} · {d.majors}
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle sub="Relative size of each discipline in the graduate body.">
                  All departments
                </CardTitle>
              </CardHeader>
              <div className="space-y-3">
                {departments.map((d, i) => (
                  <RankRow
                    key={d.short}
                    label={d.dept}
                    count={d.majors}
                    max={departments[0].majors}
                    value={`${d.share}%`}
                    tone={d.short === dept ? 'gold' : 'heritage'}
                    index={i}
                  />
                ))}
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle sub={`Exact major strings recorded for ${dept}.`}>
                  {departments.find((d) => d.short === dept)?.dept ?? dept}
                </CardTitle>
                <Badge tone="gold">{deptMajors.reduce((s, m) => s + m.count, 0)}</Badge>
              </CardHeader>
              {deptMajors.length ? (
                <div className="space-y-3">
                  {deptMajors.map((m, i) => (
                    <RankRow key={m.name} label={m.name} count={m.count} max={deptMajors[0].count} index={i} />
                  ))}
                </div>
              ) : (
                <Empty title="No majors recorded for this department" />
              )}
            </Card>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------- curriculum */}
      {activeTab === 'curriculum' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Curriculum signal"
            sub={`What ${compact(networkSummary.alumni)} graduates actually list as their skills — evidence for what the syllabus should weight.`}
          />
          <Card>
            <CardHeader>
              <CardTitle sub="The twelve skills the graduate body holds most — the evidence base for syllabus weighting.">
                Skill concentration
              </CardTitle>
            </CardHeader>
            <ColumnChart
              bars={networkSkills.slice(0, 12).map((s) => ({ label: s.name.slice(0, 8), value: s.count }))}
              height={200}
            />
          </Card>

          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle sub="Ranked by how many alumni list each skill.">Most-held skills</CardTitle>
                <Badge tone="heritage">{compact(networkSummary.skills)} total</Badge>
              </CardHeader>
              <div className="space-y-3">
                {networkSkills.slice(0, 16).map((s, i) => (
                  <RankRow
                    key={s.name}
                    label={s.name}
                    count={s.count}
                    max={networkSkills[0].count}
                    value={`${s.count} · ${pct(s.count, networkSummary.alumni)}%`}
                    index={i}
                  />
                ))}
              </div>
            </Card>
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle sub="Sectors graduates end up in.">Industry destinations</CardTitle>
                </CardHeader>
                <DonutChart
                  slices={industries.slice(0, 6).map((i) => ({ label: i.name, value: i.count }))}
                  size={168}
                  centerLabel="sectors"
                  centerValue={String(networkSummary.industries)}
                />
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle sub="Job families graduates move into.">Function mix</CardTitle>
                </CardHeader>
                <div className="space-y-3">
                  {functions.slice(0, 6).map((f, i) => (
                    <RankRow key={f.name} label={f.name} count={f.count} max={functions[0].count} index={i} />
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------- employers */}
      {activeTab === 'employers' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Employer pipeline"
            sub={`${recruiters.length} organisations employ graduates of this institute.`}
          />
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {recruiters.slice(0, 48).map((c) => (
              <Card key={c.name} interactive>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex gap-2.5 min-w-0">
                    <Crest label={c.name.slice(0, 2).toUpperCase()} size={36} tone="outline" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold truncate" title={c.name}>
                        {c.name}
                      </div>
                      <div className="text-tiny truncate mt-0.5" style={{ color: 'var(--ink-55)' }}>
                        {c.industry || 'Industry not listed'}
                      </div>
                    </div>
                  </div>
                  <Badge tone={c.tier === 'Flagship' ? 'gold' : 'outline'}>{c.alumni}</Badge>
                </div>
                {c.titles.length ? (
                  <div className="mt-3">
                    <Chips items={c.titles.slice(0, 3).map((t) => t.name)} max={3} />
                  </div>
                ) : null}
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
