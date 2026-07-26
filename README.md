# Linksi — Where Expertise Meets Connectivity

A placement portal that reads its intelligence from an institute's **real alumni
LinkedIn network** instead of sample data. Three dashboards — Student, TPO, HOD —
over one shared dataset of **1,563 alumni across 854 employers**.

```bash
npm install
npm run dev       # http://localhost:5173
npm run verify    # typecheck + build + render smoke test
```

---

## The data

Everything the app displays is counted from `filess/sasi.json`, a LinkedIn export
for Sasi Institute of Technology & Engineering.

| | |
|---|---|
| Alumni profiles | 1,563 |
| With a current employer | 1,296 (82.9%) |
| Distinct employers | 854 |
| Distinct skills | 3,992 |
| Locations | 255 |
| Graduating batches | 2001 – 2028 |
| Largest employers | TCS 50 · Wipro 36 · Infosys 31 · Cognizant 19 · HCLTech 17 |

### Pipeline

```
filess/sasi.json          raw export, 11 MB, gitignored (contains emails)
        │
        ▼  npm run data          scripts/processLinkedIn.mjs
src/app/data/linkedinProcessed.json   262 KB, PII-stripped, committed
        │
        ▼
src/app/data/linkedin.ts       typed access layer — the app's only data source
```

The generator is **deterministic** (no `Math.random`, no `Date.now`) and
**never reads the email fields**. Alumni rows ship as index tuples against a
shared string pool, which halves the payload — `linkedin.ts` rehydrates them.

Run `npm run data:report` to print the full distribution tables.

### No invented data

A LinkedIn export contains no salary, CGPA, application status or interview
schedule. Rather than fabricate those, the app surfaces what the export
genuinely proves:

| Instead of a made-up… | The app shows |
|---|---|
| "₹32 LPA package" | Employer headcount band, industry, alumni footprint |
| "92% match score" | Skill overlap weighted by real demand across the network, with the matched and missing skills listed |
| "Applied / Shortlisted / Offer" | Tracked opportunities, and the alumni who can actually refer you |
| Faculty mentor names | 818 alumni at senior level or above with a reachable public profile |
| Placement-rate targets | Share of each graduating cohort with a verified employer |

Employer tiers (Flagship / Core / Emerging) are derived from alumni footprint
plus verified headcount — not assigned by hand.

---

## Design system

**Exactly four colours.** Every other value in the stylesheet is one of these
four composited over another at a stated ratio; there is no fifth hue anywhere
in the app.

| Token | Hex | Role |
|---|---|---|
| `--heritage` | `#6B1029` | ink, primary, chrome |
| `--gold` | `#C9A227` | accent, emphasis |
| `--cream` | `#FBF6F1` | canvas |
| `--border` | `#E7D2C0` | dividers, hairlines |

Derived scales — each one verified as a true composite:

```
--ink-70   #965565   heritage 70% over cream      5.2:1   AA body
--ink-55   #AC757F   heritage 56% over cream      3.5:1   AA large / meta
--ink-08   #EFE4E1   heritage  8% over cream      surface tint
--gold-ink #856B1A   gold 66% over black          4.8:1   AA body
--gold-12  #F5EDD9   gold 12% over cream          surface tint
--border-strong #D7B9AC  border 87% + heritage 13%
--heritage-warm #7C2A29  heritage 82% + gold 18%  gradient partner
```

Because the palette has no green or red, status is carried by **gold vs.
heritage** rather than by hue — which also keeps the UI legible to
colour-blind users. Every text token meets WCAG AA on all three surfaces.

Components reference tokens only; the sole literal hex values in the whole
`src/**/*.tsx` tree are the four swatch chips on the login screen.

### Typography

**Libre Baskerville** on every element. Tailwind v4 resolves its defaults from
`@theme`, so `--font-sans`, `--font-serif` and `--default-font-family` are all
overridden — nothing can silently fall back to a system sans. The webfont is
loaded via `<link>` in `index.html` (a nested `@import` inside the stylesheet is
dropped by the bundler — an easy bug to miss).

Baskerville runs wide at small sizes, so `.text-micro` and `.text-tiny` add
compensating letter-spacing.

### Motion

| | |
|---|---|
| Cards | `translateY(-3px)` + shadow, gold→heritage hairline wipes in on hover |
| Buttons | Lift, centre-blooming ripple, gold shimmer sweep on primary |
| Badges | `scale(1.06)` |
| Meters | Grow from zero, staggered by row index |
| Lists | `.stagger` fades children in sequence |
| Nav | Active item slides 2px and gains a gold icon |
| Live dot | Pulsing ring |

All of it collapses under `prefers-reduced-motion: reduce`.

---

## Dashboards

**Student** — matched opportunities with an explainable score, referral paths
(prioritising alumni in the same city), skill-gap analysis against real network
demand, and a searchable directory of all 1,563 profiles. You can switch into
any profile to see the portal through their data.

**TPO** — employer network with tier filters, searchable talent pool, geographic
distribution, and analytics on cohort employment, seniority and skill supply.
Clicking an employer lists the alumni working there with direct LinkedIn links.

**HOD** — cohort outcomes per graduating year, department splits derived from
recorded majors, curriculum signal from the skills graduates actually hold, and
the employer pipeline. The cohort chart notes that recent-batch dips are
reporting lag, not an outcomes drop.

---

## Verification

`npm run smoke` server-renders all 16 screens against the real dataset and
asserts each one is distinct, non-empty and free of placeholder content:

```
LOGIN / STUDENT / TPO / HOD      16 screens rendered
DATA ASSERTIONS                  1563 alumni · 854 companies · deterministic matching
RENDERED CONTENT                 no NaN · no undefined · no dummy names · no emails
PER-TAB UNIQUENESS               all 15 tabs render distinct content
```

This exists because an empty dashboard renders perfectly happily — the smoke
test is what catches it.

Build output: **489 KB JS (160 KB gzip), 29 KB CSS (7 KB gzip)**.

---

## Privacy

`filess/` is **gitignored**. The raw export contains 195 personal and work email
addresses belonging to real people and must not be committed.

The generated `linkedinProcessed.json` is safe to commit: it contains names,
public LinkedIn handles, employers and skills — the substance of a public
profile — and **zero email addresses**. The generator never reads those fields.

> ⚠️ The raw dumps were committed to this repository's **initial commit** before
> `.gitignore` covered them, so they remain in the public git history even though
> the working tree no longer tracks them. Removing them requires a history
> rewrite (`git filter-repo --path filess/ --invert-paths`) plus a force-push,
> and ideally making the repository private. See the note at the end of the PR.

## Stack

React 18 · Vite 6 · Tailwind 4 · TypeScript (strict) · lucide-react. No UI kit.
