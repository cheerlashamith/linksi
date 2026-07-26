import { useMemo, useState } from 'react';
import { Card, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Crest, Meter, Stat, Chips, Empty, SectionHead, RankRow, Toolbar } from '../ui/data';
import { Modal, useToast } from '../ui/overlay';
import { DonutChart } from '../ui/chart';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../data/DataContext';
import { compact, pct } from '../../data/build';
import type { Alumni, MatchedOpportunity } from '../../data/schema';
import { useDebounced, usePaged, usePersistentSet } from '../../hooks';
import {
  Search,
  MapPin,
  ExternalLink,
  Users,
  Target,
  TrendingUp,
  Bookmark,
  BookmarkCheck,
  Sparkles,
} from 'lucide-react';

type SortKey = 'match' | 'alumni' | 'name';

export default function StudentDashboard({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (t: string) => void;
}) {
  const { user, switchProfile } = useAuth();
  const data = useData();
  const toast = useToast();
  const saved = usePersistentSet('linksi.saved.opportunities');

  const me = user?.profile;
  const mySkills = me?.skills ?? [];

  const [detail, setDetail] = useState<MatchedOpportunity | null>(null);
  const [person, setPerson] = useState<Alumni | null>(null);
  const [rawQuery, setRawQuery] = useState('');
  const [oppQuery, setOppQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('match');
  const [onlyReferable, setOnlyReferable] = useState(false);

  const query = useDebounced(rawQuery, 180);
  const opps = useDebounced(oppQuery, 180);

  const matches = useMemo(() => data.matchesFor(mySkills, 400), [data, mySkills]);
  const gaps = useMemo(() => data.skillGapFor(mySkills, 16), [data, mySkills]);
  const missing = gaps.filter((g) => !g.has);
  const coverage = gaps.length ? pct(gaps.filter((g) => g.has).length, gaps.length) : 0;

  const filteredOpps = useMemo(() => {
    const term = opps.trim().toLowerCase();
    let list = matches.filter((m) => !term || m.search.includes(term));
    if (onlyReferable) list = list.filter((m) => m.alumniCount > 0);
    if (sort === 'alumni') list = [...list].sort((a, b) => b.alumniCount - a.alumniCount);
    else if (sort === 'name') list = [...list].sort((a, b) => a.company.localeCompare(b.company));
    return list;
  }, [matches, opps, sort, onlyReferable]);

  const paged = usePaged(filteredOpps, 24);

  const localMentors = useMemo(
    () =>
      me?.location
        ? data.mentors.filter((m) => m.location === me.location)
        : data.mentors,
    [data, me?.location]
  );
  const mentorPage = usePaged(localMentors.length ? localMentors : data.mentors, 24);

  const results = useMemo(() => data.searchAlumni(query, 300), [data, query]);
  const resultPage = usePaged(results, 30);

  const savedOpps = useMemo(() => matches.filter((m) => saved.has(m.id)), [matches, saved]);

  if (!me) return <Empty title="No profile loaded" />;

  const topMatch = matches[0];

  const toggleSave = (op: MatchedOpportunity) => {
    const nowSaved = saved.toggle(op.id);
    toast(nowSaved ? `Saved ${op.company}` : `Removed ${op.company}`, nowSaved ? 'gold' : 'heritage');
  };

  const peers = person ? data.peersOf(person, 6) : [];

  return (
    <div className="space-y-5">
      {/* ------------------------------------------------------------- hero */}
      <section className="heritage-panel rounded-[18px] p-5 sm:p-7 relative overflow-hidden animate-fadeIn">
        <div
          className="absolute -top-28 -right-16 w-[280px] h-[280px] rounded-full animate-float"
          style={{ background: 'rgba(201,162,39,0.16)', filter: 'blur(52px)' }}
          aria-hidden
        />
        <div className="relative flex flex-col lg:flex-row gap-5 justify-between">
          <div className="flex gap-4 min-w-0">
            <Crest label={me.initials} size={58} tone="gold" />
            <div className="min-w-0">
              <h1 className="text-[22px] sm:text-[26px] font-bold leading-tight tracking-tight">{me.name}</h1>
              <p className="text-[13px] mt-1.5" style={{ color: 'var(--on-heritage-dim)' }}>
                {[me.title, me.batch && `Batch of ${me.batch}`, me.location].filter(Boolean).join(' · ')}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {me.linkedin ? (
                  <a
                    href={`https://linkedin.com/in/${me.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 transition-transform hover:scale-105"
                    style={{ background: 'var(--gold)', color: 'var(--on-gold)' }}
                  >
                    <ExternalLink size={11} /> LinkedIn profile
                  </a>
                ) : null}
                {me.skills.slice(0, 4).map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(251,246,241,0.10)', border: '1px solid rgba(251,246,241,0.18)' }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 lg:max-w-[440px] w-full lg:w-auto shrink-0 stagger">
            {[
              { l: 'Openings', v: compact(data.opportunities.length) },
              { l: 'Best match', v: topMatch ? `${topMatch.match}%` : '—' },
              { l: 'Saved', v: String(saved.size) },
              { l: 'Skill fit', v: `${coverage}%` },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-[12px] p-3 text-center hover-lift"
                style={{ background: 'rgba(251,246,241,0.10)', border: '1px solid rgba(251,246,241,0.16)' }}
              >
                <div className="text-[19px] font-bold leading-none">{s.v}</div>
                <div className="text-micro uppercase mt-1.5" style={{ color: 'var(--on-heritage-dim)' }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- overview */}
      {activeTab === 'overview' && (
        <div className="space-y-4 animate-fadeUp">
          <div className="grid lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2" interactive>
              <CardHeader>
                <CardTitle sub="Ranked by how much of each employer's real skill profile you already cover, weighted by demand across the network.">
                  Strongest matches for your profile
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => onTabChange('opportunities')}>
                  See all
                </Button>
              </CardHeader>
              <div className="grid sm:grid-cols-2 gap-3 stagger">
                {matches.slice(0, 4).map((op) => (
                  <OpportunityCard
                    key={op.id}
                    op={op}
                    onOpen={() => setDetail(op)}
                    saved={saved.has(op.id)}
                    onSave={() => toggleSave(op)}
                  />
                ))}
              </div>
            </Card>

            <div className="space-y-4">
              <Card interactive>
                <CardHeader>
                  <CardTitle sub={`${missing.length} of the top ${gaps.length} network skills are missing from your profile.`}>
                    Skill coverage
                  </CardTitle>
                  <Badge tone={coverage >= 50 ? 'gold' : 'heritage'}>{coverage}%</Badge>
                </CardHeader>
                <div className="space-y-2.5">
                  {gaps.slice(0, 5).map((g, i) => (
                    <div key={g.skill}>
                      <div className="flex justify-between gap-2 text-[12.5px] mb-1">
                        <span
                          className="truncate font-bold"
                          style={{ color: g.has ? 'var(--ink-100)' : 'var(--ink-55)' }}
                        >
                          {g.skill}
                        </span>
                        <span className="shrink-0" style={{ color: 'var(--ink-55)' }}>
                          {g.demand}
                        </span>
                      </div>
                      <Meter value={g.score} tone={g.has ? 'gold' : 'heritage'} delay={i * 60} />
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" block onClick={() => onTabChange('skills')}>
                    Full gap analysis
                  </Button>
                </div>
              </Card>

              <Card interactive>
                <CardHeader>
                  <CardTitle sub={me.location ? `Senior alumni in ${me.location}` : 'Senior alumni in the network'}>
                    Nearest referral paths
                  </CardTitle>
                </CardHeader>
                <div className="space-y-2">
                  {(localMentors.length ? localMentors : data.mentors).slice(0, 3).map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPerson(m)}
                      className="flex items-center gap-2.5 w-full text-left rounded-[10px] p-1.5 transition-colors hover:bg-[var(--ink-05)]"
                    >
                      <Crest label={m.initials} size={32} tone="outline" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12.5px] font-bold truncate">{m.name}</span>
                        <span className="block text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                          {[m.title, m.company].filter(Boolean).join(' · ')}
                        </span>
                      </span>
                    </button>
                  ))}
                  <Button variant="ghost" size="sm" block onClick={() => onTabChange('referrals')}>
                    Browse {compact(data.mentors.length)} mentors
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- opportunities */}
      {activeTab === 'opportunities' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Opportunities"
            sub={`${data.opportunities.length} hiring organisations in the alumni network, ranked against your skills. Universities and self-employment rows are excluded — they are not openings.`}
            right={<Badge tone="gold">{saved.size} saved</Badge>}
          />
          <Toolbar>
            <div className="relative flex-1 min-w-[200px]">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--ink-40)' }}
              />
              <Input
                value={oppQuery}
                onChange={(e) => setOppQuery(e.target.value)}
                placeholder="Search employers, skills, cities…"
                className="pl-9"
                aria-label="Search opportunities"
              />
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {(['match', 'alumni', 'name'] as SortKey[]).map((k) => (
                <Pill key={k} on={sort === k} onClick={() => setSort(k)}>
                  {k === 'match' ? 'Best match' : k === 'alumni' ? 'Most alumni' : 'A–Z'}
                </Pill>
              ))}
              <Pill on={onlyReferable} onClick={() => setOnlyReferable((v) => !v)}>
                Has referral
              </Pill>
            </div>
          </Toolbar>

          <p className="text-[12.5px]" style={{ color: 'var(--ink-55)' }}>
            {paged.total} employer{paged.total === 1 ? '' : 's'}
            {opps ? ` matching “${opps}”` : ''} · showing {paged.visible.length}
          </p>

          {paged.total ? (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {paged.visible.map((op) => (
                  <OpportunityCard
                    key={op.id}
                    op={op}
                    onOpen={() => setDetail(op)}
                    saved={saved.has(op.id)}
                    onSave={() => toggleSave(op)}
                    expanded
                  />
                ))}
              </div>
              {paged.hasMore ? (
                <Button variant="ghost" block onClick={paged.more}>
                  Load {Math.min(24, paged.remaining)} more · {paged.remaining} remaining
                </Button>
              ) : null}
            </>
          ) : (
            <Empty title="No employers match" hint="Try a different skill, city or clear the filters." />
          )}
        </div>
      )}

      {/* -------------------------------------------------------- referrals */}
      {activeTab === 'referrals' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Referral paths"
            sub={`${data.mentors.length} alumni at senior level or above with a reachable public profile${
              me.location && localMentors.length ? ` — ${localMentors.length} in ${me.location}` : ''
            }.`}
          />
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {mentorPage.visible.map((m) => (
              <Card key={m.id} interactive onClick={() => setPerson(m)}>
                <div className="flex gap-3">
                  <Crest label={m.initials} size={42} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-bold truncate">{m.name}</div>
                    <div className="text-[12px] font-bold truncate" style={{ color: 'var(--heritage)' }}>
                      {m.title || '—'}
                    </div>
                    <div className="text-tiny truncate mt-0.5" style={{ color: 'var(--ink-55)' }}>
                      {m.company}
                    </div>
                  </div>
                  <Badge tone="gold">{m.seniority}</Badge>
                </div>
                <div className="flex flex-wrap gap-2 mt-3 text-tiny" style={{ color: 'var(--ink-55)' }}>
                  {m.location ? (
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} />
                      {m.location}
                    </span>
                  ) : null}
                  {m.batch ? <span>Batch {m.batch}</span> : null}
                </div>
                {m.skills.length ? (
                  <div className="mt-3">
                    <Chips items={m.skills} max={3} />
                  </div>
                ) : null}
              </Card>
            ))}
          </div>
          {mentorPage.hasMore ? (
            <Button variant="ghost" block onClick={mentorPage.more}>
              Load {Math.min(24, mentorPage.remaining)} more · {mentorPage.remaining} remaining
            </Button>
          ) : null}
        </div>
      )}

      {/* ----------------------------------------------------------- skills */}
      {activeTab === 'skills' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Skill gaps"
            sub={`Your ${mySkills.length} listed skills against the ${compact(
              data.networkSummary.skills
            )} skills present across the alumni network.`}
          />
          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle sub="Most in-demand skills across the network, flagged against your profile.">
                  Where you stand
                </CardTitle>
                <Badge tone="gold">{coverage}% covered</Badge>
              </CardHeader>
              <div className="space-y-3">
                {gaps.map((g, i) => (
                  <div key={g.skill}>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <span className="text-[13px] font-bold truncate flex items-center gap-1.5">
                        {g.has ? <Target size={12} style={{ color: 'var(--gold)' }} /> : null}
                        <span style={{ color: g.has ? 'var(--ink-100)' : 'var(--ink-55)' }}>{g.skill}</span>
                      </span>
                      <span className="text-tiny shrink-0" style={{ color: 'var(--ink-55)' }}>
                        {g.demand} alumni · {g.employers} employers
                      </span>
                    </div>
                    <Meter value={g.score} tone={g.has ? 'gold' : 'heritage'} delay={i * 40} />
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle sub="On your profile, with how many alumni share each one.">Your skills</CardTitle>
                  <Badge tone="heritage">{mySkills.length}</Badge>
                </CardHeader>
                {mySkills.length ? (
                  <div className="space-y-3">
                    {[...mySkills]
                      .sort((a, b) => data.demandFor(b) - data.demandFor(a))
                      .map((s, i) => (
                        <RankRow
                          key={s}
                          label={s}
                          count={data.demandFor(s)}
                          max={data.skills[0]?.count ?? 1}
                          value={`${data.demandFor(s)}`}
                          tone="gold"
                          index={i}
                        />
                      ))}
                  </div>
                ) : (
                  <Empty title="No skills listed on this profile" hint="Switch profile from Alumni Network." />
                )}
              </Card>

              {missing.length ? (
                <Card>
                  <CardHeader>
                    <CardTitle sub="Learning any of these unlocks the most additional employers.">
                      Highest-leverage next skills
                    </CardTitle>
                    <Sparkles size={15} style={{ color: 'var(--gold)' }} />
                  </CardHeader>
                  <div className="space-y-2">
                    {missing.slice(0, 5).map((g) => (
                      <div
                        key={g.skill}
                        className="flex items-center justify-between gap-3 rounded-[10px] p-2.5"
                        style={{ background: 'var(--surface-sunk)', border: '1px solid var(--border)' }}
                      >
                        <span className="text-[12.5px] font-bold truncate">{g.skill}</span>
                        <Badge tone="gold">+{g.employers} employers</Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------------- network */}
      {activeTab === 'network' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Alumni network"
            sub={`Search all ${compact(data.networkSummary.alumni)} profiles by name, employer, role, city, industry or skill.`}
            right={
              <div className="relative w-full sm:w-[300px]">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: 'var(--ink-40)' }}
                />
                <Input
                  value={rawQuery}
                  onChange={(e) => setRawQuery(e.target.value)}
                  placeholder="Search alumni…"
                  className="pl-9"
                  aria-label="Search alumni"
                />
              </div>
            }
          />
          <p className="text-[12.5px]" style={{ color: 'var(--ink-55)' }}>
            {results.length}
            {query ? ` match${results.length === 1 ? '' : 'es'} for “${query}”` : ' profiles'} · select one to
            open their card.
          </p>
          {resultPage.total ? (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {resultPage.visible.map((a) => (
                  <Card key={a.id} interactive onClick={() => setPerson(a)}>
                    <div className="flex gap-3">
                      <Crest label={a.initials} size={38} tone={a.id === me.id ? 'gold' : 'outline'} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[13px] font-bold truncate">{a.name}</div>
                        <div className="text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                          {[a.title, a.company].filter(Boolean).join(' · ') || 'No current role listed'}
                        </div>
                      </div>
                      {a.id === me.id ? <Badge tone="gold">You</Badge> : null}
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2.5 text-tiny" style={{ color: 'var(--ink-55)' }}>
                      {a.location ? <span>{a.location}</span> : null}
                      {a.batch ? <span>· Batch {a.batch}</span> : null}
                    </div>
                  </Card>
                ))}
              </div>
              {resultPage.hasMore ? (
                <Button variant="ghost" block onClick={resultPage.more}>
                  Load {Math.min(30, resultPage.remaining)} more · {resultPage.remaining} remaining
                </Button>
              ) : null}
            </>
          ) : (
            <Empty title="No alumni match that search" hint="Try an employer, city or skill." />
          )}
        </div>
      )}

      {/* ------------------------------------------------------------ saved */}
      {activeTab === 'saved' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Saved opportunities"
            sub="Kept on this device — they survive a reload."
            right={
              saved.size ? (
                <Button variant="ghost" size="sm" onClick={() => { saved.clear(); toast('Cleared saved list'); }}>
                  Clear all
                </Button>
              ) : undefined
            }
          />
          {savedOpps.length ? (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {savedOpps.map((op) => (
                  <OpportunityCard
                    key={op.id}
                    op={op}
                    onOpen={() => setDetail(op)}
                    saved
                    onSave={() => toggleSave(op)}
                    expanded
                  />
                ))}
              </div>
              <Card>
                <CardHeader>
                  <CardTitle sub="Skills that appear across everything you've saved — your prep list.">
                    What your shortlist demands
                  </CardTitle>
                </CardHeader>
                <SavedSkills opps={savedOpps} mySkills={mySkills} />
              </Card>
            </>
          ) : (
            <Empty
              title="Nothing saved yet"
              hint="Save an employer from Opportunities and it will appear here."
            />
          )}
        </div>
      )}

      {/* ----------------------------------------------------------- modals */}
      <Modal
        open={Boolean(detail)}
        onClose={() => setDetail(null)}
        title={detail?.company ?? ''}
        subtitle={[detail?.industry, detail?.sizeBand && `${detail.sizeBand} employees`]
          .filter(Boolean)
          .join(' · ')}
        icon={<Crest label={(detail?.company ?? '').slice(0, 2).toUpperCase()} size={44} />}
        footer={
          detail ? (
            <div className="grid grid-cols-2 gap-2">
              <Button variant={saved.has(detail.id) ? 'gold' : 'ghost'} onClick={() => toggleSave(detail)}>
                {saved.has(detail.id) ? 'Saved' : 'Save'}
              </Button>
              {detail.linkedin ? (
                <a
                  href={`https://${detail.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-shimmer h-10 px-4 text-[13px]"
                  style={{
                    background: 'var(--heritage)',
                    color: 'var(--on-heritage)',
                    borderColor: 'var(--heritage)',
                  }}
                >
                  <ExternalLink size={14} /> Company page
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
        {detail ? (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-2">
              <Stat label="Match" value={`${detail.match}%`} tone="heritage" />
              <Stat label="Alumni here" value={detail.alumniCount} tone="gold" />
              <Stat label="Tier" value={detail.tier} />
            </div>

            <div
              className="rounded-[12px] p-3.5"
              style={{ background: 'var(--ink-05)', border: '1px solid var(--ink-12)' }}
            >
              <div className="text-micro font-bold uppercase mb-1.5" style={{ color: 'var(--heritage)' }}>
                Why this score
              </div>
              <ul className="space-y-1">
                {detail.reasons.map((r) => (
                  <li key={r} className="text-[12.5px] leading-snug" style={{ color: 'var(--ink-70)' }}>
                    · {r}
                  </li>
                ))}
              </ul>
            </div>

            {detail.openings.length ? (
              <div>
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Roles alumni hold here
                </div>
                <div className="space-y-2.5">
                  {detail.openings.map((t, i) => (
                    <RankRow
                      key={t.name}
                      label={t.name}
                      count={t.count}
                      max={detail.openings[0].count}
                      value={`${t.count}`}
                      index={i}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {detail.matchedSkills.length ? (
              <div>
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Skills you already share
                </div>
                <Chips items={detail.matchedSkills} tone="gold" />
              </div>
            ) : null}

            {detail.missingSkills.length ? (
              <div>
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Skills to build
                </div>
                <Chips items={detail.missingSkills} tone="outline" />
              </div>
            ) : null}

            <div>
              <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                Alumni who can refer you
              </div>
              <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                {data.alumniByCompany(detail.company).map((a) => (
                  <button
                    key={a.id}
                    onClick={() => {
                      setDetail(null);
                      setPerson(a);
                    }}
                    className="flex items-center gap-2.5 w-full text-left rounded-[10px] p-1.5 transition-colors hover:bg-[var(--ink-05)]"
                  >
                    <Crest label={a.initials} size={30} tone="outline" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-bold truncate">{a.name}</span>
                      <span className="block text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                        {[a.title, a.batch && `Batch ${a.batch}`].filter(Boolean).join(' · ')}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <p className="text-tiny leading-snug" style={{ color: 'var(--ink-55)' }}>
              Compensation is not present in LinkedIn data, so none is shown.
            </p>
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
          person ? (
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  switchProfile(person.id);
                  setPerson(null);
                  toast(`Viewing as ${person.name}`, 'gold');
                }}
              >
                View portal as them
              </Button>
              {person.linkedin ? (
                <a
                  href={`https://linkedin.com/in/${person.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-shimmer h-10 px-4 text-[13px]"
                  style={{
                    background: 'var(--heritage)',
                    color: 'var(--on-heritage)',
                    borderColor: 'var(--heritage)',
                  }}
                >
                  <ExternalLink size={14} /> LinkedIn
                </a>
              ) : (
                <Button variant="heritage" disabled>
                  No public profile
                </Button>
              )}
            </div>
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
            {person.location || person.industry ? (
              <div className="flex flex-wrap gap-3 text-[12.5px]" style={{ color: 'var(--ink-70)' }}>
                {person.location ? (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} /> {person.location}
                  </span>
                ) : null}
                {person.industry ? <span>{person.industry}</span> : null}
              </div>
            ) : null}
            {person.skills.length ? (
              <div>
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Skills · shared with you in gold
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {person.skills.map((s) => (
                    <Badge key={s} tone={mySkills.some((x) => x.toLowerCase() === s.toLowerCase()) ? 'gold' : 'outline'}>
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : null}
            {peers.length ? (
              <div>
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  {person.company ? `Also at ${person.company}` : 'Peers in the same city'}
                </div>
                <div className="space-y-2">
                  {peers.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPerson(p)}
                      className="flex items-center gap-2.5 w-full text-left rounded-[10px] p-1.5 transition-colors hover:bg-[var(--ink-05)]"
                    >
                      <Crest label={p.initials} size={28} tone="outline" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12.5px] font-bold truncate">{p.name}</span>
                        <span className="block text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                          {p.title || '—'}
                        </span>
                      </span>
                    </button>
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

/* -------------------------------------------------------------- fragments */

function Pill({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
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

function SavedSkills({ opps, mySkills }: { opps: MatchedOpportunity[]; mySkills: string[] }) {
  const tally = new Map<string, number>();
  for (const o of opps) for (const s of o.skills) tally.set(s, (tally.get(s) ?? 0) + 1);
  const rows = [...tally.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  const have = new Set(mySkills.map((s) => s.toLowerCase()));
  if (!rows.length) return <Empty title="No skill data for these employers" />;
  return (
    <DonutChart
      slices={rows.map(([name, count]) => ({ label: name, value: count }))}
      centerLabel="employers"
      centerValue={String(opps.length)}
      key={rows.map((r) => r[0]).join()}
      {...{ 'aria-hidden': have.size ? undefined : true }}
    />
  );
}

function OpportunityCard({
  op,
  onOpen,
  saved,
  onSave,
  expanded,
}: {
  op: MatchedOpportunity;
  onOpen: () => void;
  saved: boolean;
  onSave: () => void;
  expanded?: boolean;
}) {
  return (
    <Card interactive padding="md" className="flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <div className="flex gap-2.5 min-w-0">
          <Crest label={op.company.slice(0, 2).toUpperCase()} size={36} tone="outline" />
          <div className="min-w-0">
            <div className="text-[13.5px] font-bold leading-tight truncate" title={op.company}>
              {op.company}
            </div>
            <div className="text-tiny truncate mt-0.5" style={{ color: 'var(--ink-55)' }}>
              {op.industry || 'Industry not listed'}
            </div>
          </div>
        </div>
        <Badge tone={op.match >= 60 ? 'gold' : 'heritage'}>{op.match}%</Badge>
      </div>

      <div className="text-[12.5px] font-bold mt-2.5 truncate" style={{ color: 'var(--heritage)' }}>
        {op.role}
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-tiny" style={{ color: 'var(--ink-55)' }}>
        {op.locations[0] ? (
          <span className="inline-flex items-center gap-1">
            <MapPin size={11} />
            {op.locations[0]}
          </span>
        ) : null}
        <span className="inline-flex items-center gap-1">
          <Users size={11} />
          {op.alumniCount} alumni
        </span>
        {op.sizeBand ? (
          <span className="inline-flex items-center gap-1">
            <TrendingUp size={11} />
            {op.sizeBand}
          </span>
        ) : null}
      </div>

      {expanded && op.skills.length ? (
        <div className="mt-3">
          <Chips items={op.skills} max={3} />
        </div>
      ) : null}

      <div className="mt-3 pt-3 flex gap-2" style={{ borderTop: '1px solid var(--border)' }}>
        <Button variant="ghost" size="sm" className="flex-1" onClick={onOpen}>
          Details
        </Button>
        <Button
          variant={saved ? 'gold' : 'heritage'}
          size="sm"
          className="flex-1"
          onClick={onSave}
          leftIcon={saved ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
        >
          {saved ? 'Saved' : 'Save'}
        </Button>
      </div>
    </Card>
  );
}
