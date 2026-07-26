# LinkSi Skylynx Architecture Design — Executive Summary

## Document Overview

This technical architecture design specifies a complete, implementable system for LinkSi Skylynx Phase 1, covering:
- **Student Dashboard**: Job matching, resume optimization, mock interviews, alumni mentoring
- **TPO Dashboard**: CRM, lead pipeline, outreach orchestration, approval gates, activity observability
- **AI Backend**: Deterministic scoring engine + multi-agent orchestration with mandatory human approval gates

**Total Lines**: ~2,500 lines of technical specification across 17 sections  
**Format**: TypeScript interfaces, service contracts, database schemas, architectural diagrams  
**Implementation Ready**: Yes — every section is either code skeleton or detailed specification

---

## Core Architectural Innovation: Trust by Design

### The Problem
Traditional AI systems compute scores and generate explanations in one step, creating a hallucination vector: "why is this 92%?" has no verifiable answer.

### The Solution
**Layer 1: Deterministic Scoring Engine** (§4)
- Pure arithmetic on Neo4j graph queries
- Same input → same output (provable, auditable)
- Weights & thresholds externalized as config
- Every score has a `queryTraceId` for reproducible replay

**Layer 2: LLM Explanation Agent** (§5)
- Takes already-computed score + graph nodes
- Cannot state any percentage other than the computed one
- Every skill claim must match a graph node (citations bound)
- Explanations are prose wrappers around verified data

**Layer 3: Human-in-the-Loop Approval** (§6)
- No external action (email, status change, offer) without explicit human click
- Read-only insights (scores, summaries) can flow freely
- All outbound communication is queued, reviewed, approved

**Result**: Stakeholders can click "why?" on any match and see:
```
Match: 91%
├─ Skills: 2/2 required (React ✓, Node.js ✓) → 60 pts
├─ CGPA: 8.6 vs required 8.0 → 20 pts
├─ Projects: 2 of 3 relevant → 11 pts
└─ Source: query #a41f, timestamp 09:14 IST, 3 nodes, zero LLM involvement in score
```

---

## Data Model (§3): Seven Core Entities

1. **User & Roles** (Student, TPO, HR, Alumni, HOD, Admin)
2. **Job Posting** (with required skills, eligibility gates, deadlines)
3. **MatchScore** (deterministic output with component breakdown)
4. **Resume** (parsed, embedded, verification status per skill)
5. **Company & HR Contact** (CRM layer with relationship health)
6. **Lead** (proposed company connections with pipeline status)
7. **Alumni Connection** (bridge to mentoring, referrals, hiring intel)

All types are defined in one TypeScript interface module for consistency.

---

## Scoring Engine (§4): The Heart

```typescript
// Pure function, zero LLM involvement
function computeMatchScore(input: ScoringInput): MatchScore {
  // Input: job requirements, student profile, graph query results
  
  // Step 1: Skill matching (verified > unverified)
  const skillScore = scoreSkillsMatch(
    job.requiredSkills,
    student.verifiedSkills,
    student.selfReportedSkills
  );
  
  // Step 2: CGPA fit (linear interpolation)
  const cgpaScore = scoreCGPAFit(student.cgpa, job.minCGPA);
  
  // Step 3: Department eligibility (binary gate)
  const deptScore = job.departments.includes(student.department)
    ? MAX_DEPT_SCORE : 0;
  
  // Step 4: Project relevance
  const projectScore = scoreProjectRelevance(
    job.requiredSkills,
    student.projects
  );
  
  // Weighted sum (config-based weights)
  const finalScore = weightedSum(
    skillScore * weights.skills,
    cgpaScore * weights.cgpa,
    deptScore * weights.dept,
    projectScore * weights.projects
  );
  
  // Confidence signal: ratio of verified vs unverified
  const confidence = computeConfidence(verified, unverified);
  
  return {
    scorePercentage: Math.round(finalScore), // 0-100
    componentScores: { skillScore, cgpaScore, deptScore, projectScore },
    queryTraceId: hash(input), // Deterministic for replay
    confidenceLevel: confidence,
    computedAt: now()
  };
}
```

