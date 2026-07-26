# LinkSi Skylynx — Student & TPO Product Plan

## 1. What LinkSi should solve

LinkSi should help a college placement cell work from one reliable system instead of spreadsheets, WhatsApp messages, disconnected alumni contacts, and guesswork.

There are two main users in Phase 1:

1. **Students** need the right opportunities, a clear reason why they fit, better resumes, interview preparation, and safe access to alumni mentorship.
2. **TPO staff** need a complete view of companies, HR contacts, alumni, leads, eligible students, placements, and every AI-assisted action.

The HOD dashboard is Phase 2. It will use the same data and activity history, but show department-level reporting and decisions.

---

## 2. Non-negotiable trust rules

### 2.1 AI must not invent match scores

A language model must never create a score such as “92% match.” The score must be calculated by fixed code using real data from the student profile and job requirements.

Suggested score formula:

| Factor | Weight | Evidence used |
|---|---:|---|
| Required skill match | 60 | Verified student skills vs. JD skills |
| CGPA and eligibility | 20 | Student CGPA, branch, graduation year |
| Relevant projects / experience | 20 | Project tags, internships, coursework |

Every score must show its receipts:

- skills matched and skills missing;
- CGPA and branch eligibility;
- relevant projects;
- scoring version, source/query ID, and evaluation time;
- whether profile information is verified or self-reported.

AI may explain these facts in natural language, but it cannot change the calculation.

### 2.2 Human-in-the-loop is mandatory

The AI can search, summarize, rank, draft, and recommend. It cannot send, publish, notify, or make an external commitment without a human approval.

| Activity | AI can do | Human must do |
|---|---|---|
| Job score | Calculate and explain | Review if needed |
| Resume customization | Create a suggested edit | Student accepts each edit |
| Alumni mentoring request | Fill an approved template | Student clicks Send |
| HR or alumni outreach | Find contacts and draft emails | TPO approves and sends |
| Lead stage: Proposed → Contacted | Suggest the change and draft outreach | TPO approves |
| Student notification | Prepare eligible list and message | TPO approves sending |

### 2.3 Privacy and security

- Student resume and interview reports are private to the student by default.
- A student must consent before any profile or report is shared externally.
- TPO, student, HOD, alumni, and HR roles must have separate permissions.
- Every approval, data export, and outbound communication must be recorded in an audit log.
- Sensitive data such as emails, resumes, and contact records must be protected on the server, never exposed in browser code.

---

## 3. Student Dashboard

### 3.1 Job discovery and verified matching

The Student Dashboard should be the student’s placement command centre.

1. AI-ranked job feed sorted by **verified deterministic score**.
2. “Why this score?” drawer on every job card.
3. Verified skill and self-reported skill labels shown separately.
4. Filters for role, package, location, remote/hybrid, company industry, deadline, and eligibility.
5. Save jobs to a personal shortlist.
6. Similar job recommendations based on saved and applied roles.
7. Deadline labels: urgent, soon, upcoming.
8. Eligibility pre-check before application.
9. One-click application with the best approved resume version attached.
10. Application timeline: applied → shortlisted → interview → offer → rejected.
11. Company page: company information, past college hiring, alumni working there.
12. Anonymous social proof: similar student profiles that were shortlisted, with no student names exposed.
13. Notifications for high-match jobs above a student-selected threshold.
14. Campus, referral, and permitted off-campus opportunities through the same score engine.
15. Side-by-side job comparison.
16. Historical hiring and selection rate for that company at the college.
17. Skill-gap view: “you are two verified skills away from eligibility.”
18. Calendar export for application/interview deadlines.
19. Application withdrawal before the company shortlist stage.
20. Reapply-eligible indicator for reopened jobs.

### 3.2 Resume intelligence

