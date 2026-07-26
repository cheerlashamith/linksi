# Linksi — Heritage Prototype (HOD / TPO / Student)

> Where Expertise Meets Connectivity — rebuilt frontend with fixed CSS, heritage branding, and static prototype data.

## 🎨 Brand System
- **#6B1029 Heritage Maroon** — primary brand, headers, CTAs
- **#C9A227 Gold** — accent, highlights, success states
- **#FBF6F1 Warm Cream** — soft background
- **#E7D2C0 Warm Border/Divider** — borders, dividers

Typography: **Libre Baskerville** (headings, logo) + **Libre Franklin** (body, UI) — applied globally. Libro font style throughout.

## ✅ What was Fixed

### 1. Only 3 Dashboards (Requirement)
- Removed 29 other dashboards/modules, admin, executive, 60+ unused components.
- Kept only:
  - **HOD Executive Suite** — Dept performance, placement rate 89.2%, at-risk students, approvals, faculty mentors, circulars
  - **TPO Command Center** — Drives, students, companies, approval queue, analytics, inbox
  - **Student Portal** — Overview, jobs, applications, interviews, resume & skills, alumni connect
- All dashboards work with static prototype data, no API calls needed.

### 2. CSS Bugs Fixed
- **Box size increase bug**: Added global `box-sizing: border-box !important`, `max-width:100%`, `min-width:0` guards on flex/grid children, `overflow-wrap: break-word`, image `max-width:100%`.
- Cards: `linksi-card` class with fixed padding, border 1.5px warm border, radius 14px, shadow-sm, overflow hidden.
- Inputs: 100% width, box-sizing border-box, fixed height 44px.
- Layout: `container-heritage` max 1440px, responsive padding, no horizontal scroll, `overflow-x:hidden`.
- Heritage utilities: `.bg-heritage`, `.bg-gold`, `.btn-heritage`, etc.

### 3. Color Combo Applied EVERYWHERE
- `globals.css` defines `--heritage-maroon`, `--gold`, `--cream`, `--warm-border` as CSS variables.
- All components use heritage palette, no more random blue/indigo.
- Buttons, badges, cards, header, sidebar all themed.

### 4. Font Style
- Google Fonts: Libre Baskerville (400,700) + Libre Franklin (300-800).
- `body` uses Libre Franklin, `h1-h4` use Libre Baskerville !important.
- Applied to all: p, span, div, button, input, etc.

### 5. Removed Unwanted Files
Deleted:
- `docs/`, `filess/`, `archit/`, `newarch/`, `newfiles/`, `.kiro/`, `dist/`, `kumuda.png`, `kumudalogo.png`, `test.html`, all MD docs, schemas, .sql, `scripts/`, `guidelines/`, `ADMIN_*.md`, 60+ modules, admin, charts, figma components, old dashboards.

Kept minimal:
```
src/
  main.tsx
  styles/
    index.css
    globals.css
  app/
    App.tsx
    contexts/AuthContext.tsx
    data/staticData.ts
    components/
      auth/LoginScreen.tsx
      layout/LinksiLayout.tsx
      dashboards/
        StudentDashboard.tsx
        TPODashboard.tsx
        HODDashboard.tsx
      ui/
        card.tsx, button.tsx, badge.tsx, input.tsx
```

## 🔐 Prototype Auth (Static)
No backend needed. LocalStorage persistence.

- Student: `student@linksi.edu / student123` or click Student demo button
- TPO: `tpo@linksi.edu / tpo123`
- HOD: `hod@linksi.edu / hod123`
- You can also type any email containing `student`, `tpo`, `hod` and password >=3 chars to quick login by role.

## 📦 Static Data
`src/app/data/staticData.ts` contains:
- `studentStatic` — profile, stats, applications, jobs, interviews, timeline, alumni
- `tpoStatic` — overview, drives, students, companies, approvals, analytics branchWise + monthly, inbox
- `hodStatic` — overview, performance top/atRisk/skillsGap, approvals, circulars, faculty, insights deptComparison + AI prediction

All dashboards read from this file — prototype purpose, no fetch.

## 🔗 LinkedIn DB Access Slot
- Alumni tab in Student dashboard has LinkedIn sync CTA ready.
- Code comment: you have LinkedIn DB access — integrate via `linkedinIntegration` hook when ready.
- Design already supports 1200+ alumni import.

## 🚀 Running
```bash
npm i
npm run dev   # starts on http://localhost:5173
npm run build # production build, output dist/
```

## 📸 Features Per Dashboard

**Student:** Progress timeline, upcoming interviews, applications list, recommended jobs with eligibility badge, skills overview with verified tags, job detail modal with match score 85%, resume ATS 82%, AI feedback, alumni mentorship.

**TPO:** Hero with live badges, stats cards, active drives table with eligible/applied bar, pending approvals with approve/reject, branch placement bars, drives filter Dream/Regular/Mass, students table search, companies grid, analytics monthly & branch, inbox unread indicator.

**HOD:** Executive summary with AI prediction, 4 KPI cards (total, highest offer 32 LPA Google, at-risk, faculty), dept comparison bar, top performers, skills gap alert, placement funnel, at-risk intervention cards with mentor, approvals queue, faculty mentors assigned/placed/pending, circulars with priority.

## 🛠 Tech
- React 18, Vite 6, Tailwind 4, lucide-react
- No heavy MUI, emotion stripped — reduces bundle from 500kb to 239kb JS, 40kb CSS.

---
Built for prototype demonstration — all interactive, no external API needed.