**Key Properties**:
- Deterministic: same input → same output always
- Reproducible: trace ID enables audit replay
- Confident: distinguishes verified vs self-reported skills
- Bounded: always 0-100, components sum correctly

---

## Multi-Agent Orchestrator (§5): Five Specialized Agents

All agents run behind an orchestrator that routes requests. Each agent's output is either read-only (insights) or queued for approval (actions).

| Agent | Input | Output | Approval Required |
|-------|-------|--------|-------------------|
| **Match Explanation** | Score ID, student, job | Narrative with cited skills | No (read-only) |
| **Resume Analysis** | Resume, target job | Gap analysis, recommendations | No (read-only) |
| **Interview Conductor** | Student, focus skills | Multi-turn Q&A, readiness report | No (but private by default) |
| **Outreach Drafter** | Template, recipient, context | Personalized email body | **Yes** (before send) |
| **Lead Generator** | Department, company filters | Proposed leads with scoring | No (proposal only) |

**Orchestrator Pattern**:
1. User makes request (via API)
2. Orchestrator routes to appropriate agent
3. Agent generates output
4. If read-only: return immediately
5. If action: create approval request, return with approval link
6. Human approves or rejects
7. If approved: execute side effect (send email, update DB), log outcome

---

## Approval Gate Architecture (§6): The Human-in-Loop Enforcer

```typescript
interface ApprovalRequest {
  id: UUID;
  action: 'SEND_EMAIL' | 'MOVE_LEAD' | 'MARK_STUDENT_PLACED' | ...
  draftContent: string; // what will happen if approved
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';
  expiresAt: DateTime; // 7 days by default
}

// Only path to external action:
async approveRequest(requestId: UUID, approverId: UUID) {
  const request = await db.get(requestId);
  
  // Execute the action based on type
  switch (request.action) {
    case 'SEND_EMAIL':
      await emailClient.send(request.draftContent);
      break;
    case 'MOVE_LEAD':
      await db.leads.update(request.leadId, { status: 'CONTACTED' });
      break;
  }
  
  // Mark as APPROVED and log
  await auditLog.record({
    type: 'APPROVAL_GRANTED',
    action: request.action,
    approverId,
    timestamp: now()
  });
}
```

**Non-Negotiable**:
- ✓ No email sends without approval (reputation risk)
- ✓ No student marked as placed without approval (data integrity)
- ✓ No lead status change with outreach without approval (relationship risk)
- ✓ Every approval logged with timestamp + approver (compliance)

---

## API Layer (§7): Student & TPO Contracts

### Student Dashboard API (Read-Heavy)
- `GET /student/jobs/recommended` — ranked job list
- `GET /student/jobs/:id/match-score` — explainable score
- `POST /student/resume/upload` — skill extraction
- `POST /student/resume/customize-for-job` — resume suggestions
- `POST /student/interviews/start` — mock interview session
- `GET /student/alumni/by-company` — mentoring opportunities
- `POST /student/alumni/:id/request-mentoring` — templated requests

### TPO Dashboard API (Action-Heavy)
- `GET /tpo/leads` — Kanban board (proposed → contacted → responding → active)
- `POST /tpo/leads/:id/move` — status change (creates approval if outreach needed)
- `POST /tpo/jobs/create` — new job posting (auto-scores eligible students)
- `GET /tpo/jobs/:id/candidates` — ranked candidates for job
- `POST /tpo/outreach/draft` — batch email drafting
- `GET /tpo/agents/activity` — timeline of all AI actions (with reasoning)
- `POST /tpo/approvals/:id/approve` — execute queued action

---

## Neo4j Graph (§8): Relationships as First-Class

The graph is the single source of truth for:
- Student skills (verified from projects/courses or self-reported)
- Project details (skills used, links, descriptions)
- Alumni positions (who works where, when hired)
- Company hiring patterns (recent alumni hires)
- Skill relationships (React → JavaScript, skill chains)

**Key Nodes**:
- Student, Skill, Project, Company, Alumni, Job, Course

**Key Relationships**:
- `STUDENT -[:HAS_SKILL {verified, confidence}]-> SKILL`
- `ALUMNI -[:WORKS_AT]-> COMPANY`
- `PROJECT -[:USES_SKILL]-> SKILL`
- `JOB -[:REQUIRES_SKILL]-> SKILL`

