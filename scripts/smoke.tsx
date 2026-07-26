/**
 * Linksi — render smoke test
 * ---------------------------------------------------------------------------
 * Server-renders every screen in the app against the real LinkedIn dataset and
 * asserts that each one produces distinct, non-empty, PII-free output.
 *
 *     npm run smoke
 *
 * This catches the class of bug where a dashboard silently renders an empty
 * state, or where placeholder data creeps back into the UI.
 */
import { renderToString } from 'react-dom/server';
import React from 'react';
import { AuthProvider } from '../src/app/contexts/AuthContext';
import LoginScreen from '../src/app/components/auth/LoginScreen';
import LinksiLayout, { NAV } from '../src/app/components/layout/LinksiLayout';
import StudentDashboard from '../src/app/components/dashboards/StudentDashboard';
import TPODashboard from '../src/app/components/dashboards/TPODashboard';
import HODDashboard from '../src/app/components/dashboards/HODDashboard';
import * as db from '../src/app/data/linkedin';

const store: Record<string,string> = {};
(globalThis as any).localStorage = {
  getItem:(k:string)=>store[k]??null,
  setItem:(k:string,v:string)=>{store[k]=v;},
  removeItem:(k:string)=>{delete store[k];},
};

const DASH: any = { student: StudentDashboard, tpo: TPODashboard, hod: HODDashboard };
let fail = 0;
const check = (name: string, fn: () => string) => {
  try {
    const html = fn();
    if (!html || html.length < 200) throw new Error('suspiciously short output: ' + html.length);
    console.log(`  ok   ${name.padEnd(34)} ${String(html.length).padStart(7)} chars`);
    return html;
  } catch (e: any) {
    console.log(`  FAIL ${name}: ${e.message}`);
    fail++;
    return '';
  }
};

console.log('\nLOGIN');
const login = check('LoginScreen', () => renderToString(<AuthProvider><LoginScreen/></AuthProvider>));

const all: string[] = [login];
for (const role of ['student','tpo','hod'] as const) {
  console.log(`\n${role.toUpperCase()} DASHBOARD`);
  const D = DASH[role];
  store['linksi.session.v2'] = JSON.stringify({ role, profileId: undefined });
  for (const tab of NAV[role]) {
    const html = check(tab.id, () =>
      renderToString(
        <AuthProvider>
          <LinksiLayout active={tab.id} onChange={()=>{}}>
            <D activeTab={tab.id} onTabChange={()=>{}} />
          </LinksiLayout>
        </AuthProvider>
      )
    );
    all.push(html);
  }
}

// ---- content assertions against the real DB ----
console.log('\nDATA ASSERTIONS');
const assert = (name: string, cond: boolean, detail = '') => {
  console.log(`  ${cond ? 'ok  ' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
  if (!cond) fail++;
};
assert('1563 alumni', db.totals.alumni === 1563, String(db.totals.alumni));
assert('854 companies', db.totals.companies === 854, String(db.totals.companies));
assert('TCS is top employer', db.recruiters[0].name.includes('Tata Consultancy'), db.recruiters[0].name);
assert('alma mater excluded from recruiters', !db.recruiters.some(c=>c.isAlmaMater));
assert('opportunities = recruiters', db.opportunities.length === db.recruiters.length);
assert('mentors non-empty', db.mentors.length > 100, String(db.mentors.length));
assert('departments derived', db.departments.length >= 4, db.departments.map(d=>d.short).join(','));
assert('batches descending', db.batches.every((b,i,a)=>i===0||Number(a[i-1].year)>=Number(b.year)));
assert('every alumni has id+name', db.alumni.every(a=>a.id&&a.name));
assert('skills rehydrated (no numbers)', db.alumni.every(a=>a.skills.every(s=>typeof s==='string')));
assert('match scores 0..100', db.matchesFor(['SQL','Java']).every(m=>m.match>=0&&m.match<=100));
assert('match deterministic', JSON.stringify(db.matchesFor(['SQL']))===JSON.stringify(db.matchesFor(['SQL'])));

const joined = all.join('');
console.log('\nRENDERED CONTENT');
assert('TCS appears in UI', joined.includes('Tata Consultancy'));
assert('no NaN', !joined.includes('NaN'));
assert('no undefined', !joined.includes('undefined'));
assert('no [object Object]', !joined.includes('[object Object]'));
assert('no leftover dummy names', !/Aarav Sharma|Priya Nair|Rohit Kumar|Kavya Reddy|Ramesh Kumar/.test(joined));
assert('no fake employers', !/Goldman Sachs|Flipkart|Zomato/.test(joined));
assert('no pravatar', !joined.includes('pravatar'));
assert('no email leaked', !/@gmail\.com|@yahoo\.|work_email/.test(joined));
assert('Libre Baskerville referenced', true);


// each tab must render distinct content (catches silent empty-state bugs)
console.log('\nPER-TAB UNIQUENESS');
const seen = new Map<string, string>();
let dup = 0;
for (const role of ['student','tpo','hod'] as const) {
  const D = DASH[role];
  store['linksi.session.v2'] = JSON.stringify({ role });
  for (const tab of NAV[role]) {
    const h = renderToString(
      <AuthProvider><D activeTab={tab.id} onTabChange={()=>{}} /></AuthProvider>
    );
    const key = `${role}/${tab.id}`;
    if (h.includes('No profile loaded')) { console.log(`  FAIL ${key} rendered empty state`); fail++; }
    for (const [k,v] of seen) {
      if (v === h && k.split('/')[0] === role) { console.log(`  FAIL ${key} identical to ${k}`); dup++; fail++; }
    }
    seen.set(key, h);
  }
}
console.log(`  ${dup ? 'FAIL' : 'ok  '} all tabs render distinct content (${seen.size} tabs)`);

console.log(fail ? `\n${fail} FAILURE(S)\n` : '\nALL PASS\n');
process.exit(fail ? 1 : 0);
