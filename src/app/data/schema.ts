/**
 * Linksi — dataset shape
 * ---------------------------------------------------------------------------
 * The wire format emitted by scripts/processLinkedIn.mjs, plus the rehydrated
 * types the app works with. Kept separate from the builder so both the runtime
 * and the smoke test can import types without pulling in any data.
 */

/**
 * Alumni rows ship as index tuples against a shared string pool — repeated
 * employer / skill / city values are stored once. Layout:
 * [name, title, company, industry, location, year, function, seniority, handle, skills]
 */
export type PackedAlumni = [
  string,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  string,
  number[]
];

export interface Alumni {
  id: string;
  name: string;
  initials: string;
  title: string;
  company: string;
  industry: string;
  location: string;
  batch: string;
  function: string;
  seniority: string;
  linkedin: string;
  skills: string[];
  /** Lowercased haystack for search; built once at load. */
  search: string;
}

export interface Tally {
  name: string;
  count: number;
}

export interface Batch {
  year: string;
  count: number;
}

export interface Company {
  name: string;
  alumni: number;
  industry: string;
  sizeBand: string;
  sizeRank: number;
  linkedin: string;
  website: string;
  locations: string[];
  titles: Tally[];
  seniority: Tally[];
  tier: 'Flagship' | 'Core' | 'Emerging';
  isAlmaMater: boolean;
  /** A place of study rather than a place of hire. */
  isEducation: boolean;
  /** Self-employment / job-seeking states, not a hiring pipeline. */
  isNonEmployer: boolean;
  /** Lowercased haystack for search; built by the generator. */
  search: string;
}

export interface RawDataset {
  meta: { source: string; generator: string; profiles: number; piiPolicy: string; note: string };
  totals: {
    alumni: number;
    employedAlumni: number;
    companies: number;
    industries: number;
    locations: number;
    titles: number;
    skills: number;
  };
  companies: Company[];
  industries: Tally[];
  locations: Tally[];
  titles: Tally[];
  skills: Tally[];
  seniority: Tally[];
  functions: Tally[];
  majors: Tally[];
  batches: Batch[];
  pool: string[];
  alumni: PackedAlumni[];
}

export interface Opportunity {
  id: string;
  company: string;
  role: string;
  industry: string;
  locations: string[];
  sizeBand: string;
  sizeRank: number;
  tier: Company['tier'];
  alumniCount: number;
  linkedin: string;
  website: string;
  /** Skills this employer's alumni actually list, ranked by network demand. */
  skills: string[];
  functions: string[];
  seniorityMix: Tally[];
  openings: Tally[];
  search: string;
}

export interface MatchedOpportunity extends Opportunity {
  match: number;
  matchedSkills: string[];
  missingSkills: string[];
  /** Human-readable reasons the score is what it is. */
  reasons: string[];
}

export interface SkillGap {
  skill: string;
  demand: number;
  score: number;
  has: boolean;
  /** Employers in the network that want this skill. */
  employers: number;
}

export interface Department {
  dept: string;
  short: string;
  majors: number;
  share: number;
}

export interface BatchOutcome {
  year: string;
  total: number;
  placed: number;
  rate: number;
}

export interface NetworkSummary {
  alumni: number;
  employed: number;
  employedRate: number;
  companies: number;
  industries: number;
  locations: number;
  skills: number;
  mentors: number;
  flagships: number;
  latestBatch: string;
  batchesTracked: number;
}