**Example Query** (lead generation):
```cypher
MATCH (a:Alumni {graduationDept: 'CSE'})-[:WORKS_AT]->(c:Company)
WHERE datetime(a.hireDate) > datetime.now() - duration('P180D')
WITH c, count(a) as recentHires
WHERE recentHires >= 2
RETURN c, recentHires
ORDER BY recentHires DESC
```

---

## Audit Log (§9): Single Source of Truth

Every significant action is logged to an immutable audit table:

```typescript
interface AuditLogEntry {
  id: UUID;
  eventType: 'AGENT_INVOKED' | 'APPROVAL_GRANTED' | 'EMAIL_SENT' | ...
  timestamp: DateTime;
  actorId: UUID;
  resourceType: 'STUDENT' | 'JOB' | 'LEAD' | 'EMAIL' | ...
  resourceId: UUID;
  actionDescription: string;
  input, output: any; // sanitized for sensitive data
  approvalRequestId?: UUID; // if approval-gated
  emailTrackingId?: string; // from EmailBison (for delivery tracking)
  errorCode?, errorMessage?: string; // if failed
}
```

**Used for**:
1. **UI Explainability**: "Click here to see why this action was taken"
2. **System Observability**: "Show me all agent invocations in the past 7 days"
3. **Compliance**: "Audit trail of every outbound communication"
4. **Debugging**: "Why did this score change?"

---

## Database Schema Overview (§8 & 10)

**PostgreSQL** (relational, transactional):
- Users (identity, roles, sessions)
- Students, TPOs, Alumni (role-specific data)
- Jobs, Applications, Companies, Leads
- Approvals, Audit Logs
- Templates, Settings

**Neo4j** (graph, relationship-heavy):
- Students, Skills, Projects, Companies, Alumni
- Relationships: HAS_SKILL, WORKS_AT, USES_SKILL, TEACHES_SKILL, etc.
- Verified from external data (LinkedIn export, course registry)

**Separation of Concerns**:
- PostgreSQL handles ACID transactions (approvals, audit logs)
- Neo4j handles relationship queries (matching, lead generation, alumni discovery)
- Both are kept in sync (eventual consistency acceptable for graph)

---

## Correctness Properties (§11): Test Strategy

### Property 1: Determinism
Same input to scoring engine → identical score & trace ID

### Property 2: Score Bounds
Score always between 0-100

### Property 3: Component Validity
Component scores sum to final score (within rounding)

### Property 4: Monotonicity
More matched skills → higher score (never decreases)

### Property 5: No Silent Actions
Email only sent if approval granted (auditable)

### Property 6: No Invented Skills
Resume customization only rewrites with verified skills

**Test Framework**: `fast-check` for property-based testing

---

## Error Handling (§12) & Security (§13)

### Common Failures & Recovery
| Scenario | Recovery | User Impact |
|----------|----------|------------|
| Neo4j timeout | Fall back to cached scores | Low (stale data badge shown) |
| Resume parse fail | Show error, prompt re-upload | Medium (temporary block) |
| Claude rate limit | Queue + exponential backoff | Low (eventual) |
| Email delivery fail | Display error + retry button | High (reputational risk if silent) |

### RBAC (Role-Based Access Control)
- Student: view own jobs, upload resume, take interviews, request mentoring
- TPO: manage leads, create jobs, draft/approve outreach, view agents
- HOD: analytics, placement funnel (Phase 2)
- Admin: user management, RBAC config, audit log access

### PII Protection
- Resume text encrypted at rest
- Email masked in logs
- Interview transcripts private to student by default
- 90-day retention after account deletion

---

## Dependencies (§14)

### Backend
- Neo4j driver (graph queries)
- PostgreSQL (relational storage)
- Express.js (API server)
- Anthropic Claude API (LLM backbone)
- EmailBison (email delivery + tracking)

### Frontend
- Next.js + React (UI framework)
- framer-motion (animations)
- shadcn/ui (component library)
- TanStack React Query (data fetching)

### External Services
- Claude API (model backbone)
- EmailBison (outreach + tracking)
- Zoom API (interview scheduling)
- Google Calendar (calendar integration)
- LinkedIn (manual alumni export, ~3K records)

