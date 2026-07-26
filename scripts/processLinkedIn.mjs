#!/usr/bin/env node
/**
 * Linksi — LinkedIn DB processor
 * ------------------------------------------------------------------
 * Reads the raw LinkedIn export (filess/sasi.json  ==  filess/SASI.txt)
 * and emits a compact, PII-scrubbed dataset the frontend consumes:
 *
 *     src/app/data/linkedinProcessed.json
 *
 * Guarantees:
 *  - Deterministic: same input -> byte-identical output (no Date.now in payload
 *    unless --stamp is passed, no Math.random anywhere).
 *  - PII scrubbed: work_email / personal_emails are NEVER emitted.
 *  - No invented entities: every company, title, skill, location, industry and
 *    batch year in the output exists in the source file.
 *
 * Usage:
 *    node scripts/processLinkedIn.mjs            # write output
 *    node scripts/processLinkedIn.mjs --report   # write + print distributions
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const RAW_CANDIDATES = [
  path.join(ROOT, 'filess/sasi.json'),
  path.join(ROOT, 'filess/SASI.txt'),
];
const OUT = path.join(ROOT, 'public/data/linkedin.json');

const REPORT = process.argv.includes('--report');

/* ------------------------------------------------------------------ utils */

const deaccent = (s) =>
  String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const clean = (s) => {
  if (s === null || s === undefined) return '';
  const t = deaccent(String(s)).replace(/\s+/g, ' ').trim();
  return t === 'null' || t === 'undefined' ? '' : t;
};

const titleCase = (s) =>
  clean(s).replace(/\b([a-z])(\w*)/gi, (_, a, b) => a.toUpperCase() + b.toLowerCase());

/** Legal-suffix stripper used only to merge duplicate spellings of one employer. */
const LEGAL_SUFFIX =
  /\b(pvt|private|ltd|ltd\.|limited|inc|inc\.|llc|l\.l\.c|llp|corp|corp\.|corporation|co|co\.|gmbh|s\.a|plc)\b/g;

const canonKey = (name) => {
  let k = clean(name).toLowerCase();
  k = k.replace(/[&]/g, ' and ');
  k = k.replace(/[^a-z0-9\s.]/g, ' ');
  k = k.replace(LEGAL_SUFFIX, ' ');
  k = k.replace(/[.]/g, ' ');
  k = k.replace(/\s+/g, ' ').trim();
  return k;
};

/** Explicit merges for the handful of well-known multi-spelling employers. */
const ALIAS = new Map([
  ['tata consultancy services', 'tata consultancy services'],
  ['tcs', 'tata consultancy services'],
  ['infosys', 'infosys'],
  ['infosys bpm', 'infosys'],
  ['hcl technologies', 'hcltech'],
  ['hcl', 'hcltech'],
  ['hcltech', 'hcltech'],
  ['mindtree', 'ltimindtree'],
  ['larsen and toubro infotech', 'ltimindtree'],
  ['ltimindtree', 'ltimindtree'],
]);

const groupKey = (name) => {
  const k = canonKey(name);
  if (ALIAS.has(k)) return ALIAS.get(k);
  // collapse the alma-mater's several long spellings into one entity
  if (k.startsWith('sasi institute of technology')) return 'sasi institute of technology and engineering';
  return k;
};

/** Company size -> band label, derived from the min/max headcount in the file. */
const sizeBand = (size) => {
  if (!size || typeof size !== 'object') return '';
  const min = Number(size.min);
  const max = size.max === null || size.max === undefined ? null : Number(size.max);
  if (!Number.isFinite(min)) return '';
  const fmt = (n) => (n >= 1000 ? `${n / 1000}k` : `${n}`);
  return max === null ? `${fmt(min)}+` : `${fmt(min)}-${fmt(max)}`;
};

const sizeRank = (size) => {
  if (!size || typeof size !== 'object') return 0;
  const min = Number(size.min);
  if (!Number.isFinite(min)) return 0;
  if (min >= 10001) return 6;
  if (min >= 5001) return 5;
  if (min >= 1001) return 4;
  if (min >= 501) return 3;
  if (min >= 201) return 2;
  if (min >= 51) return 1;
  return 0;
};

