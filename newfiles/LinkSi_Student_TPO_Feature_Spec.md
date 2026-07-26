# LinkSi Skylynx — Student & TPO Dashboard Feature Specification

**Scope**: Phase 1 (Student + TPO dashboards). HOD dashboard is Phase 2 — noted at the end so the architecture doesn't need rework later.
**Existing foundation**: Next.js/React frontend, `framer-motion` UI, Neo4j + GraphRAG backend already grounding matches in a ~3,000-record LinkedIn alumni export. This spec extends that foundation — it doesn't replace it.

---

## 0. The principle everything else depends on: verifiable, not vibes-based, AI

You asked the right question twice: *how do we know a match score is real and not the model hallucinating a number that sounds plausible?* This has to be answered architecturally, not with a disclaimer in the UI.

### 0.1 Separate the number from the narrative

The failure mode you're worried about happens when one LLM call both computes a score and explains it in the same breath — nothing stops it from inventing "92% match" the same way it could invent a fake citation. The fix is to never let the LLM be the source of the number.

| Layer | What it does | Can it hallucinate? |
|---|---|---|
| **Deterministic scoring engine** | Runs a fixed, auditable formula against the graph: weighted overlap of required vs. possessed skills, CGPA delta, project-domain relevance, eligibility branch filters. Pure arithmetic on graph query results — same inputs always produce the same score. | No — it's a calculation, not a generation |
| **Explanation agent (LLM)** | Takes the *already-computed* score plus the graph nodes that fed it, and writes a plain-English rationale. It is not allowed to state a percentage that didn't come from the scoring engine. | Only in wording, never in the number |
| **Citation binder** | Every claim the explanation agent makes ("matches on React, Node.js") is checked against the actual graph edges before rendering. If the LLM cites a skill the graph doesn't have, that sentence is dropped or flagged red, not shown as fact. | This is the guardrail, not a policy — it's code |

Concretely: a job requires `{React, Node.js, CGPA ≥ 8.0}`. The scoring engine queries the student's graph node, finds `HAS_SKILL: React`, `HAS_SKILL: Node.js`, `CGPA: 8.6`, and computes `match = 91%` from your weight formula. The LLM is then given *that* 91% and those *specific* matched/missing skills, and asked only to phrase it naturally. It cannot change the number.

### 0.2 Show the receipts, not just the badge

Both dashboards should let the user expand any score into its components — this is the single highest-leverage UI feature in the whole platform, because it converts "trust me" into "check for yourself":

```
Match: 91%
├─ Skills: 2/2 required matched (React ✓, Node.js ✓)      → 60 pts
├─ CGPA: 8.6 vs. required 8.0                              → 20 pts
├─ Project relevance: 2 of 3 projects tagged "full-stack"  → 11 pts
└─ Source: graph query #a41f, run 09:14 IST, 3 nodes read
```

That last line — a query ID and timestamp — matters more than it looks. It means a TPO can ask "why did this student get 91%?" and get a reproducible answer, not "the AI said so."

### 0.3 Human-in-the-loop is a gate, not a suggestion

Your professor's point is the correct one and it should be non-negotiable in the architecture, not a UI toggle someone can leave off: **no autonomous agent action that leaves the system (an email, a notification blast, a status change visible to a company) fires without an explicit human click.** Read-only insight generation (scores, summaries, rationale) can happen freely — it's cheap to show and cheap to be wrong about, because a human sees it before acting. Anything that sends something externally is gated. This is what the "Human approval gate" in the architecture diagram represents.

### 0.4 Confidence, not false precision

Not every score should look equally certain. If a student's resume claims a skill the graph can't independently verify (no project, no course tag, no alumni endorsement), the engine should down-weight it and the UI should visually distinguish "verified" vs. "self-reported, unverified" attributes — a hollow vs. filled badge, for instance — rather than blending them into one confident-looking number.

---

## 1. Multi-agent architecture

Five specialized agents behind one orchestrator, all subordinate to the deterministic engine and the approval gate described above.