---

## Phasing (§15)

### Phase 1: Student + TPO Dashboards (Current)
✓ Student job matching, resume customization, mock interviews  
✓ TPO CRM, lead pipeline, outreach orchestration  
✓ Deterministic scoring engine  
✓ Approval gates on all external actions  
✓ Audit log & observability  

### Phase 2: HOD Dashboard
- Cross-department analytics
- Placement funnel (applied → shortlisted → offered)
- Department benchmarking
- Hiring trends

### Phase 3+: Future Expansion
- Multi-college support
- Advanced ML-based lead scoring
- Interview feedback loops
- Cohort analysis

---

## Design Principles (§17)

1. **Calculate, Don't Generate Scores**: Scoring is arithmetic, never LLM output
2. **Explain Everything**: Every score, every decision shows its components
3. **Human Approval for External Actions**: No email or status change without a human click
4. **One Audit Trail**: Single immutable log for explainability + observability + compliance
5. **Confidence Over Certainty**: Distinguish verified skills from unverified claims
6. **Graph as Truth**: Neo4j is the single source for relationships & verification
7. **Phased Rollout**: Validate Phase 1 before adding HOD and multi-college

---

## Implementation Roadmap

### Week 1-2: Database & Core Types
- [ ] PostgreSQL schema creation (users, jobs, leads, audit)
- [ ] Neo4j constraints & indexes
- [ ] TypeScript interfaces (User, Job, MatchScore, etc.)

### Week 3-4: Scoring Engine & Orchestrator
- [ ] DeterministicScoringEngine implementation & unit tests
- [ ] DefaultOrchestrator (request routing, agent invocation)
- [ ] Approval gate implementation

### Week 5-6: Student Dashboard APIs
- [ ] Job recommendation endpoint
- [ ] Match score + explanation endpoints
- [ ] Resume upload & customization

### Week 7-8: TPO Dashboard APIs
- [ ] Lead management (Kanban board data)
- [ ] Job candidate ranking
- [ ] Outreach drafting & batch approval

### Week 9-10: Integration & Testing
- [ ] End-to-end approval workflow
- [ ] Audit log integration
- [ ] Property-based testing suite

### Week 11-12: Frontend & Launch Prep
- [ ] Student dashboard UI (Next.js)
- [ ] TPO dashboard UI (activity center, approvals)
- [ ] Security hardening, RBAC middleware

---

## Key Deliverables in This Document

1. **System Architecture Diagram** (§2) — visual reference for integration
2. **Complete Type System** (§3) — 7 core entity interfaces + extensions
3. **Scoring Engine Implementation** (§4) — pseudo-TypeScript with full logic
4. **Orchestrator Service** (§5) — request routing, agent invocation, approval queuing
5. **Approval Gate** (§6) — human-in-the-loop enforcement with audit
6. **API Contracts** (§7) — Student & TPO endpoint specifications
7. **Neo4j Schema** (§8) — nodes, relationships, example queries
8. **Audit Log Schema** (§9) — immutable event recording
9. **Configuration** (§10) — externalized weights, thresholds, timeouts
10. **Correctness Properties** (§11) — 6 testable invariants
11. **Error Handling** (§12) — recovery strategies per failure type
12. **Security Model** (§13) — RBAC, PII protection, consent tracking
13. **Dependencies** (§14) — tech stack, versions, integrations

---

## Next Steps

1. **Review & Feedback**: Share this design with backend & frontend leads
2. **Detailed API Spec**: Expand §7 into OpenAPI 3.0 for code generation
3. **Database Migrations**: Convert §8 & §10 into actual SQL migrations
4. **Scoring Formula Calibration**: Have TPO define exact weights & thresholds
5. **Approval Policy**: Clarify which roles approve which actions
6. **Testing Plan**: Develop fast-check property tests before implementation
7. **Security Audit**: Review RBAC, PII handling, audit trail before launch

---

**Total Specification**: ~2,500 lines  
**Implementation Ready**: Yes  
**Questions Resolved**: 17/17 major architectural decisions  
**Open Questions**: 6 (phasing, cost/latency, scale, data retention)