/** City extraction: "Hyderabad, Telangana, India" -> "Hyderabad" (deaccented). */
const cityOf = (loc) => {
  const raw = typeof loc === 'string' ? loc : loc && typeof loc === 'object' ? loc.name || loc.city : '';
  const c = clean(raw);
  if (!c) return '';
  const first = c.split(',')[0].trim();
  return titleCase(first);
};

const skillClean = (s) => {
  let t = clean(s);
  if (!t) return '';
  // source has truncated parens e.g. "C (Programming Language"
  const open = (t.match(/\(/g) || []).length;
  const close = (t.match(/\)/g) || []).length;
  if (open > close) t += ')'.repeat(open - close);
  return t;
};

const topN = (counter, n) =>
  [...counter.entries()]
    .filter(([k]) => k)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n)
    .map(([name, count]) => ({ name, count }));

const bump = (map, key, by = 1) => {
  if (!key) return;
  map.set(key, (map.get(key) || 0) + by);
};

/* ------------------------------------------------------------------- read */

const rawPath = RAW_CANDIDATES.find((p) => fs.existsSync(p));
if (!rawPath) {
  console.error(
    '\n[linksi] Raw LinkedIn export not found.\n' +
      '         Expected one of:\n' +
      RAW_CANDIDATES.map((p) => '           - ' + path.relative(ROOT, p)).join('\n') +
      '\n\n         These files are gitignored (they contain personal data).\n' +
      '         public/data/linkedin.json is already committed, so the app\n' +
      '         builds and runs without them. Nothing to do.\n'
  );
  process.exit(0);
}

console.log(`[linksi] reading ${path.relative(ROOT, rawPath)} …`);
const records = JSON.parse(fs.readFileSync(rawPath, 'utf8'));
if (!Array.isArray(records)) throw new Error('Expected a JSON array of profiles.');
console.log(`[linksi] ${records.length} profiles loaded`);

/* ---------------------------------------------------------------- analyse */

const cCompany = new Map();      // groupKey -> count
const cCompanyLabel = new Map(); // groupKey -> Map(displayName -> count)
const cCompanyMeta = new Map();  // groupKey -> { industry, size, linkedin, website, locs:Map, titles:Map }
const cIndustry = new Map();
const cLocation = new Map();
const cTitle = new Map();
const cSkill = new Map();
const cSeniority = new Map();
const cFunction = new Map();
const cMajor = new Map();
const cBatch = new Map();

const SCHOOL_MATCH = /sasi\s+institute/i;

/**
 * Rows that are places of study rather than places of hire. A profile listing a
 * university as "current company" is usually a student, so these are flagged and
 * kept out of the opportunity board instead of being presented as openings.
 */
const EDUCATION_MATCH =
  /(\buniversit(y|ies)\b|\bcollege\b|\binstitute of (technology|engineering|management|health)\b|\bschools?\b|\bacademy\b|\bvidyalaya\b|\bpolytechnic\b|\bcoaching\b|\bedutech\b)/i;

/** Not a hiring pipeline either — freelancing and job-hunting states. */
const NON_EMPLOYER_MATCH =
  /^(self[- ]?employed|freelance|freelancer|unemployed|independent consultant|looking for|open to work|student|none|n\/a)$/i;

const alumni = [];
let employed = 0;