1. Resume upload and structured extraction: education, skills, projects, internship, achievements.
2. ATS readability and parseability check.
3. Industry-role skill gap analysis.
4. Skill verification from permitted evidence such as projects, GitHub, coding profiles, coursework, and certificates.
5. Clear “unverified” status, never a public accusation of fraud.
6. Weak bullet-point detector: vague wording, no measurable result, repetitive language.
7. Resume-to-job keyword gap report.
8. “Tailor for this job” action on every job card.
9. Job-description-based resume rewrite using only verified source facts.
10. Line-by-line original-versus-suggestion diff.
11. Student accepts or rejects every suggested change.
12. Multiple resume tracks: SDE, data/ML, core engineering, product, etc.
13. Version history and rollback.
14. ATS-safe export to PDF, DOCX, and LaTeX where supported.
15. Cover-letter draft grounded only in verified profile information.
16. Benchmarking against anonymous shortlisted profiles, without exposing other students’ PII.
17. AI-boilerplate detector so the resume still sounds like the student.

### 3.3 AI mock interview and skill confidence

1. Mock interviews based on the student’s own resume claims.
2. Technical practice by area: DSA, web development, ML, databases, systems design, core CS.
3. Behavioural/HR interview practice.
4. Company-specific question practice where the college has permitted historical data.
5. Adaptive follow-up questions when an answer is vague.
6. Interview readiness report: strengths, weak topics, next practice steps.
7. Skill-confidence map that improves or drops based on evidence and interview performance.
8. No punitive “fraud” label. The result should say “needs stronger evidence/practice.”
9. Student-only report by default; the student decides whether to share it with the TPO.
10. Session history, improvement trend, and recommended learning plan.

### 3.4 Alumni mentoring and professional network

1. Find alumni by company, role, department, graduating batch, or expertise.
2. Show where alumni work for target companies.
3. Alumni mentoring request templates.
4. Student edits and explicitly sends each request.
5. TPO-visible request status for safety and coordination.
6. Alumni opt-in availability and mentoring preferences.
7. One-to-one mentorship matching.
8. Group AMA and masterclass events.
9. Zoom/calendar booking links, confirmed by both people.
10. Follow-up, feedback, and mentorship outcome tracking.

### 3.5 Student personal intelligence

1. Career readiness score built from transparent factors, not an AI opinion.
2. Weekly action plan: jobs to apply for, skills to practise, resume tasks, interview preparation.
3. Placement timeline and milestone tracker.
4. Notifications for TPO-approved jobs and closing deadlines.
5. Personal placement analytics: applications, shortlist rate, interview rate, offers.
6. Accessible mobile-first dashboard with clear plain language.

---

## 4. TPO Dashboard

The TPO Dashboard should feel like a placement CRM, operations hub, and trustworthy AI control room in one system.

### 4.1 Company, HR, and alumni CRM

1. Unified company records.
2. HR/recruiter contacts linked to each company.
3. Alumni linked to the companies where they work.
4. “Where our alumni are” company-first map/table.
5. Alumni headcount, seniority, recent hires, and hiring history.
6. Relationship strength score based on alumni network, engagement, hiring velocity, and response history.
7. Relationship-health warning when a previously active company goes quiet.
8. Interaction timeline for calls, emails, meetings, and visits.
9. Company tags: industry, hiring tier, remote/onsite, internship/full-time.
10. Contact owner and reassignment for multiple TPO staff.
11. Last-contacted/stale relationship indicator.
12. CSV import/export, duplicate detection, and merge workflow.

### 4.2 Lead generation and partnership pipeline

A **lead** means a potential college-to-company connection that has not yet become an active partner.

1. Leads from alumni network, company hiring signals, inbound interest, and manual TPO entry.
2. AI-proposed lead card with evidence: alumni count, hiring activity, skill-pool fit, and source.
3. Lead score for conversion likelihood.
4. Kanban stages: Proposed → Contacted → Responding → Active Partner → Dormant.
5. Any stage change that triggers outbound communication requires TPO approval.
6. Lead aging alerts for untouched opportunities.
7. Source labels: alumni-referred, inbound, conference, personal network, TPO-initiated.
8. Lead conversion analytics: source, response rate, and time to partner.
9. Convert an active company connection into an alumni mentoring channel.
10. Internal notes, owner assignment, mentions, and handoff history.