| Agent | Owns | Reads | Writes (gated) |
|---|---|---|---|
| **Orchestrator** | Routes requests, holds conversation state, decides which sub-agent(s) to invoke | User intent, session context | — |
| **Match engine** | Deterministic scoring (0.1 above) | Neo4j graph | Score cache (internal only) |
| **Resume agent** | Resume parsing, JD-based rewriting, skill-gap detection | Uploaded resume, target JD, graph | Suggested resume draft (student must accept) |
| **Interview agent** | Mock interview question generation, live answer evaluation, resume-claim verification | Resume, transcript | Interview report (visible, not sent anywhere) |
| **Outreach agent** | Drafts alumni/HR emails from templates, finds contacts | Contact DB, template library | **Outbound email — gated** |
| **Lead-gen agent** | Surfaces new company/alumni connection opportunities | Alumni graph, company DB | Lead card (TPO reviews before contacting) |

Each agent call is logged with: agent name, input summary, output, timestamp, and — for gated actions — who approved it and when. This log is what powers the TPO's "AI Agent Activity Center" in section 3.4.

---

## 2. Student Dashboard features

### 2.1 AI job matching (LinkedIn-grounded, explainable)
**User story**: *As a student, I want to see jobs ranked by how well I actually fit them, and be able to check that the ranking isn't made up.*
- Job feed pulled from the TPO-curated postings (not raw LinkedIn scraping — see §5.3 on why).
- Every match card shows the score plus a "Why this score?" expand, per §0.2.
- Filters: role type, package range, deadline urgency, eligibility-verified only.
- **Trust affordance**: a small "verified against your graph profile" tag vs. "based on self-reported resume data" tag on each matched skill.

### 2.2 Resume analyzer
**User story**: *As a student, I want to know if my resume actually holds up, not just get generic tips.*
- Parses resume into structured fields (skills, projects, experience, education).
- Flags gaps against industry-standard skill sets for the student's target roles.
- Cross-checks claimed skills against verifiable signals: linked GitHub repos, CodeChef/LeetCode profiles, project descriptions, course transcripts. A skill with zero supporting signal is marked "unverified — consider adding a project" rather than silently accepted.

### 2.3 Resume customization per job description
**User story**: *As a student, when I apply to a specific job, I want my resume reworded with the keywords that actually help me get shortlisted for that role — without lying about what I've done.*
- Takes the target JD + the student's verified project/skill data.
- Rewrites bullet points to surface matching keywords **only where the underlying work supports the claim** — the resume agent is explicitly constrained from inventing achievements or skills not present in the source data.
- Produces a diff view (original vs. customized) so the student approves every change line-by-line before export — this is the human-in-the-loop gate applied to the student's own resume.

### 2.4 AI mock interview + resume-fraud detection
**User story**: *As a student, I want realistic interview practice. As a platform, we need to know if a student is claiming skills they don't have, because that hurts everyone's placement credibility.*
- Interview questions generated from the student's own resume claims — if the resume says "built a recommendation engine," the agent asks specifics about it (dataset, evaluation metric, tradeoffs made).
- Vague or evasive answers to specifics on a claimed skill lower that skill's confidence score (feeds back into §0.4), rather than triggering a punitive "fraud" label — the goal is calibration, not accusation.
- Output: an interview readiness report + an updated skill-confidence map, both visible only to the student unless they choose to share with the TPO (privacy default: private).
- **Known loophole to design against**: a student could answer using another tool in a second window. Mitigation isn't full lockdown (that's an arms race you'll lose) — it's making the *report* useful enough on its own merits that gaming it defeats the student's own purpose. Consider randomized follow-up depth rather than a fixed question bank.

### 2.5 Alumni connect
**User story**: *As a student, I want to reach out to an alumnus at a company I'm targeting, and get mentoring, without cold-emailing a stranger.*
- Browse alumni by company, role, or department, pulled from the existing GraphRAG alumni dataset.
- "Request mentoring" sends a **templated, TPO-visible** request — not a free-form autonomous message. Human-in-the-loop applies here too: the alumnus opts in, the TPO can see the request was made, nothing is sent on the student's behalf without their explicit send action.

### 2.6 Lead visibility (student-facing)
- When the TPO's lead-gen pipeline (§3.2) converts a company connection into an active hiring pipeline, students in eligible branches see it surface as a new opportunity with a "why you're eligible" breakdown — same explainability principle as §2.1.

### 2.7 Smart notifications
- TPO-curated + AI-filtered: the TPO defines eligible pools (§3.3), the AI ranks urgency (deadline proximity, match strength) within that pool — it doesn't decide *who* is eligible unilaterally.

---

## 3. TPO Dashboard features

