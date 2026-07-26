/**
 * Linksi — render smoke test
 * ---------------------------------------------------------------------------
 * Server-renders every screen against the real dataset and asserts each one is
 * distinct, non-empty and free of placeholder content.
 *
 *     npm run smoke
 *
 * This catches the class of bug where a dashboard silently renders an empty
 * state, or where placeholder data creeps back into the UI.
 */

import { renderToString } from 'react-dom/server';
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';

import { buildDataset } from '../src/app/data/build';
import type { RawDataset } from '../src/app/data/schema';
import { AuthProvider } from '../src/app/contexts/AuthContext';
import LoginScreen from '../src/app/components/auth/LoginScreen';
import LinksiLayout, { NAV } from '../src/app/components/layout/LinksiLayout';
import StudentDashboard from '../src/app/components/dashboards/StudentDashboard';
import TPODashboard from '../src/app/components/dashboards/TPODashboard';
import HODDashboard from '../src/app/components/dashboards/HODDashboard';
import { ToastProvider } from '../src/app/components/ui/overlay';

/* -------------------------------------------------------------- env shims */

const store: Record<string, string> = {};
(globalThis as any).localStorage = {
  getItem: (k: string) => store[k] ?? null,
  setItem: (k: string, v: string) => {
    store[k] = v;
  },
  removeItem: (k: string) => {
    delete store[k];
  },
};
(globalThis as any).matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });

/* --------------------------------------------------------------- dataset */

const RAW_PATH = path.resolve(process.cwd(), 'public/data/linkedin.json');
const raw = JSON.parse(fs.readFileSync(RAW_PATH, 'utf8')) as RawDataset;
const data = buildDataset(raw);

/**
 * The app reads the dataset through DataContext, which fetches at runtime.
 * Here we inject the already-built dataset so the tree renders synchronously.
 */
const DataContextModule = require('../src/app/data/DataContext');
const RealProvider = DataContextModule.DataProvider;
void RealProvider;
const StubProvider: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  React.createElement(
    DataContextModule.__ctx.Provider,
    { value: { status: 'ready', data } },
    children
  );

let fail = 0;
const check = (name: string, fn: () => string) => {
  try {
    const html = fn();
    if (!html || html.length < 200) throw new Error(`suspiciously short output: ${html.length}`);
    console.log(`  ok   ${name.padEnd(34)} ${String(html.length).padStart(7)} chars`);
    return html;
  } catch (e: any) {
    console.log(`  FAIL ${name}: ${e.message}`);
    fail++;
    return '';
  }
};