### 4.3 Eligible student filters and segments

1. Filter students by CGPA, branch, graduation year, placement status, skills, projects, and verified-only skills.
2. AND/OR skill logic.
3. Live count of eligible students before saving a filter.
4. Saved reusable segments such as “Google SDE eligible pool.”
5. Automatically refreshed segment membership as student profiles change.
6. Segment overlap viewer.
7. Historical snapshots of who was eligible at a previous date.
8. Export CSV or add a segment as a job’s eligible pool.
9. Bulk actions: tag, notify after approval, assign to job, export.
10. Consent check before external profile sharing.

### 4.4 Job posting and placement management

1. Structured job creation: skills, CGPA, departments, package, location, role type, deadline.
2. AI-assisted JD extraction, with TPO review before publishing.
3. Job statuses: new, active, closing soon, closed, filled, archived.
4. Per-job eligible-student count.
5. Match-score distribution and shortlist insights.
6. Bulk import and clone prior postings.
7. TPO control over what the company can see.
8. Shortlist workflow and application outcome tracking.
9. Offer letter records, accept/decline status, joining status.
10. Multi-offer conflict and deadline view.
11. Placement drive schedule, interview slots, rooms, logistics, company visit checklist.
12. Prevent student double-booking across interview slots.

### 4.5 Outreach and email management

1. Template library: HR outreach, alumni outreach, mentoring request, lead follow-up, student notification.
2. Template variables filled from reviewed company/contact/student facts.
3. AI drafts emails in a batch; it never sends automatically.
4. TPO can edit every email before approval.
5. Individual or controlled bulk approval.
6. Scheduled sending after approval.
7. EmailBison delivery/open/reply tracking when integrated.
8. Reply detection and routing to the right TPO staff member.
9. Do-not-contact and opt-out management.
10. Optional WhatsApp/SMS channels only with institution approval and consent.

### 4.6 AI Agent Activity Center

Every agent action must be visible to TPO staff.

1. Activity feed for match, resume, interview, lead-gen, and outreach agents.
2. Filters by agent, student, company, date, status, and approver.
3. Right-side detail panel when an activity item is selected.
4. Lifecycle summary: trigger, tools/data used, proposal, current status.
5. Evidence record: scoring inputs, query/source identifiers, rule version, output.
6. Student summary snapshot when a student is involved.
7. Industry communication summary: drafted, pending approval, approved, sent, replied.
8. Central approval queue.
9. Approve, edit, reject, or request changes; rejections record a reason.
10. Agent error and exception log for engineering support.
11. Audit export for compliance and review.
12. Do not expose hidden model chain-of-thought; expose useful evidence, tool results, rule inputs, and final decisions instead.

### 4.7 Analytics and reporting

1. Placement funnel: eligible → applied → shortlisted → interviewed → offered → joined.
2. Filter funnel by company, branch, department, year, and job.
3. Company health scorecard.
4. Predictive deadline-risk list: high-match eligible students who have not applied to a closing job.
5. Package distribution: median, top decile, department comparison.
6. Year-over-year placement trends.
7. Source-of-hire reporting: campus, alumni referral, off-campus.
8. Alumni mentorship impact: participation, satisfaction, shortlist improvement.
9. Custom reports for TPO, director, and future HOD dashboard.
10. Export PDF/Excel as permitted by the backend.

### 4.8 Governance, compliance, and multi-staff collaboration

1. TPO roles: administrator, staff, read-only.
2. Full audit trail for exports, approvals, changes, messages, and logins.
3. Student consent-status tracker.
4. Data retention and archive policy for graduated students.
5. Suspicious activity / incident flag workflow.
6. Department-specific TPO ownership.
7. Shared internal task board.
8. Notes, comments, @mentions, and owner handoffs.
9. Notification rules: new lead, company response, low applications, deadline, pending approval, weekly digest.

