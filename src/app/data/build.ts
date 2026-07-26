/**
 * Linksi — dataset builder
 * ---------------------------------------------------------------------------
 * Turns the wire payload into the derived structures the app renders.
 *
 * Rules this module keeps:
 *   1. No hardcoded companies, people, skills, locations or counts.
 *   2. No Math.random / Date.now — same input always gives the same output.
 *   3. Nothing is invented. Compensation, CGPA and interview state do not exist
 *      in a LinkedIn export, so nothing here fabricates them.
 *
 * It is a pure function of the payload, so the smoke test can build a dataset
 * without a browser and assert on it directly.
 */

import type {
  Alumni,
  BatchOutcome,
  Company,
  Department,
  MatchedOpportunity,
  NetworkSummary,
  Opportunity,
  RawDataset,
  SkillGap,
  Tally,
} from './schema';

/* ------------------------------------------------------------------ utils */

export const pct = (part: number, whole: number) =>
  whole <= 0 ? 0 : Math.round((part / whole) * 1000) / 10;

export const compact = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : `${n}`;

/** Normalised skill token used for matching (case/punctuation insensitive). */
export const skillKey = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#]/g, '');

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('') || '?';

/** Stable id: deterministic FNV-1a hash. */
const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
};

const SENIOR_RANKS = ['senior', 'manager', 'director', 'vp', 'c-level'];

/**
 * The export records majors, not departments. These groupings map the real
 * major strings onto the departments a HOD owns — the mapping is a label,
 * every count under it is still counted from the data.
 */
const DEPARTMENT_RULES: { dept: string; short: string; test: RegExp }[] = [
  { dept: 'Computer Science & Engineering', short: 'CSE', test: /computer|information tech|software/i },
  { dept: 'Electronics & Communication', short: 'ECE', test: /electronic|communication/i },
  { dept: 'Electrical & Electronics', short: 'EEE', test: /electrical/i },
  { dept: 'Mechanical Engineering', short: 'MECH', test: /mechanical/i },
  { dept: 'Civil Engineering', short: 'CIVIL', test: /civil/i },
];

export const departmentOf = (major: string) =>
  DEPARTMENT_RULES.find((r) => r.test.test(major)) ?? null;

/* ------------------------------------------------------------------ build */

export interface Dataset {
  meta: RawDataset['meta'];
  totals: RawDataset['totals'];
  alumni: Alumni[];
  companies: Company[];
  recruiters: Company[];
  opportunities: Opportunity[];
  industries: Tally[];
  locations: Tally[];
  titles: Tally[];
  skills: Tally[];
  seniority: Tally[];
  functions: Tally[];
  majors: Tally[];
  batches: { year: string; count: number }[];
  batchOutcomes: BatchOutcome[];
  departments: Department[];
  mentors: Alumni[];
  currentStudents: Alumni[];
  employedAlumni: Alumni[];
  networkSummary: NetworkSummary;

  demandFor: (skill: string) => number;
  demandScore: (skill: string) => number;
  employersWanting: (skill: string) => number;
  alumniByCompany: (company: string) => Alumni[];
  alumniByBatch: (year: string) => Alumni[];
  searchAlumni: (query: string, limit?: number) => Alumni[];
  searchOpportunities: (query: string) => Opportunity[];
  scoreOpportunity: (op: Opportunity, skills: string[]) => MatchedOpportunity;
  matchesFor: (skills: string[], limit?: number) => MatchedOpportunity[];
  skillGapFor: (skills: string[], limit?: number) => SkillGap[];
  peersOf: (a: Alumni, limit?: number) => Alumni[];
}

