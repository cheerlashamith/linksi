/**
 * Linksi — interaction test
 * ---------------------------------------------------------------------------
 * Mounts the real app in jsdom and drives it the way a user would: click the
 * login CTA, switch tabs, type into search, open a modal, press Escape, save an
 * item and reload to prove persistence.
 *
 *     npm run interact
 *
 * Render tests prove a screen paints. This proves the app actually responds.
 */

import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const RAW = fs.readFileSync(path.resolve(process.cwd(), 'public/data/linkedin.json'), 'utf8');

const dom = new JSDOM('<!DOCTYPE html><html><body><div id="root"></div></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
});

const { window } = dom;
const g = globalThis as any;
g.window = window;
g.document = window.document;
Object.defineProperty(g, 'navigator', { value: window.navigator, configurable: true, writable: true });
g.HTMLElement = window.HTMLElement;
g.Element = window.Element;
g.Node = window.Node;
g.getComputedStyle = window.getComputedStyle;
g.requestAnimationFrame = (cb: FrameRequestCallback) => window.setTimeout(() => cb(performance.now()), 0);
g.cancelAnimationFrame = (id: number) => window.clearTimeout(id);
g.KeyboardEvent = window.KeyboardEvent;
g.MouseEvent = window.MouseEvent;
g.Event = window.Event;
g.location = window.location;
g.history = window.history;
g.localStorage = window.localStorage;
g.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
window.matchMedia = g.matchMedia;
g.fetch = async (url: string) => {
  if (String(url).includes('linkedin.json')) {
    return { ok: true, status: 200, json: async () => JSON.parse(RAW) } as any;
  }
  return { ok: false, status: 404, statusText: 'Not Found', json: async () => ({}) } as any;
};
g.URL.createObjectURL = () => 'blob:stub';
g.URL.revokeObjectURL = () => {};
g.IS_REACT_ACT_ENVIRONMENT = true;

/* eslint-disable @typescript-eslint/no-var-requires */
const React = require('react');
const { createRoot } = require('react-dom/client');
const { act } = require('react');
const App = require('../src/app/App').default;

let fail = 0;
const ok = (name: string, cond: boolean, detail = '') => {
  console.log(`  ${cond ? 'ok  ' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`);
  if (!cond) fail++;
};

const root = createRoot(document.getElementById('root'));
const flush = async (ms = 40) => {
  await act(async () => {
    await new Promise((r) => setTimeout(r, ms));
  });
};

const text = () => document.body.textContent ?? '';
const $ = (sel: string) => document.querySelector(sel) as HTMLElement | null;
const $$ = (sel: string) => Array.from(document.querySelectorAll(sel)) as HTMLElement[];
const byText = (needle: string, sel = 'button') =>
  $$(sel).find((el) => (el.textContent ?? '').toLowerCase().includes(needle.toLowerCase())) ?? null;

const click = async (el: HTMLElement | null) => {
  if (!el) throw new Error('element not found');
  await act(async () => {
    el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await new Promise((r) => setTimeout(r, 30));
  });
};

const type = async (el: HTMLInputElement, value: string) => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
  await act(async () => {
    setter?.call(el, value);
    el.dispatchEvent(new window.Event('input', { bubbles: true }));
    await new Promise((r) => setTimeout(r, 300)); // clear the debounce
  });
};

const key = async (k: string, opts: any = {}) => {
  await act(async () => {
    document.dispatchEvent(new window.KeyboardEvent('keydown', { key: k, bubbles: true, ...opts }));
    await new Promise((r) => setTimeout(r, 40));
  });
};