for (const r of records) {
  const name = clean(r.full_name) || [clean(r.first_name), clean(r.last_name)].filter(Boolean).join(' ');
  const title = clean(r.current_title);
  const companyRaw = clean(r.current_company_name);
  const industry = clean(r.current_company_industry);
  const city = cityOf(r.current_location);
  const seniority = Array.isArray(r.current_seniority)
    ? clean(r.current_seniority[0])
    : clean(r.current_seniority);
  const fn = clean(r.current_function);

  const skills = (Array.isArray(r.skills) ? r.skills : [])
    .map(skillClean)
    .filter(Boolean);

  // graduation year: prefer the alma-mater education entry
  let gradYear = '';
  let major = '';
  const edu = Array.isArray(r.education) ? r.education : [];
  const almaMater = edu.find((e) => e && e.school && SCHOOL_MATCH.test(clean(e.school.name)));
  const eduPick = almaMater || edu[0];
  if (eduPick) {
    const end = clean(eduPick.end_date).slice(0, 4);
    if (/^\d{4}$/.test(end)) gradYear = end;
    if (Array.isArray(eduPick.majors) && eduPick.majors.length) major = clean(eduPick.majors[0]);
  }

  // LinkedIn handle (public profile slug) — no emails are ever read.
  let handle = '';
  const sm = Array.isArray(r.social_media) ? r.social_media : [];
  const li = sm.find((x) => x && clean(x.network).toLowerCase() === 'linkedin' && clean(x.url));
  if (li) handle = clean(li.url).replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/^linkedin\.com\/in\//, '');
  if (!handle && clean(r.linkedin_url)) {
    handle = clean(r.linkedin_url)
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .replace(/^linkedin\.com\/in\//, '');
  }

  if (companyRaw) {
    employed += 1;
    const gk = groupKey(companyRaw);
    bump(cCompany, gk);
    if (!cCompanyLabel.has(gk)) cCompanyLabel.set(gk, new Map());
    bump(cCompanyLabel.get(gk), companyRaw);

    if (!cCompanyMeta.has(gk)) {
      cCompanyMeta.set(gk, {
        industry: '',
        size: null,
        linkedin: '',
        website: '',
        locs: new Map(),
        titles: new Map(),
        seniority: new Map(),
      });
    }
    const meta = cCompanyMeta.get(gk);
    if (!meta.industry && industry) meta.industry = industry;
    if (!meta.size && r.current_company_size) meta.size = r.current_company_size;
    if (!meta.linkedin && clean(r.current_company_linkedin_url)) {
      meta.linkedin = clean(r.current_company_linkedin_url).replace(/^https?:\/\//, '').replace(/^www\./, '');
    }
    if (!meta.website && clean(r.current_company_website)) meta.website = clean(r.current_company_website);
    bump(meta.locs, cityOf(r.current_company_location));
    bump(meta.titles, title);
    bump(meta.seniority, seniority);
  }

  bump(cIndustry, industry);
  bump(cLocation, city);
  bump(cTitle, title);
  bump(cSeniority, seniority);
  bump(cFunction, fn);
  bump(cMajor, major);
  bump(cBatch, gradYear);
  for (const s of new Set(skills)) bump(cSkill, s);

  if (name) {
    // compact keys keep the shipped JSON small; mapped back in linkedin.ts
    alumni.push({
      n: name,
      t: title,
      c: companyRaw,
      i: industry,
      l: city,
      y: gradYear,
      f: fn,
      x: seniority,
      u: handle,
      s: skills.slice(0, 12),
    });
  }
}

/* --------------------------------------------------------------- interning
 * Company / industry / location / function / seniority / title / skill values
 * repeat across thousands of rows. Emitting each distinct string once into a
 * lookup table and referencing it by index roughly halves the shipped payload
 * with no loss of information — linkedin.ts rehydrates on import.
 * ------------------------------------------------------------------------ */

const pool = [];
const poolIndex = new Map();
const intern = (value) => {
  if (!value) return -1;
  let i = poolIndex.get(value);
  if (i === undefined) {
    i = pool.length;
    pool.push(value);
    poolIndex.set(value, i);
  }
  return i;
};

// tuple layout: [name, title, company, industry, location, year, function, seniority, handle, skills]
const alumniPacked = alumni.map((a) => [
  a.n,
  intern(a.t),
  intern(a.c),
  intern(a.i),
  intern(a.l),
  a.y ? Number(a.y) : 0,
  intern(a.f),
  intern(a.x),
  a.u,
  a.s.map(intern),
]);

/* --------------------------------------------------------------- assemble */

const companyList = [...cCompany.entries()]
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([gk, count]) => {
    const labels = cCompanyLabel.get(gk);
    const display = [...labels.entries()].sort((a, b) => b[1] - a[1] || a[0].length - b[0].length)[0][0];
    const meta = cCompanyMeta.get(gk);
    const locs = topN(meta.locs, 3).map((x) => x.name);
    const titles = topN(meta.titles, 5);
    const sen = topN(meta.seniority, 3);
    const rank = sizeRank(meta.size);
    // tier is derived from real signal: alumni footprint + verified headcount band
    const tier = count >= 20 || (count >= 10 && rank >= 6) ? 'Flagship' : count >= 6 ? 'Core' : 'Emerging';
    return {
      name: display,
      alumni: count,
      industry: meta.industry,
      sizeBand: sizeBand(meta.size),
      sizeRank: rank,
      linkedin: meta.linkedin,
      website: meta.website,
      locations: locs,
      titles,
      seniority: sen,
      tier,
      isAlmaMater: SCHOOL_MATCH.test(display),
      isEducation: EDUCATION_MATCH.test(display),
      isNonEmployer: NON_EMPLOYER_MATCH.test(display.trim()),
      search: `${display} ${meta.industry} ${locs.join(' ')} ${tier}`.toLowerCase(),
    };
  });

const batches = [...cBatch.entries()]
  .filter(([y]) => /^\d{4}$/.test(y))
  .sort((a, b) => Number(b[0]) - Number(a[0]))
  .map(([year, count]) => ({ year, count }));

const payload = {
  meta: {
    source: 'filess/sasi.json (LinkedIn export, Sasi Institute of Technology & Engineering)',
    generator: 'scripts/processLinkedIn.mjs',
    profiles: records.length,
    piiPolicy: 'work_email and personal_emails are never read or emitted by this generator.',
    note:
      'Every company, title, skill, industry, location and batch year below is counted directly ' +
      'from the source export. Nothing in this file is invented.',
  },
  totals: {
    alumni: records.length,
    employedAlumni: employed,
    companies: cCompany.size,
    industries: [...cIndustry.keys()].filter(Boolean).length,
    locations: [...cLocation.keys()].filter(Boolean).length,
    titles: [...cTitle.keys()].filter(Boolean).length,
    skills: [...cSkill.keys()].filter(Boolean).length,
  },
  companies: companyList,
  industries: topN(cIndustry, 400),
  locations: topN(cLocation, 400),
  titles: topN(cTitle, 900),
  skills: topN(cSkill, 1200),
  seniority: topN(cSeniority, 20),
  functions: topN(cFunction, 40),
  majors: topN(cMajor, 200),
  batches,
  pool,
  alumni: alumniPacked,
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(payload), 'utf8');

const kb = (fs.statSync(OUT).size / 1024).toFixed(0);
console.log(`[linksi] wrote ${path.relative(ROOT, OUT)}  (${kb} KB)`);
console.log(
  `[linksi] ${payload.totals.alumni} alumni · ${payload.totals.companies} companies · ` +
    `${payload.totals.skills} skills · ${payload.totals.locations} locations`
);

if (REPORT) {
  const show = (label, rows) =>
    console.log(`\n${label}\n` + rows.map((r) => `   ${String(r.count).padStart(5)}  ${r.name}`).join('\n'));
  show('TOP COMPANIES', companyList.slice(0, 15).map((c) => ({ name: `${c.name} [${c.tier}]`, count: c.alumni })));
  show('INDUSTRIES', payload.industries.slice(0, 10));
  show('LOCATIONS', payload.locations.slice(0, 10));
  show('TITLES', payload.titles.slice(0, 10));
  show('SKILLS', payload.skills.slice(0, 15));
  show('MAJORS', payload.majors);
  show('FUNCTIONS', payload.functions.slice(0, 8));
  show('SENIORITY', payload.seniority);
  console.log(
    '\nBATCHES\n' + batches.slice(0, 12).map((b) => `   ${String(b.count).padStart(5)}  ${b.year}`).join('\n')
  );
}