### 3.1 HR / alumni / company contacts (CRM layer)
**User story**: *As a TPO, I need one place that shows every company relationship — who we know there, how strong the relationship is, and who owns it.*
- Contact records: company, HR contact(s), alumni working there, relationship strength (auto-computed from alumni count + recent hire velocity + response history), last interaction date, owner (which TPO staff member).
- "Where our alumni are" view: a company-first view showing alumni headcount and recent hires per company — this is explicitly what you asked for.
- Relationship health indicator: flags companies that used to hire actively but have gone quiet (no postings in N months), so TPOs know where to re-engage before the pipeline dies quietly.

### 3.2 Lead generation & pipeline
**User story**: *As a TPO, I want the system to surface promising new company connections, not just track ones I already know about.*
- **Definition used throughout**: a *lead* is a proposed, not-yet-confirmed connection between the college and a company — sourced either from an alumnus now working there, or from a company actively hiring for skills your student pool has.
- Lead-gen agent (§1) proposes leads with a rationale ("3 alumni now at this company, 2 hired in the last 6 months, none currently engaged for campus hiring") — same explainability pattern as match scores.
- Pipeline stages: `Proposed → Contacted → Responding → Active partner → Dormant`. Kanban-style board, drag between stages.
- Every stage transition that involves outbound contact (Proposed → Contacted) goes through the approval gate — the agent drafts the outreach, a TPO staff member sends it.
- Leads feed alumni mentoring requests (§2.5) once a connection goes active — a lead isn't just about hiring, it's also a channel for mentoring capacity.

### 3.3 Eligible-student filter builder
**User story**: *As a TPO, I need to pull "CGPA above 8, CSE branch, knows React" in seconds, not by scrolling a spreadsheet.*
- Composable filter chips: CGPA threshold, branch/department, specific skills (AND/OR logic), graduation year, placement status (already placed / actively seeking), verified-skill-only toggle.
- Save filter sets as reusable segments (e.g., "Google SDE eligible pool") that auto-update as student data changes.
- Export segment to CSV or push directly as the eligible pool for a new job posting.

### 3.4 AI Agent Activity Center
**User story**: *As a TPO, I need to see everything the AI has done or is proposing to do — I don't want a black box making decisions about students and companies I'm responsible for.*
- A dedicated panel: click any AI-driven action (a match run, a drafted email, a lead proposal) and a right-side chat panel opens showing:
  - **Lifecycle summary** — what triggered this agent run, what it decided, current status.
  - **Agent conversation** — the actual reasoning trace / conversation turns, not just the final output.
  - **Student summary** — if the action touched a specific student, their relevant profile snapshot at the time of the decision.
  - **Industry communication** — any outbound message tied to this action, with send status (drafted / pending approval / sent / responded).
- This is the direct implementation of "TPO can see every AI agent message" from your notes, plus the observability requirement from §6.

### 3.5 Autonomous outreach with approval gate
**User story**: *As a TPO, I want to hand the agent a template and a target list and have it draft the emails — but I still click send.*
- TPO selects a template + a target list (alumni, HR contacts, or a filtered student segment).
- Outreach agent finds/confirms contact details, fills the template with context-specific details (student's match rationale, company's recent hiring activity), and queues a batch for review.
- TPO reviews the batch (bulk-approve or edit individually) before anything sends — this is the gate from §0.3 in its most consequential form, because outbound email to a company is reputational risk if it's wrong.

### 3.6 "Wow factor" additions worth considering
These weren't in your notes but follow naturally from what you're already building, and are the kind of thing that reads as genuinely useful rather than decorative:
- **Placement funnel analytics**: applied → shortlisted → interviewed → offered, by department and by company, so a TPO can see where students are dropping off.
- **Company health score**: combines relationship strength (§3.1) with hiring velocity to flag which partnerships need attention this week — a prioritized "who to call today" list instead of a static contact book.
- **Cross-department benchmarking**: which departments are outperforming placement expectations given their student profile, useful for internal reporting to the HOD/director.
- **Predictive deadline risk**: flags eligible students who haven't applied to a closing-soon posting they're a strong match for — a nudge list, not an auto-apply.

---

## 4. Cross-cutting: what "human in the loop" looks like in the UI

To make §0.3 concrete rather than a slogan:

| Action type | Who acts | AI's role |
|---|---|---|
| View match score / rationale | Read-only, always visible | Computes + explains |
| Resume rewrite | Student clicks accept per line | Drafts |
| Mock interview | Student takes it | Conducts + scores |
| Alumni mentoring request | Student clicks send | Fills template |
| TPO → company/alumni email | TPO clicks send (individually or bulk-approve) | Drafts + finds contacts |
| Lead stage change (Proposed → Contacted) | TPO approves | Proposes + drafts outreach |
| Student eligibility for a posting | TPO's filter rules decide | Ranks within TPO-defined pool, doesn't define the pool |

