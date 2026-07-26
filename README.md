# Linksi — Where Expertise Meets Connectivity

A placement portal that reads its intelligence from an institute's **real alumni
LinkedIn network** instead of sample data. Three dashboards — Student, TPO, HOD —
over one shared dataset of **1,563 alumni across 854 organisations**.

```bash
npm install
npm run dev       # http://localhost:5173
npm run verify    # typecheck + build + render tests + interaction tests
```

---

## The data

Everything the app displays is counted from `filess/sasi.json`, a LinkedIn export
for Sasi Institute of Technology & Engineering.

| | |
|---|---|
| Alumni profiles | 1,563 |
| With a current employer | 1,296 (82.9%) |
| Distinct organisations | 854 |
| — of which hiring employers | 823 |
| — of which places of study | 29 |
| Distinct skills | 3,992 |
| Locations | 255 |
| Job titles | 762 |
| Graduating batches | 2001 – 2028 |
| Largest employers | TCS 50 · Wipro 36 · Infosys 31 · Cognizant 19 · HCLTech 17 |

### Pipeline

```
filess/sasi.json            raw export, 11 MB, gitignored (contains emails)
        │
        ▼  npm run data            scripts/processLinkedIn.mjs
public/data/linkedin.json   720 KB (157 KB gzip), PII-stripped, committed
        │
        ▼  fetched at runtime
src/app/data/build.ts       pure builder → the app's only data source
```

The dataset is **fetched as a static asset**, not inlined, so the JS bundle stays
at 260 KB and first paint isn't blocked on parsing 720 KB of JSON.

The generator is **deterministic** (no `Math.random`, no `Date.now`) and **never
reads the email fields**. Alumni rows ship as index tuples against a shared
string pool, which roughly halves the payload; `build.ts` rehydrates them.

Run `npm run data:report` to print the full distribution tables.

### No invented data

A LinkedIn export contains no salary, CGPA, application status or interview
schedule. Rather than fabricate those, the app surfaces what the export
genuinely proves:

| Instead of a made-up… | The app shows |
|---|---|
| "₹32 LPA package" | Employer headcount band, industry, alumni footprint |
| "92% match score" | Skill overlap weighted by real demand, **shrunk by evidence depth**, with every input listed under "Why this score" |
| "Applied / Shortlisted / Offer" | Saved opportunities and the named alumni who can actually refer you |
| Faculty mentor names | 818 alumni at senior level or above with a reachable public profile |

**Match scoring** combines three signals: how much of an employer's real skill
profile you cover (weighted by network-wide demand), whether a referral path
exists, and how much evidence backs the employer at all. That last term matters —
an employer known through one alumnus exposes only that person's skill list, so a
"100% overlap" there is far weaker than a partial overlap across fifty. Scores
shrink toward the mean as `n/(n+3)`, and any employer with fewer than four
profiles says so in its explanation.

**Universities are not employers.** 29 rows in the export are places of study;
listing them as openings ("Masters Student at Nottingham Trent") was misleading,
so they're excluded from the opportunity board while still counting toward
network totals.

---

## Features

**Global command palette** — `⌘K` / `Ctrl-K` from anywhere. Searches 1,563
alumni, 823 employers and every dashboard section, with arrow-key navigation.

**Hash routing** — every view is linkable and survives refresh and the Back
button (`#/student/opportunities`).

**Persistence** — saved opportunities and the TPO outreach shortlist are kept in
`localStorage` and survive a reload.

**Charts** — dependency-free inline SVG: animated trend lines with hover
tooltips, interactive donuts, and hoverable column charts. A charting library
would have weighed more than the dataset.

**CSV export** — the TPO employer view exports whatever is currently filtered.

Plus debounced search, "load more" pagination, empty states, toasts, skeleton
loaders, and modals with Escape-to-close, focus trapping and scroll lock.

### Dashboards

**Student** — matched opportunities with explainable scoring, referral paths
(prioritising alumni in your city), skill-gap analysis showing how many employers
each missing skill would unlock, a searchable directory of all 1,563 profiles,
and a saved shortlist. You can open any profile and view the portal as them.

**TPO** — employer network with tier filters and sorting, searchable talent pool,
geographic distribution, cohort trend charts, and analytics on seniority and
skill supply. Clicking an employer lists the alumni working there.

**HOD** — cohort outcomes per graduating year, department splits derived from
recorded majors, curriculum signal from the skills graduates actually hold, and
the employer pipeline.

---

## Design system

**Exactly four colours.** Every other value is one of these four composited over
another at a stated ratio; there is no fifth hue in the app.

| Token | Hex | Role |
|---|---|---|
| `--heritage` | `#6B1029` | ink, primary, chrome |
| `--gold` | `#C9A227` | accent, emphasis |
| `--cream` | `#FBF6F1` | canvas |
| `--border` | `#E7D2C0` | dividers, hairlines |

```
--ink-70   #965565   heritage 70% over cream      5.2:1   AA body
--ink-55   #AC757F   heritage 56% over cream      3.5:1   AA large / meta
--gold-ink #856B1A   gold 66% over black          4.8:1   AA body
--border-strong #D7B9AC  border 87% + heritage 13%
--heritage-warm #7C2A29  heritage 82% + gold 18%  gradient partner
```

Because the palette has no green or red, **status is carried by gold vs.
heritage** rather than hue — which also keeps the UI legible to colour-blind
users. Every text token meets WCAG AA on all three surfaces. Charts ramp through
heritage → gold rather than introducing new colours.

Components reference tokens only; the sole literal hex values in `src/**/*.tsx`
are the four swatch chips on the login screen.

### Typography

**Libre Baskerville** on every element. Tailwind v4 resolves defaults from
`@theme`, so `--font-sans`, `--font-serif` and `--default-font-family` are all
overridden — nothing can silently fall back to a system sans. The webfont loads
via `<link>` in `index.html` (a nested `@import` inside the stylesheet is dropped
by the bundler — an easy bug to miss).

### Motion

Card hover lift with a gold hairline wipe · button ripple and shimmer · badge
scale · staggered list entry · meters that grow from zero · chart line-draw and
column-grow on mount · pulsing live dot · shimmer skeletons. All of it collapses
under `prefers-reduced-motion: reduce`.

---

## Verification

`npm run verify` runs four gates: **83 checks**, all green.

```
npm run typecheck   TypeScript strict, zero errors
npm run build       260 KB JS (74 KB gzip) · 33 KB CSS (7.5 KB gzip)
npm run smoke       server-renders all 17 screens against the real dataset
npm run interact    drives the real app in jsdom like a user
```

`smoke` asserts every screen is distinct, non-empty and free of placeholder
content — an empty dashboard renders perfectly happily, so this is what catches
it. It also guards the data invariants: all 854 companies shipped, no
universities on the opportunity board, thin-evidence employers held back.

`interact` clicks the login CTA, switches tabs, types into search, opens a modal,
presses Escape, saves an item, reloads the app and asserts the session, URL and
saved item all survived.

## Privacy

`filess/` is **gitignored**. The raw export contains 195 personal and work email
addresses belonging to real people. The generated dataset contains names, public
LinkedIn handles, employers and skills — the substance of a public profile — and
**zero email addresses**. The generator never reads those fields.

> ⚠️ The raw dumps were committed to this repository's **initial commit** before
> `.gitignore` covered them, so they remain in the public git history. Removing
> them requires `git filter-repo --path filess/ --invert-paths` plus a
> force-push, and ideally making the repository private.

## Stack

React 18 · Vite 6 · Tailwind 4 · TypeScript (strict) · lucide-react. No UI kit,
no charting library, no state library.