const assert = (name: string, cond: boolean, detail = '') => {
  console.log(`  ${cond ? 'ok  ' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
  if (!cond) fail++;
};

const wrap = (children: React.ReactNode) =>
  React.createElement(StubProvider, null, React.createElement(AuthProvider, null, React.createElement(ToastProvider, null, children)));

const DASH: Record<string, any> = { student: StudentDashboard, tpo: TPODashboard, hod: HODDashboard };
const all: string[] = [];

console.log('\nLOGIN');
all.push(check('LoginScreen', () => renderToString(wrap(React.createElement(LoginScreen)))));

for (const role of ['student', 'tpo', 'hod'] as const) {
  console.log(`\n${role.toUpperCase()} DASHBOARD`);
  const D = DASH[role];
  store['linksi.session.v3'] = JSON.stringify({ role });
  for (const tab of NAV[role]) {
    all.push(
      check(tab.id, () =>
        renderToString(
          wrap(
            React.createElement(
              LinksiLayout,
              { active: tab.id, onChange: () => {} },
              React.createElement(D, { activeTab: tab.id, onTabChange: () => {} })
            )
          )
        )
      )
    );
  }
}

console.log('\nDATA ASSERTIONS');
assert('1563 alumni', data.totals.alumni === 1563, String(data.totals.alumni));
assert('854 companies counted', data.totals.companies === 854, String(data.totals.companies));
assert(
  'ALL companies shipped (not truncated)',
  data.companies.length === data.totals.companies,
  `${data.companies.length}/${data.totals.companies}`
);
assert(
  'all locations shipped',
  data.locations.length === data.totals.locations,
  `${data.locations.length}/${data.totals.locations}`
);
assert(
  'all titles shipped',
  data.titles.length === data.totals.titles,
  `${data.titles.length}/${data.totals.titles}`
);
assert('TCS is top employer', data.recruiters[0].name.includes('Tata Consultancy'), data.recruiters[0].name);
assert('alma mater excluded from recruiters', !data.recruiters.some((c) => c.isAlmaMater));
assert('opportunities = recruiters', data.opportunities.length === data.recruiters.length);
assert('mentors non-empty', data.mentors.length > 100, String(data.mentors.length));
assert('departments derived', data.departments.length >= 4, data.departments.map((d) => d.short).join(','));
assert('every alumni has id+name', data.alumni.every((a) => a.id && a.name));
assert('skills rehydrated as strings', data.alumni.every((a) => a.skills.every((s) => typeof s === 'string')));
assert('match scores 0..100', data.matchesFor(['SQL', 'Java']).every((m) => m.match >= 0 && m.match <= 100));
assert(
  'match deterministic',
  JSON.stringify(data.matchesFor(['SQL'])) === JSON.stringify(data.matchesFor(['SQL']))
);
assert('search finds a deep employer', data.searchOpportunities('genpact').length > 0);
assert(
  'search reaches beyond the old 80-company cap',
  data.recruiters.slice(200).some((c) => data.searchOpportunities(c.name.toLowerCase().slice(0, 6)).length > 0)
);
assert('every company has a search key', data.companies.every((c) => typeof c.search === 'string' && c.search.length > 0));
assert('scoreOpportunity explains itself', data.matchesFor(['SQL'])[0].reasons.length > 0);

// universities are places of study, not openings
assert(
  'no universities on the opportunity board',
  !data.recruiters.some((c) => /universit(y|ies)|college|\bschools?\b/i.test(c.name)),
  data.recruiters.filter((c) => /universit(y|ies)|college/i.test(c.name)).map((c) => c.name).join(', ') || 'clean'
);
assert('education rows still counted in companies', data.companies.some((c) => c.isEducation));

// a single-alumnus employer must not outrank a deep one on a thin coincidence
{
  const top = data.matchesFor(['Engineering', 'English', 'Microsoft Excel'], 10);
  const thin = top.filter((m) => m.alumniCount <= 1);
  assert(
    'thin-evidence employers do not dominate the top matches',
    thin.length === 0,
    thin.map((m) => `${m.company}(${m.alumniCount})`).join(', ') || 'none in top 10'
  );
  assert('top match has real alumni depth', top[0].alumniCount >= 4, `${top[0].company} · ${top[0].alumniCount}`);
  assert(
    'low-evidence scores are explained',
    data
      .matchesFor(['Engineering'], 400)
      .filter((m) => m.alumniCount < 4)
      .every((m) => m.reasons.some((r) => r.includes('held back'))),
  );
}

console.log('\nRENDERED CONTENT');
const joined = all.join('');
assert('TCS appears in UI', joined.includes('Tata Consultancy'));
assert('no NaN', !joined.includes('NaN'));
assert('no undefined', !joined.includes('undefined'));
assert('no [object Object]', !joined.includes('[object Object]'));
assert('no leftover dummy names', !/Aarav Sharma|Priya Nair|Rohit Kumar|Kavya Reddy|Ramesh Kumar/.test(joined));
assert('no fake employers', !/Goldman Sachs|Flipkart|Zomato/.test(joined));
assert('no pravatar', !joined.includes('pravatar'));
assert('no email leaked', !/@gmail\.com|@yahoo\./.test(joined));

console.log('\nPER-TAB UNIQUENESS');
const seen = new Map<string, string>();
let dup = 0;
for (const role of ['student', 'tpo', 'hod'] as const) {
  const D = DASH[role];
  store['linksi.session.v3'] = JSON.stringify({ role });
  for (const tab of NAV[role]) {
    const h = renderToString(wrap(React.createElement(D, { activeTab: tab.id, onTabChange: () => {} })));
    const key = `${role}/${tab.id}`;
    if (h.includes('No profile loaded')) {
      console.log(`  FAIL ${key} rendered empty state`);
      fail++;
    }
    for (const [k, v] of seen) {
      if (v === h && k.split('/')[0] === role) {
        console.log(`  FAIL ${key} identical to ${k}`);
        dup++;
        fail++;
      }
    }
    seen.set(key, h);
  }
}
console.log(`  ${dup ? 'FAIL' : 'ok  '} all tabs render distinct content (${seen.size} tabs)`);

console.log(fail ? `\n${fail} FAILURE(S)\n` : '\nALL PASS\n');
process.exit(fail ? 1 : 0);