---

## 5. Third-party integrations

| Service | Used for | Notes |
|---|---|---|
| **Claude (Anthropic API)** | Orchestrator + all sub-agents' reasoning/generation layer | Keep the scoring engine (§0.1) outside the LLM call entirely — it should be a plain function, with Claude only consuming its output. |
| **EmailBison** | Outbound email delivery/tracking for the outreach agent | Good fit for deliverability + open/reply tracking, which feeds the "industry communication" status in §3.4. |
| **Zoom** | Scheduling mock interviews (human-led ones) and alumni mentoring calls | Straightforward calendar-link generation; no agent should auto-schedule without the human's calendar confirmation. |
| **LinkedIn** | Alumni/company data | **Flag this now, not later**: LinkedIn's terms restrict automated scraping and bulk data extraction. What you already have — a manually exported alumni dataset (~3,000 records) grounding the graph — is a defensible, common approach. An agent that autonomously queries LinkedIn live or scrapes profiles in real time is a different (and riskier) thing. Keep LinkedIn as a periodic, manual/consented export source, not a live API the agent calls unsupervised. |
| **Google Calendar / Calendly** (not in your notes, worth adding) | Interview slot booking | Removes a manual back-and-forth step that otherwise falls on the TPO. |

Architecturally, these are best wired in as MCP-style tool connectors behind the orchestrator (§1) rather than hardcoded into individual dashboard components — that keeps the agent layer swappable if you change providers later.

---

## 6. Non-functional requirements, made concrete

You listed six pillars — here's what each means as an actual engineering decision for this codebase, not just a word on a slide:

- **Readability**: consistent naming between the graph schema (`HAS_SKILL`, `ELIGIBLE_FOR`) and the TypeScript interfaces that consume it — a new contributor should be able to trace a UI field back to a graph property without guessing.
- **Maintainability**: the deterministic scoring formula (§0.1) lives in one place, versioned, with the weight values externalized (config, not hardcoded) — so a TPO policy change ("weight CGPA less") doesn't require a code deploy.
- **Scalability**: per-college data isolation if this ever serves more than one institution — tenant ID on every graph node, not a shared global graph.
- **Visibility**: the Activity Center (§3.4) is the visibility layer for AI actions; a parallel admin view of system health (job queue depth, agent error rate) is the visibility layer for the engineering team.
- **Security**: RBAC between student/TPO/HOD roles at the API layer, not just hidden in the UI; PII (resumes, contact emails) encrypted at rest; outbound email credentials scoped to the outreach agent only, never exposed client-side.
- **Observability**: every agent action logged with input/output/timestamp/approver (§1) — this is the same log that powers explainability in §0.2 and the Activity Center in §3.4. Build it once, use it for both trust and debugging.

---

## 7. Phasing

- **Phase 1 (this document)**: Student Dashboard + TPO Dashboard, deterministic scoring engine, approval gate, Activity Center.
- **Phase 2**: HOD Dashboard — aggregated cross-department view, built on the same graph and the same Activity Center log, so it's a new read surface rather than a new data pipeline.
- **Phase 3 (open, not yet scoped)**: multi-college support, expanded third-party integrations.

---

## 8. Open questions worth resolving before you build

1. **LinkedIn data refresh cadence** — how often is the alumni export re-pulled, and who owns re-consenting alumni whose data ages out?
2. **Interview-agent data retention** — mock interview transcripts contain a lot about a student's actual skill gaps; decide the privacy default (private-to-student, per §2.4) before you have real student data in there.
3. **Cost/latency of the two-layer trust model** — every match now costs one deterministic graph query *plus* one LLM call for the explanation. Fine at demo scale; worth load-testing before a full cohort uses it simultaneously.
4. **Who approves at scale** — if outreach volume grows, a single TPO manually approving every email batch becomes the bottleneck. Consider a "trusted template" fast-path (pre-approved templates skip individual review, only new templates need approval) once you have a track record.

---

*This spec prioritizes depth and buildability over raw length — every feature above is something you could hand to a developer as a ticket. If you want any single section (e.g., the deterministic scoring formula, or the graph schema for leads) expanded into full technical detail — API contracts, DB schema, component breakdown — say which one and I'll go deep on just that.*