---

## 5. Third-party integrations

| Integration | Purpose | Safety rule |
|---|---|---|
| Neo4j / GraphRAG | Alumni, company, and student relationship data | Used as evidence for scores and insights |
| Claude or another LLM | Explain scores, draft resumes, interview questions, outreach drafts | Never creates the official score or sends messages itself |
| EmailBison | Email delivery, open/reply tracking | Send only after TPO approval |
| Zoom | Mentoring and interview call links | No automatic scheduling without calendar confirmation |
| Google Calendar / Calendly | Slot booking and reminders | User confirms availability |
| LinkedIn data import | Consented/manual alumni data refresh | Do not scrape profiles or use unapproved automated extraction |
| College ERP / SIS | Student records, CGPA, branch, placement status | Secure server-side integration with role permissions |

---

## 6. Multi-agent architecture

1. **Orchestrator**: receives a request and calls the correct specialist.
2. **Deterministic match engine**: calculates official scores from rules and graph/profile facts.
3. **Resume agent**: parses and suggests truthful, job-specific resume edits.
4. **Interview agent**: creates role-specific questions and produces readiness feedback.
5. **Lead-generation agent**: proposes company/alumni opportunities with evidence.
6. **Outreach agent**: finds approved contacts and drafts communications.
7. **Approval service**: blocks all external actions until an authorised student or TPO approves.
8. **Activity/audit service**: records every agent run, evidence, approval, and outcome.

The orchestrator does not replace human decisions. It coordinates useful work and shows the evidence needed for a person to decide.

---

## 7. Implementation status today

### Implemented in the current frontend prototype

- Student job list with deterministic score calculation.
- Skill, CGPA, project, eligibility, and source breakdown in the job detail view.
- Current demo job data has explicit eligibility fields and current deadlines.
- TPO verified-matching screen.
- TPO approval interaction before a notification is considered approved.
- Initial TPO AI Activity Center interface.

### Not implemented yet

- Real database/Neo4j/GraphRAG connection.
- Real login security, server-side RBAC, audit storage, and consent storage.
- EmailBison, Zoom, Calendar, ERP, Claude, or LinkedIn import integration.
- Real email sending, job publishing, student notifications, and application workflow.
- Full CRM, lead Kanban, segment builder, resume workflow, mock interview, alumni mentoring, and analytics modules.

The current prototype demonstrates the first trust-first user experience. The remaining work needs backend APIs, a data model, integrations, and phased frontend delivery.

---

## 8. Recommended build phases

### Phase 1 — Trustworthy jobs and TPO control

- Real deterministic matching API and evidence storage.
- Job postings, eligibility filtering, applications, and score receipts.
- TPO CRM basics, company/alumni links, and approval queue.
- Agent Activity Center and audit events.

### Phase 2 — Student readiness and relationships

- Resume analysis, job tailoring, version history, and export.
- Mock interview and private skill-confidence reports.
- Alumni mentoring requests, availability, and scheduling.
- Lead pipeline and controlled outreach drafting.

### Phase 3 — Operations and intelligence

- Placement drive operations, offers, interview coordination.
- Analytics, reports, HOD read surface.
- EmailBison, Zoom, Calendar, ERP integrations.
- Multi-college tenant isolation if the product expands beyond one institution.

---

## 9. Quality requirements

- **Readability:** clear component names, plain-language UI, explainable decisions.
- **Maintainability:** one versioned scoring engine; configurable weights rather than scattered hard-coded logic.
- **Scalability:** asynchronous agent jobs, caching, tenant IDs, and bounded integrations.
- **Visibility:** TPO Activity Center plus engineering health/error monitoring.
- **Security:** server-side RBAC, encrypted PII, scoped integration credentials, consent controls.
- **Observability:** event logs, approval records, score/evidence IDs, delivery outcomes, error traces.

This is the complete intended product direction for the Student and TPO dashboards. It should guide what is built next and prevent “AI magic” from becoming an untrusted black box.
