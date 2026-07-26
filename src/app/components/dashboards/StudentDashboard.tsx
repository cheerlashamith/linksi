import { useMemo, useState } from 'react';
import { Card, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Crest, Meter, Stat, Chips, Empty, SectionHead, RankRow } from '../ui/data';
import { useAuth } from '../../contexts/AuthContext';
import {
  matchesFor,
  skillGapFor,
  mentors,
  searchAlumni,
  networkSummary,
  opportunities,
  skills as networkSkills,
  demandFor,
  compact,
  pct,
} from '../../data/linkedin';
import type { MatchedOpportunity } from '../../data/linkedin';
import { Search, MapPin, ExternalLink, Users, X, Target, TrendingUp } from 'lucide-react';

export default function StudentDashboard({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (t: string) => void;
}) {
  const { user, switchProfile } = useAuth();
  const me = user?.profile;
  const mySkills = me?.skills ?? [];

  const [detail, setDetail] = useState<MatchedOpportunity | null>(null);
  const [query, setQuery] = useState('');
  const [tracked, setTracked] = useState<Set<string>>(new Set());

  const matches = useMemo(() => matchesFor(mySkills, 40), [mySkills]);
  const gaps = useMemo(() => skillGapFor(mySkills, 12), [mySkills]);
  const missing = gaps.filter((g) => !g.has);

  /** Alumni who share this student's home city — the warmest referral path. */
  const localMentors = useMemo(
    () => mentors.filter((m) => me?.location && m.location === me.location).slice(0, 8),
    [me?.location]
  );

  const results = useMemo(() => searchAlumni(query, 48), [query]);

  const toggleTrack = (id: string) => {
    setTracked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  if (!me) return <Empty title="No profile loaded" />;

  const coverage = gaps.length ? pct(gaps.filter((g) => g.has).length, gaps.length) : 0;
  const topMatch = matches[0];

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
              <h1 className="text-[22px] sm:text-[26px] font-bold leading-tight tracking-tight">
                {me.name}
              </h1>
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
                {me.skills.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full"
                    style={{
                      background: 'rgba(251,246,241,0.10)',
                      border: '1px solid rgba(251,246,241,0.18)',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 lg:max-w-[440px] w-full lg:w-auto shrink-0 stagger">
            {[
              { l: 'Openings', v: compact(opportunities.length) },
              { l: 'Best match', v: topMatch ? `${topMatch.match}%` : '—' },
              { l: 'Mentors', v: compact(mentors.length) },
              { l: 'Skill fit', v: `${coverage}%` },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-[12px] p-3 text-center hover-lift"
                style={{
                  background: 'rgba(251,246,241,0.10)',
                  border: '1px solid rgba(251,246,241,0.16)',
                }}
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
        <div className="space-y-5 animate-fadeUp">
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
                  <OpportunityCard key={op.id} op={op} onOpen={() => setDetail(op)} />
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
                    <div key={g.skill} className="flex items-center gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: g.has ? 'var(--gold)' : 'var(--ink-20)' }}
                      />
                      <span className="flex-1 min-w-0">
                        <span className="flex justify-between gap-2 text-[12.5px]">
                          <span className="truncate font-bold" style={{ color: g.has ? 'var(--ink-100)' : 'var(--ink-55)' }}>
                            {g.skill}
                          </span>
                          <span className="shrink-0" style={{ color: 'var(--ink-55)' }}>
                            {g.demand}
                          </span>
                        </span>
                        <span className="block mt-1">
                          <Meter value={g.score} tone={g.has ? 'gold' : 'heritage'} delay={i * 60} />
                        </span>
                      </span>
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
                  {(localMentors.length ? localMentors : mentors).slice(0, 3).map((m) => (
                    <div key={m.id} className="flex items-center gap-2.5">
                      <Crest label={m.initials} size={32} tone="outline" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[12.5px] font-bold truncate">{m.name}</div>
                        <div className="text-tiny truncate" style={{ color: 'var(--ink-55)' }}>
                          {[m.title, m.company].filter(Boolean).join(' · ')}
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" block onClick={() => onTabChange('referrals')}>
                    Browse {compact(mentors.length)} mentors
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
            sub={`${opportunities.length} employers currently hiring alumni from this institute, ranked against your skills.`}
            right={<Badge tone="gold">{tracked.size} tracked</Badge>}
          />
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 stagger">
            {matches.map((op) => (
              <OpportunityCard
                key={op.id}
                op={op}
                onOpen={() => setDetail(op)}
                tracked={tracked.has(op.id)}
                onTrack={() => toggleTrack(op.id)}
                expanded
              />
            ))}
          </div>
        </div>
      )}

      {/* -------------------------------------------------------- referrals */}
      {activeTab === 'referrals' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Referral paths"
            sub={`${mentors.length} alumni at senior level or above with a reachable public profile.`}
          />
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 stagger">
            {mentors.slice(0, 60).map((m) => (
              <Card key={m.id} interactive>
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
                {m.skills.length ? <div className="mt-3"><Chips items={m.skills} max={3} /></div> : null}
                {m.linkedin ? (
                  <a
                    href={`https://linkedin.com/in/${m.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-shimmer h-9 px-4 text-[12px] w-full mt-3"
                    style={{ background: 'var(--heritage)', color: 'var(--on-heritage)', borderColor: 'var(--heritage)' }}
                  >
                    <ExternalLink size={13} /> Reach out on LinkedIn
                  </a>
                ) : null}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ----------------------------------------------------------- skills */}
      {activeTab === 'skills' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Skill gaps"
            sub={`Your ${mySkills.length} listed skills against the ${compact(networkSummary.skills)} skills present across the alumni network.`}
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
                        {g.demand} alumni
                      </span>
                    </div>
                    <Meter value={g.score} tone={g.has ? 'gold' : 'heritage'} delay={i * 45} />
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle sub="On your profile, with how many alumni across the network share each one.">
                  Your skills
                </CardTitle>
                <Badge tone="heritage">{mySkills.length}</Badge>
              </CardHeader>
              {mySkills.length ? (
                <div className="space-y-3">
                  {[...mySkills]
                    .sort((a, b) => demandFor(b) - demandFor(a))
                    .map((s, i) => (
                      <RankRow
                        key={s}
                        label={s}
                        count={demandFor(s)}
                        max={networkSkills[0]?.count ?? 1}
                        value={`${demandFor(s)}`}
                        tone="gold"
                        index={i}
                      />
                    ))}
                </div>
              ) : (
                <Empty title="No skills listed on this profile" hint="Switch to another profile from the Alumni Network tab." />
              )}
            </Card>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------------- network */}
      {activeTab === 'network' && (
        <div className="space-y-4 animate-fadeUp">
          <SectionHead
            title="Alumni network"
            sub={`Search all ${compact(networkSummary.alumni)} profiles by name, employer, role, city, industry or skill.`}
            right={
              <div className="relative w-full sm:w-[300px]">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: 'var(--ink-40)' }}
                />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search alumni…"
                  className="pl-9"
                  aria-label="Search alumni"
                />
              </div>
            }
          />
          <p className="text-[12.5px]" style={{ color: 'var(--ink-55)' }}>
            Showing {results.length}
            {query ? ` match${results.length === 1 ? '' : 'es'} for "${query}"` : ' of ' + compact(networkSummary.alumni)}
            . Select a profile to view the portal as them.
          </p>
          {results.length ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {results.map((a) => (
                <Card key={a.id} interactive onClick={() => switchProfile(a.id)}>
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
          ) : (
            <Empty title="No alumni match that search" hint="Try an employer, city or skill." />
          )}
        </div>
      )}

      {/* ----------------------------------------------------------- detail */}
      {detail ? (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-5 animate-fadeIn"
          style={{ background: 'rgba(74,11,28,0.5)', backdropFilter: 'blur(3px)' }}
          onClick={() => setDetail(null)}
        >
          <div
            className="w-full sm:max-w-[560px] max-h-[88vh] overflow-y-auto rounded-t-[20px] sm:rounded-[18px] p-5 sm:p-6 animate-scaleIn"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3 min-w-0">
                <Crest label={detail.company.slice(0, 2).toUpperCase()} size={46} />
                <div className="min-w-0">
                  <h3 className="text-[17px] font-bold leading-tight">{detail.company}</h3>
                  <p className="text-[12.5px] mt-0.5" style={{ color: 'var(--ink-55)' }}>
                    {[detail.industry, detail.sizeBand && `${detail.sizeBand} employees`]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setDetail(null)}
                className="p-2 rounded-[10px] shrink-0"
                style={{ border: '1px solid var(--border)' }}
                aria-label="Close"
              >
                <X size={15} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              <Stat label="Match" value={`${detail.match}%`} tone="heritage" />
              <Stat label="Alumni here" value={detail.alumniCount} tone="gold" />
              <Stat label="Tier" value={detail.tier} />
            </div>

            {detail.openings.length ? (
              <div className="mt-5">
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Roles alumni hold here
                </div>
                <div className="space-y-2">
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
              <div className="mt-5">
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Skills you already share
                </div>
                <Chips items={detail.matchedSkills} tone="gold" />
              </div>
            ) : null}

            {detail.missingSkills.length ? (
              <div className="mt-4">
                <div className="text-micro font-bold uppercase mb-2" style={{ color: 'var(--ink-55)' }}>
                  Skills to build
                </div>
                <Chips items={detail.missingSkills} tone="outline" />
              </div>
            ) : null}

            {detail.locations.length ? (
              <div className="mt-4 text-[12.5px] flex items-center gap-1.5" style={{ color: 'var(--ink-70)' }}>
                <MapPin size={13} /> {detail.locations.join(' · ')}
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-2 mt-5">
              <Button
                variant="ghost"
                onClick={() => toggleTrack(detail.id)}
              >
                {tracked.has(detail.id) ? 'Untrack' : 'Track'}
              </Button>
              {detail.linkedin ? (
                <a
                  href={`https://${detail.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-shimmer h-10 px-4 text-[13px]"
                  style={{ background: 'var(--heritage)', color: 'var(--on-heritage)', borderColor: 'var(--heritage)' }}
                >
                  <ExternalLink size={14} /> Company page
                </a>
              ) : (
                <Button variant="heritage" disabled>
                  No page on file
                </Button>
              )}
            </div>

            <p className="text-tiny mt-4 leading-snug" style={{ color: 'var(--ink-55)' }}>
              {detail.alumniCount} alumni from this institute work here — the strongest referral
              signal available in the export. Compensation is not present in LinkedIn data, so none
              is shown.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ card */

function OpportunityCard({
  op,
  onOpen,
  tracked,
  onTrack,
  expanded,
}: {
  op: MatchedOpportunity;
  onOpen: () => void;
  tracked?: boolean;
  onTrack?: () => void;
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
        {onTrack ? (
          <Button variant={tracked ? 'gold' : 'heritage'} size="sm" className="flex-1" onClick={onTrack}>
            {tracked ? 'Tracked' : 'Track'}
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