async function main() {
  console.log('\nBOOT');
  await act(async () => {
    root.render(React.createElement(App));
  });
  // the stubbed fetch resolves almost immediately, so the loading frame may be
  // skipped; assert the app booted into a valid state instead
  ok('booted without crashing', text().length > 0);

  await flush(120);
  ok('dataset resolved, login rendered', text().includes('Choose your view'));
  ok('login shows real employer', /Tata Consultancy/.test(text()));

  console.log('\nLOGIN');
  const enter = byText('Enter as');
  await click(enter);
  await flush(320);
  ok('entered the portal', !text().includes('Choose your view'));
  ok('student dashboard visible', text().includes('Strongest matches'));
  ok('URL reflects the view', window.location.hash.startsWith('#/student/'), window.location.hash);

  console.log('\nNAVIGATION');
  await click(byText('Opportunities'));
  await flush(80);
  ok(
    'opportunities tab opened',
    /hiring organisations in the alumni network/i.test(text()) && Boolean($('input[aria-label="Search opportunities"]'))
  );
  ok('hash updated', window.location.hash.includes('opportunities'), window.location.hash);

  const cardsBefore = $$('.linksi-card').length;
  ok('cards rendered', cardsBefore > 5, `${cardsBefore} cards`);

  console.log('\nSEARCH');
  const search = $('input[aria-label="Search opportunities"]') as HTMLInputElement | null;
  ok('search input present', Boolean(search));
  if (search) {
    await type(search, 'wipro');
    await flush(60);
    ok('search narrowed the list', /Wipro/i.test(text()), 'Wipro visible');
    const n = $$('.linksi-card').length;
    ok('fewer cards after search', n < cardsBefore, `${n} vs ${cardsBefore}`);
    await type(search, 'zzzznotreal');
    await flush(60);
    ok('empty state on no match', text().includes('No employers match'));
    await type(search, '');
    await flush(60);
  }

  console.log('\nDEEP SEARCH (beyond the old 80-company cap)');
  if (search) {
    await type(search, 'genpact');
    await flush(60);
    ok('finds employer outside the top 80', /Genpact/i.test(text()));
    await type(search, '');
    await flush(60);
  }

  console.log('\nMODAL');
  const details = byText('Details');
  await click(details);
  await flush(80);
  ok('modal opened', Boolean($('[role="dialog"]')));
  ok('modal explains the score', text().includes('Why this score'));
  await key('Escape');
  await flush(80);
  ok('Escape closes the modal', !$('[role="dialog"]'));

  console.log('\nPERSISTENCE');
  // scope to a card action, not the "Saved" nav item
  const save = $$('.linksi-card button').find((b) => (b.textContent ?? '').trim() === 'Save');
  await click(save ?? null);
  await flush(80);
  const stored = window.localStorage.getItem('linksi.saved.opportunities');
  ok('save written to localStorage', Boolean(stored && JSON.parse(stored).length === 1), stored ?? 'null');

  console.log('\nCOMMAND PALETTE');
  await key('k', { ctrlKey: true });
  await flush(80);
  ok('palette opens on Ctrl-K', Boolean($('[aria-label="Command palette"]')));
  const paletteInput = $('[aria-label="Command palette"] input') as HTMLInputElement | null;
  if (paletteInput) {
    await type(paletteInput, 'cognizant');
    await flush(60);
    ok('palette finds employers', /Cognizant/i.test(text()));
  }
  await key('Escape');
  await flush(80);
  ok('Escape closes palette', !$('[aria-label="Command palette"]'));

  console.log('\nRELOAD → STATE RESTORED');
  const tabBeforeReload = window.location.hash.split('/')[2] ?? 'overview';
  await act(async () => {
    root.unmount();
  });
  const root2 = createRoot(document.getElementById('root'));
  await act(async () => {
    root2.render(React.createElement(App));
  });
  await flush(160);
  ok('session survived reload (no login screen)', !text().includes('Choose your view'));
  ok('landed on the tab from the URL', window.location.hash.includes(tabBeforeReload), window.location.hash);
  const savedNow = window.localStorage.getItem('linksi.saved.opportunities');
  ok('saved item survived reload', Boolean(savedNow && JSON.parse(savedNow).length === 1));

  console.log('\nROLE SWITCH');
  await click(byText('Exit'));
  await flush(120);
  ok('logged out to login screen', text().includes('Choose your view'));
  const tpoBtn = byText('Placement Officer');
  await click(tpoBtn);
  await click(byText('Enter as'));
  await flush(320);
  ok('TPO dashboard rendered', text().includes('Placement Command Center'));
  ok('TPO charts present', $$('svg').length > 3, `${$$('svg').length} svg`);

  await click(byText('Employers'));
  await flush(100);
  ok('employer list paginates', /Load \d+ more/.test(text()), 'pagination control present');
  ok('shows full employer count', /85[0-9] employers|854/.test(text()));

  console.log('\nHOD');
  await click(byText('Exit'));
  await flush(120);
  await click(byText('Head of Department'));
  await click(byText('Enter as'));
  await flush(320);
  ok('HOD dashboard rendered', text().includes('Departmental Executive Suite'));
  ok('trend chart drawn', $$('svg path').length > 0);

  console.log('\nNO PLACEHOLDER LEAKS');
  const body = text();
  ok('no NaN in live DOM', !body.includes('NaN'));
  ok('no undefined in live DOM', !body.includes('undefined'));
  ok('no dummy names', !/Aarav Sharma|Priya Nair|Kavya Reddy/.test(body));

  console.log(fail ? `\n${fail} FAILURE(S)\n` : '\nALL PASS\n');
  process.exit(fail ? 1 : 0);
}

main().catch((e) => {
  console.error('\nCRASHED:', e);
  process.exit(1);
});