export function buildDataset(raw: RawDataset): Dataset {
  const POOL = raw.pool;
  const str = (i: number) => (i >= 0 ? POOL[i] : '');

  /* ---- alumni ---- */
  const alumni: Alumni[] = raw.alumni.map((a, idx) => {
    const [name, t, c, i, l, y, f, x, handle, s] = a;
    const title = str(t);
    const company = str(c);
    const industry = str(i);
    const location = str(l);
    const skills = s.map(str);
    return {
      id: `al-${hash(name + handle + idx)}`,
      name,
      initials: initialsOf(name),
      title,
      company,
      industry,
      location,
      batch: y ? String(y) : '',
      function: str(f),
      seniority: str(x),
      linkedin: handle,
      skills,
      search: `${name} ${title} ${company} ${industry} ${location} ${skills.join(' ')}`.toLowerCase(),
    };
  });

  /* ---- skill demand indices ---- */
  const skillDemand = new Map<string, number>(raw.skills.map((s) => [skillKey(s.name), s.count]));
  const maxSkillDemand = raw.skills[0]?.count ?? 1;
  const demandFor = (skill: string) => skillDemand.get(skillKey(skill)) ?? 0;
  const demandScore = (skill: string) => Math.round((demandFor(skill) / maxSkillDemand) * 100);

  /* ---- company indices ---- */
  const byCompany = new Map<string, Alumni[]>();
  for (const a of alumni) {
    if (!a.company) continue;
    const list = byCompany.get(a.company);
    if (list) list.push(a);
    else byCompany.set(a.company, [a]);
  }
  const alumniByCompany = (name: string) => byCompany.get(name) ?? [];

  const byBatch = new Map<string, Alumni[]>();
  for (const a of alumni) {
    if (!a.batch) continue;
    const list = byBatch.get(a.batch);
    if (list) list.push(a);
    else byBatch.set(a.batch, [a]);
  }
  const alumniByBatch = (year: string) => byBatch.get(year) ?? [];

  /** How many distinct employers have at least one alumnus listing a skill. */
  const employerSkillCount = new Map<string, number>();
  for (const [company, list] of byCompany) {
    const seen = new Set<string>();
    for (const a of list) for (const s of a.skills) seen.add(skillKey(s));
    for (const k of seen) employerSkillCount.set(k, (employerSkillCount.get(k) ?? 0) + 1);
    void company;
  }
  const employersWanting = (skill: string) => employerSkillCount.get(skillKey(skill)) ?? 0;

  /* ---- cohorts ---- */
  const companies = raw.companies;
  /**
   * Employers only. Universities and self-employment rows are places of study
   * or personal states, not hiring pipelines — presenting them as openings was
   * misleading, so they are excluded from the opportunity board (they remain in
   * `companies` for the network-wide counts, which are still accurate).
   */
  const recruiters = companies.filter((c) => !c.isAlmaMater && !c.isEducation && !c.isNonEmployer);
  const employedAlumni = alumni.filter((a) => a.company);
  const mentors = employedAlumni.filter(
    (a) => a.linkedin && SENIOR_RANKS.includes(a.seniority.toLowerCase())
  );
  const latestYear = Math.max(...raw.batches.map((b) => Number(b.year) || 0));
  const currentStudents = alumni.filter(
    (a) => a.title.toLowerCase() === 'student' || (a.batch && Number(a.batch) >= latestYear - 2)
  );

  const batchOutcomes: BatchOutcome[] = raw.batches
    .filter((b) => Number(b.year) >= 2010)
    .map((b) => {
      const cohort = alumniByBatch(b.year);
      const placed = cohort.filter((a) => a.company).length;
      return { year: b.year, total: cohort.length, placed, rate: pct(placed, cohort.length) };
    });

  const totalMapped = raw.majors.reduce((s, m) => s + (departmentOf(m.name) ? m.count : 0), 0);
  const departments: Department[] = DEPARTMENT_RULES.map((r) => {
    const count = raw.majors
      .filter((m) => departmentOf(m.name)?.short === r.short)
      .reduce((s, m) => s + m.count, 0);
    return { dept: r.dept, short: r.short, majors: count, share: pct(count, totalMapped) };
  })
    .filter((d) => d.majors > 0)
    .sort((a, b) => b.majors - a.majors);

  /* ---- opportunities ---- */
  const skillsAtCompany = (name: string, limit = 6) => {
    const tally = new Map<string, number>();
    for (const a of alumniByCompany(name)) {
      for (const s of a.skills) tally.set(s, (tally.get(s) ?? 0) + 1);
    }
    return [...tally.entries()]
      .sort((x, y) => y[1] - x[1] || demandFor(y[0]) - demandFor(x[0]) || x[0].localeCompare(y[0]))
      .slice(0, limit)
      .map(([n]) => n);
  };

  const functionsAtCompany = (name: string, limit = 2) => {
    const tally = new Map<string, number>();
    for (const a of alumniByCompany(name)) {
      if (a.function) tally.set(a.function, (tally.get(a.function) ?? 0) + 1);
    }
    return [...tally.entries()]
      .sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]))
      .slice(0, limit)
      .map(([n]) => n);
  };

  const opportunities: Opportunity[] = recruiters.map((c) => {
    const skills = skillsAtCompany(c.name);
    return {
      id: `op-${hash(c.name)}`,
      company: c.name,
      role: c.titles[0]?.name || 'Open roles',
      industry: c.industry,
      locations: c.locations.filter(Boolean),
      sizeBand: c.sizeBand,
      sizeRank: c.sizeRank,
      tier: c.tier,
      alumniCount: c.alumni,
      linkedin: c.linkedin,
      website: c.website,
      skills,
      functions: functionsAtCompany(c.name),
      seniorityMix: c.seniority,
      openings: c.titles.slice(0, 6),
      search: `${c.name} ${c.industry} ${c.locations.join(' ')} ${skills.join(' ')} ${c.tier}`.toLowerCase(),
    };
  });

  /* ---- matching ---- */
  const scoreOpportunity = (op: Opportunity, candidate: string[]): MatchedOpportunity => {
    const have = new Set(candidate.map(skillKey));
    const matched: string[] = [];
    const missing: string[] = [];
    let got = 0;
    let total = 0;
    for (const s of op.skills) {
      const w = Math.max(demandFor(s), 1);
      total += w;
      if (have.has(skillKey(s))) {
        got += w;
        matched.push(s);
      } else {
        missing.push(s);
      }
    }
    const referral = Math.min(op.alumniCount, 12) / 12;
    const skillPart = total ? got / total : 0;

    /**
     * An employer known through a single alumnus exposes only that one person's
     * skill list, so a "100% overlap" there is far weaker evidence than a
     * partial overlap across fifty. Shrink the skill term toward the mean by
     * how thin the sample is, so a one-person match cannot outrank TCS.
     */
    const confidence = op.alumniCount / (op.alumniCount + 3);
    const adjustedSkill = skillPart * confidence;
    const match = Math.round((adjustedSkill * 0.75 + referral * 0.25) * 100);

    const reasons: string[] = [];
    if (matched.length) {
      reasons.push(
        `You already list ${matched.length} of the ${op.skills.length} skills alumni here hold (${matched
          .slice(0, 3)
          .join(', ')}).`
      );
    } else if (op.skills.length) {
      reasons.push('None of your listed skills overlap with what alumni here hold yet.');
    }
    if (op.alumniCount > 0) {
      reasons.push(
        `${op.alumniCount} alumn${op.alumniCount === 1 ? 'us' : 'i'} from your institute work here — a direct referral path.`
      );
    }
    if (op.alumniCount < 4) {
      reasons.push(
        `Only ${op.alumniCount} profile${op.alumniCount === 1 ? '' : 's'} evidences this employer, so the score is held back until more alumni confirm the pattern.`
      );
    }
    if (missing.length) {
      reasons.push(`Closest gap: ${missing.slice(0, 3).join(', ')}.`);
    }
    return { ...op, match, matchedSkills: matched, missingSkills: missing, reasons };
  };

  const matchesFor = (candidate: string[], limit = 60) =>
    opportunities
      .map((op) => scoreOpportunity(op, candidate))
      .sort(
        (a, b) =>
          b.match - a.match || b.alumniCount - a.alumniCount || a.company.localeCompare(b.company)
      )
      .slice(0, limit);

  const skillGapFor = (candidate: string[], limit = 16): SkillGap[] => {
    const have = new Set(candidate.map(skillKey));
    return raw.skills.slice(0, limit).map((s) => ({
      skill: s.name,
      demand: s.count,
      score: demandScore(s.name),
      has: have.has(skillKey(s.name)),
      employers: employersWanting(s.name),
    }));
  };

  /* ---- search ---- */
  const searchAlumni = (query: string, limit = 120) => {
    const q = query.trim().toLowerCase();
    if (!q) return alumni.slice(0, limit);
    const terms = q.split(/\s+/).filter(Boolean);
    const out: Alumni[] = [];
    for (const a of alumni) {
      if (terms.every((t) => a.search.includes(t))) {
        out.push(a);
        if (out.length >= limit) break;
      }
    }
    return out;
  };

  const searchOpportunities = (query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return opportunities;
    const terms = q.split(/\s+/).filter(Boolean);
    return opportunities.filter((o) => terms.every((t) => o.search.includes(t)));
  };

  /** Alumni sharing this person's employer, else their city, else their batch. */
  const peersOf = (a: Alumni, limit = 12) => {
    const pool = a.company
      ? alumniByCompany(a.company)
      : a.location
      ? alumni.filter((x) => x.location === a.location)
      : alumniByBatch(a.batch);
    return pool.filter((x) => x.id !== a.id).slice(0, limit);
  };

  const networkSummary: NetworkSummary = {
    alumni: raw.totals.alumni,
    employed: raw.totals.employedAlumni,
    employedRate: pct(raw.totals.employedAlumni, raw.totals.alumni),
    companies: raw.totals.companies,
    industries: raw.totals.industries,
    locations: raw.totals.locations,
    skills: raw.totals.skills,
    mentors: mentors.length,
    flagships: recruiters.filter((c) => c.tier === 'Flagship').length,
    latestBatch: raw.batches[0]?.year ?? '',
    batchesTracked: raw.batches.length,
  };

  return {
    meta: raw.meta,
    totals: raw.totals,
    alumni,
    companies,
    recruiters,
    opportunities,
    industries: raw.industries,
    locations: raw.locations,
    titles: raw.titles,
    skills: raw.skills,
    seniority: raw.seniority,
    functions: raw.functions,
    majors: raw.majors,
    batches: raw.batches,
    batchOutcomes,
    departments,
    mentors,
    currentStudents,
    employedAlumni,
    networkSummary,
    demandFor,
    demandScore,
    employersWanting,
    alumniByCompany,
    alumniByBatch,
    searchAlumni,
    searchOpportunities,
    scoreOpportunity,
    matchesFor,
    skillGapFor,
    peersOf,
  };
}
