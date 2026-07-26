# LinkSi Skylynx - Complete Backend Implementation Guide

**Status**: Frontend ✅ Complete | Backend 🚀 Ready to Build
**Frontend Modules**: 9 complete + App.tsx integrated + build passing ✅
**Backend Tasks**: 15 implementation tasks documented below

---

## PART 1: ARCHITECTURE OVERVIEW

### How Frontend & Backend Work Together

```
┌─────────────────┐
│  React Frontend │ (StudentDashboardComplete, TPOLeadPipeline, etc.)
└────────┬────────┘
         │ HTTP REST API
         ↓
┌─────────────────────────────────────────────────────────────┐
│                    EXPRESS.JS API LAYER                      │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ Student Dashboard APIs                                   │ │
│  │ - GET /api/student/jobs/recommended (ranked by score)   │ │
│  │ - GET /api/student/jobs/:id/match-score (explainable)   │ │
│  │ - POST /api/student/resume/upload (skill extraction)    │ │
│  │ - POST /api/student/interviews/start (mock interview)   │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ TPO Dashboard APIs                                       │ │
│  │ - GET /api/tpo/leads (Kanban board data)                │ │
│  │ - POST /api/tpo/outreach/draft (creates approval)       │ │
│  │ - GET /api/tpo/agents/activity (AI action log)          │ │
│  │ - POST /api/tpo/approvals/:id/approve (execute action)  │ │
│  └─────────────────────────────────────────────────────────┘ │
└────────┬───────────────────────────────────────────────────────┘
         │
     ┌───┴─────────────────────────────┬──────────────────────┐
     ↓                                 ↓                      ↓
┌──────────────────┐  ┌──────────────────────┐  ┌──────────────┐
│  PostgreSQL      │  │  Neo4j Graph         │  │  Services    │
│                  │  │                      │  │              │
│ - Users          │  │ - Students           │  │ - Scoring    │
│ - Jobs           │  │ - Skills (verified)  │  │   Engine     │
│ - Leads          │  │ - Projects           │  │ - Orchestr.  │
│ - Approvals      │  │ - Companies          │  │ - Approval   │
│ - Audit Log      │  │ - Alumni Network     │  │   Gate       │
│ - Resumes        │  │ - Relationships      │  │ - Email      │
└──────────────────┘  └──────────────────────┘  │   Service    │
                                                 └──────────────┘
```

---

## PART 2: FEATURE BREAKDOWN - How Each Frontend Component Uses Backend

### 1. StudentDashboardComplete → `/api/student/jobs/recommended`

**Frontend Flow**:
```
User opens "Student Dashboard"
  ↓
Component fetches: GET /api/student/jobs/recommended
  ↓
Backend:
  1. Load student profile (department, CGPA, skills from JWT)
  2. Query PostgreSQL for active jobs
  3. For each job:
     - Call ScoringEngine.computeMatchScore()
     - Returns: { scorePercentage, componentScores, queryTraceId, confidence }
  4. Sort by score DESC
  5. Return ranked list

Response JSON:
{
  "jobs": [
    {
      "id": "job-123",
      "title": "Senior React Developer",
      "company": "Google",
      "matchScore": 91,
      "componentScores": {
        "skillsMatched": { "verified": ["React", "TypeScript"], "missing": [], "points": 40 },
        "cgpaFit": { "studentCGPA": 8.6, "requiredCGPA": 8.0, "points": 15 },
        "departmentEligibility": { "isEligible": true, "points": 20 },
        "projectRelevance": { "matchedProjectIds": ["proj-1", "proj-2"], "points": 16 }
      },
      "confidenceLevel": "HIGH",
      "queryTraceId": "a41f7e2c"
    }
  ]
}
```

**Key Implementation**:
- `ScoringEngine.scoreStudentAgainstJobBatch()` - batch score all jobs
- Uses Neo4j to query student's verified skills from graph
- Stores scores in `match_scores` table for audit trail
- No LLM involved—pure arithmetic

---

### 2. StudentDashboardComplete (Job Details) → `/api/student/jobs/:id/match-score`

**Frontend**: User clicks job → sees score breakdown + explanation

**Backend Flow**:
```
GET /api/student/jobs/{jobId}/match-score
  ↓
1. Fetch score from match_scores table (or recompute if cache miss)
2. Query Neo4j for evidence nodes:
   - STUDENT -[:HAS_SKILL]-> verified skills
   - STUDENT -[:COMPLETED_PROJECT]-> projects
   - STUDENT -[:COMPLETED_COURSE]-> courses
3. Build explanation payload with component breakdown
4. Return to frontend

Response:
{
  "scorePercentage": 91,
  "componentScores": { ... },
  "componentExplanation": {
    "skillsMatched": "You have 2 of 3 required skills (React ✓, TypeScript ✓, PostgreSQL ✗)",
    "cgpaFit": "Your 8.6 CGPA exceeds minimum 8.0 by 0.6",
    "projectRelevance": "2 of your 4 projects use relevant skills"
  },
  "queryTraceId": "a41f7e2c",
  "computedAt": "2025-01-15T10:30:00Z"
}
```

**Frontend receives** → shows detailed breakdown in UI

---

### 3. AIMockInterviewComplete → `/api/student/interviews/start`

**Frontend**: User clicks "Start Interview" → multi-turn Q&A

**Backend Flow**:
```
POST /api/student/interviews/start
Body: { focusSkills: ["React", "System Design"] }
  ↓
Orchestrator.processRequest({
  type: 'CONDUCT_INTERVIEW',
  studentId: userIdFromJWT,
  focusSkills: ["React", "System Design"]
})
  ↓
InterviewAgent generates first question via Claude:
  Prompt: "Generate a technical question about React"
  ↓
Response:
{
  "sessionId": "int-sess-123",
  "question": "Explain how React's virtual DOM works and why it matters",
  "questionNumber": 1
}
```

**Frontend**: Shows question, captures student answer

**Next turn**: POST `/api/student/interviews/{sessionId}/answer`
```
Body: { answer: "The virtual DOM is a lightweight..." }
  ↓
Backend:
  1. Parse answer
  2. Claude evaluates: clarity, accuracy, depth
  3. Generate follow-up OR move to next focus skill
  4. Store Q&A in mock_interview_sessions table
  5. At end: compute readiness report

Final report:
{
  "overallReadiness": "READY",
  "strengths": ["Strong React fundamentals", "Good system thinking"],
  "areasForImprovement": ["Design patterns knowledge"],
  "skillConfidenceMap": {
    "React": { "originalConfidence": 0.8, "updatedConfidence": 0.85 }
  }
}
```

**Key Implementation**:
- `Orchestrator.handleConductInterview()` - multi-turn agent loop
- Stores entire transcript in `mock_interview_sessions` JSONB
- Audit log tracks all agent invocations
- Interview visibility: private to student by default (GDPR)

---

### 4. TPOLeadPipelineComplete → `/api/tpo/leads`

**Frontend**: TPO sees Kanban board (Proposed | Contacted | Responding | Active)

**Backend Flow**:
```
GET /api/tpo/leads
  ↓
Query PostgreSQL:
  SELECT * FROM leads
  WHERE status IN ('PROPOSED', 'CONTACTED', 'RESPONDING', 'ACTIVE_PARTNER')
  ↓
For each lead:
  - Fetch company details
  - Fetch HR contacts (recent emails, response times)
  - Fetch associated students (eligibility)
  ↓
Response:
{
  "leads": {
    "PROPOSED": [
      {
        "id": "lead-123",
        "company": "Google",
        "reason": "45 alumni hired in last 6 months",
        "hrContacts": [{ "name": "Jane", "email": "jane@google.com" }],
        "eligibleStudents": 23
      }
    ],
    "CONTACTED": [ ... ],
    "RESPONDING": [ ... ],
    "ACTIVE_PARTNER": [ ... ]
  }
}
```

**Frontend**: Displays Kanban with drag-to-move

---

### 5. TPOLeadPipelineComplete (Move Lead) → `/api/tpo/leads/:id/move`

**Frontend**: TPO drags lead from "Proposed" to "Contacted"

**Backend Flow**:
```
POST /api/tpo/leads/{leadId}/move
Body: { newStatus: "CONTACTED", draftMessage: "Hi Jane,..." }
  ↓
ApprovalGate.requestApproval({
  action: "MOVE_LEAD_TO_CONTACTED",
  approverRole: "TPO",
  approverUserId: tpoIdFromJWT,
  draftContent: "Draft outreach email to ...",
  metadata: { leadId, hrContacts: [...] }
})
  ↓
Creates row in approval_requests table with status=PENDING
Sends notification to TPO (email or in-app)
  ↓
Response:
{
  "requestId": "apr-456",
  "status": "PENDING",
  "message": "Outreach email ready for review",
  "approvalLink": "/approvals/apr-456"
}
```

**Frontend**: Shows approval pending state, displays draft for review

**User clicks Approve**: POST `/api/tpo/approvals/{requestId}/approve`
```
Backend:
  1. Verify approval permission
  2. ApprovalGate.approveRequest()
  3. Execute action:
     - Update leads.status = 'CONTACTED'
     - Send email via EmailBison
     - Create email_tracking record
  4. Mark approval_requests.status = 'APPROVED'
  5. Log to audit_logs (APPROVAL_GRANTED event)
  ↓
Response: { "approved": true, "executedAt": "2025-01-15T10:35:00Z" }
```

---

### 6. TPOCandidateRankingComplete → `/api/tpo/jobs/:id/candidates`

**Frontend**: TPO views ranked candidates for a job

**Backend Flow**:
```
GET /api/tpo/jobs/{jobId}/candidates?minScore=70
  ↓
ScoringEngine.scoreJobAgainstStudentBatch(jobId):
  1. Load job requirements (skills, CGPA, department filters)
  2. Query PostgreSQL for eligible students (department, CGPA gates)
  3. For each eligible student:
     - Fetch resume (Neo4j verified skills)
     - Call ScoringEngine.computeMatchScore()
     - Cache result in match_scores table
  4. Sort by scorePercentage DESC
  ↓
Response:
{
  "candidates": [
    {
      "studentId": "stu-1",
      "name": "Rahul Kumar",
      "department": "CSE",
      "cgpa": 8.8,
      "matchScore": 94,
      "verifiedSkills": ["React", "Node.js", "PostgreSQL"],
      "unverifiedSkills": ["Docker"],
      "projects": 3,
      "interviewReady": true
    },
    ...
  ]
}
```

**Frontend**: Shows ranked list, can shortlist candidates

---

### 7. TPOOutreachComplete → `/api/tpo/outreach/draft`

**Frontend**: TPO creates bulk email campaign

**Backend Flow**:
```
POST /api/tpo/outreach/draft
Body: {
  "templateId": "tpl-123",
  "recipients": [
    { "email": "jane@google.com", "name": "Jane Doe", "company": "Google" },
    { "email": "john@microsoft.com", "name": "John Smith", "company": "Microsoft" }
  ]
}
  ↓
Orchestrator.handleDraftOutreach():
  1. Load template from email_templates table
  2. For each recipient:
     - Claude personalizes: "Hi Jane, we have X talented CSE grads..."
     - Store personalized version in metadata
  3. Create ApprovalRequest with action="BULK_SEND_EMAIL"
  4. Draft content = array of personalized emails
  ↓
Response:
{
  "draftId": "draft-789",
  "approvalRequestId": "apr-789",
  "recipients": 2,
  "status": "PENDING",
  "draftEmails": [
    { "to": "jane@google.com", "subject": "Talented CSE Graduates", "body": "Hi Jane..." },
    { "to": "john@microsoft.com", "subject": "Talented CSE Graduates", "body": "Hi John..." }
  ]
}
```

**Frontend**: Shows draft emails for review

**User approves**: Backend sends all emails via EmailBison, tracks delivery

---

### 8. TPOAgentActivityComplete → `/api/tpo/agents/activity`

**Frontend**: TPO views activity feed of all AI actions

**Backend Flow**:
```
GET /api/tpo/agents/activity?agentName=INTERVIEW_AGENT&dateRange=7days
  ↓
Query audit_logs:
  WHERE event_type IN ('AGENT_INVOKED', 'AGENT_COMPLETED')
  AND timestamp > NOW() - interval '7 days'
  AND agent_name = 'INTERVIEW_AGENT'
  ORDER BY timestamp DESC
  ↓
Response:
{
  "activities": [
    {
      "id": "log-1001",
      "agent": "INTERVIEW_AGENT",
      "action": "Conducted mock interview with Rahul Kumar",
      "timestamp": "2025-01-15T09:30:00Z",
      "student": "Rahul Kumar",
      "readinessLevel": "READY",
      "status": "COMPLETED",
      "queryTraceId": "q1a2b3c4",
      "evidence": {
        "weights": { "clarity": 0.8, "accuracy": 0.85, "depth": 0.75 },
        "inputs": { "focusSkills": ["React", "System Design"] }
      }
    }
  ]
}
```

**Frontend**: Shows activity feed with expandable details

---

### 9. AnalyticsReportingComplete → `/api/tpo/analytics/dashboard`

**Frontend**: TPO sees placement funnel, company stats, etc.

**Backend Flow**:
```
GET /api/tpo/analytics/dashboard?dateRange=month
  ↓
1. Placement funnel (from applications table):
   SELECT status, COUNT(*) FROM applications GROUP BY status
   
2. Department stats (from student_profiles + applications):
   SELECT department, COUNT(*), placement_rate FROM ...
   
3. Company rankings (from applications + job_postings):
   SELECT company, COUNT(*), avg_salary FROM ...
   
4. Source of hire (from leads.source_type):
   SELECT source_type, COUNT(*) FROM leads ...
   ↓
Response:
{
  "placementFunnel": {
    "eligible": 450,
    "applied": 280,
    "interviewed": 98,
    "offered": 72
  },
  "departmentStats": [
    { "department": "CSE", "placed": 145, "rate": 96.7 },
    { "department": "ECE", "placed": 98, "rate": 81.7 }
  ],
  "companyStats": [
    { "company": "Google", "placements": 8, "avgPackage": 18.5 }
  ]
}
```

---

## PART 3: DATABASE ACCESS (LinkedIn Data Integration)

### Accessing LinkedIn Data via Neo4j

```
// Neo4j currently has:
// - ~3,000 LinkedIn alumni records (loaded manually)
// - Relationships: ALUMNI -[:WORKS_AT]-> COMPANY

// Lead Generation Query:
MATCH (al:Alumni {graduationDepartment: 'CSE'})-[:WORKS_AT]->(c:Company)
WHERE datetime(al.joinedDate) > datetime.now() - duration('P180D')
WITH c, count(al) as recentHires
WHERE recentHires >= 2
RETURN c.name, recentHires
ORDER BY recentHires DESC
LIMIT 10
```

**Result**: Companies with 2+ CSE alumni hires in last 180 days = lead opportunities

### LinkedIn Data Refresh Strategy

**Current** (Phase 1): Manual export (~3K alumni records)
- Export frequency: Weekly via LinkedIn Recruiter
- Process: Parse CSV → Load into Neo4j
- Update: `alumni_profiles` table + Neo4j graph

**Future** (Phase 2+): OAuth consent flow
- Allow alumni to connect LinkedIn account
- Auto-fetch: Job history, current company, endorsements
- Refresh: Monthly

---

## PART 4: ERROR HANDLING STRATEGY

### Common Errors & How Backend Handles Them

```
┌─────────────────────────────────────────────────┐
│ ERROR SCENARIO                                   │
├─────────────────────────────────────────────────┤
│ 1. Neo4j Timeout (graph query slow)             │
│    Fix: Fall back to cached match_scores        │
│    Show: "Scores may be outdated" badge         │
│    Result: User still gets data, not blocked    │
├─────────────────────────────────────────────────┤
│ 2. Resume Parse Fails                           │
│    Fix: Return structured error                 │
│    Show: "Could not extract skills, re-upload"  │
│    Result: User prompted to take action         │
├─────────────────────────────────────────────────┤
│ 3. Claude API Rate Limit                        │
│    Fix: Queue request, retry with backoff       │
│    Show: "Processing... please wait"            │
│    Result: Eventually processes                 │
├─────────────────────────────────────────────────┤
│ 4. EmailBison Delivery Fails                    │
│    Fix: Mark as FAILED, show error              │
│    Show: "Email failed to send. Retry?"         │
│    Result: High visibility, user can retry      │
├─────────────────────────────────────────────────┤
│ 5. DB Connection Lost                           │
│    Fix: Graceful degradation, read-only mode    │
│    Show: "System maintenance in progress"       │
│    Result: User notified, data not corrupted    │
├─────────────────────────────────────────────────┤
│ 6. Approval Request Expired (7 days)            │
│    Fix: Auto-reject, notify approver            │
│    Show: "Action discarded, start over"         │
│    Result: No silent failures                   │
└─────────────────────────────────────────────────┘
```

---

## PART 5: COMPLETE IMPLEMENTATION CHECKLIST

### Backend Tasks (15 total)

- [ ] **Task 1**: PostgreSQL schema & migrations (users, jobs, leads, approvals, audit)
- [ ] **Task 2**: Neo4j setup (alumni graph, constraints, indexes)
- [ ] **Task 3**: Type system (implement 7 core entity types)
- [ ] **Task 4**: Deterministic Scoring Engine (~300 lines)
- [ ] **Task 5**: Multi-Agent Orchestrator (~400 lines)
- [ ] **Task 6**: Approval Gate Service (~200 lines)
- [ ] **Task 7**: Audit Logger (~150 lines)
- [ ] **Task 8**: Student Dashboard APIs (7 endpoints)
- [ ] **Task 9**: TPO Dashboard APIs (8 endpoints)
- [ ] **Task 10**: Authentication & RBAC
- [ ] **Task 11**: Email Integration (EmailBison)
- [ ] **Task 12**: Error Handling & Resilience
- [ ] **Task 13**: Security Hardening
- [ ] **Task 14**: Property-Based Testing
- [ ] **Task 15**: Integration Testing (e2e)

---

## PART 6: FEATURE MATRIX - Frontend Component → Backend API


| Frontend Component | API Endpoint | Method | Purpose | Auth | Response |
|---|---|---|---|---|---|
| StudentDashboardComplete | `/api/student/jobs/recommended` | GET | Ranked jobs by match score | JWT (Student) | `{ jobs[], totalCount, page }` |
| StudentDashboardComplete | `/api/student/jobs/:id/match-score` | GET | Match score breakdown | JWT (Student) | `{ scorePercentage, components, confidence }` |
| StudentDashboardComplete | `/api/student/resume/upload` | POST | Extract skills from resume | JWT (Student) | `{ resumeId, parseStatus, skills[] }` |
| StudentDashboardComplete | `/api/student/resume/customize-for-job` | POST | Tailor resume for job | JWT (Student) | `{ customizations, approvalStatus }` |
| AIMockInterviewComplete | `/api/student/interviews/start` | POST | Begin mock interview | JWT (Student) | `{ sessionId, question }` |
| AIMockInterviewComplete | `/api/student/interviews/:id/answer` | POST | Submit answer | JWT (Student) | `{ nextQuestion or report }` |
| AIMockInterviewComplete | `/api/student/interviews/:id/report` | GET | Interview readiness | JWT (Student) | `{ readiness, confidence, improvements }` |
| AlumniMentoringComplete | `/api/student/alumni/by-company/:id` | GET | Alumni at company | JWT (Student) | `{ alumni[], mentorsAvailable }` |
| AlumniMentoringComplete | `/api/student/alumni/:id/request-mentoring` | POST | Request mentorship | JWT (Student) | `{ requestId, status, approvalNeeded }` |
| TPOLeadPipelineComplete | `/api/tpo/leads` | GET | Kanban board data | JWT (TPO) | `{ proposed, contacted, responding, active }` |
| TPOLeadPipelineComplete | `/api/tpo/leads/:id/move` | POST | Change lead status | JWT (TPO) | `{ approvalRequestId or updated }` |
| TPOCandidateRankingComplete | `/api/tpo/jobs/:id/candidates` | GET | Ranked candidates | JWT (TPO) | `{ candidates[], scores[], verified }` |
| TPOCandidateRankingComplete | `/api/tpo/jobs/:id/candidates/shortlist` | POST | Add to shortlist | JWT (TPO) | `{ shortlistId, students[] }` |
| TPOOutreachComplete | `/api/tpo/outreach/draft` | POST | Draft bulk emails | JWT (TPO) | `{ draftId, approvalRequestId, emails[] }` |
| TPOOutreachComplete | `/api/tpo/outreach/campaigns` | GET | List campaigns | JWT (TPO) | `{ campaigns[], stats }` |
| TPOAgentActivityComplete | `/api/tpo/agents/activity` | GET | Activity feed | JWT (TPO) | `{ activities[], timestamps, agents }` |
| TPOAgentActivityComplete | `/api/tpo/agents/activity/:id` | GET | Detailed activity | JWT (TPO) | `{ evidence, weights, inputs, outputs }` |
| TPOAgentActivityComplete | `/api/tpo/approvals/pending` | GET | Pending approvals | JWT (TPO) | `{ approvals[], count, expiring }` |
| TPOAgentActivityComplete | `/api/tpo/approvals/:id/approve` | POST | Execute action | JWT (TPO) | `{ approved, executedAt, result }` |
| TPOAgentActivityComplete | `/api/tpo/approvals/:id/reject` | POST | Reject action | JWT (TPO) | `{ rejected, reason }` |
| AnalyticsReportingComplete | `/api/tpo/analytics/dashboard` | GET | Overview stats | JWT (TPO) | `{ funnel, departments, companies, sources }` |
| AnalyticsReportingComplete | `/api/tpo/analytics/department/:name` | GET | Dept stats | JWT (TPO/HOD) | `{ placement%, avgPackage, trends }` |

---

## PART 7: LINKEDIN DATABASE FIELD MAPPINGS

### Alumni Profile → Neo4j Alumni Node

```
LinkedIn Data (CSV Export)          →    Neo4j Alumni Node
─────────────────────────────────────────────────────────────
First Name                          →    alumni.firstName
Last Name                           →    alumni.lastName
Current Title                       →    alumni.currentTitle
Current Company Name                →    alumni.companyName
Company LinkedIn ID                 →    WORKS_AT(company.linkedinId)
Start Date (at company)             →    alumni.hireDate
Graduation Year (inferred from edu) →    alumni.graduationYear
Graduation School (alumni.userId)   →    alumni.schoolName
```

### Neo4j Query for Lead Generation

```cypher
// Find companies with recent CSE alumni hires
MATCH (al:Alumni {graduationDepartment: 'CSE'})-[:WORKS_AT]->(c:Company)
WHERE datetime(al.hireDate) > datetime.now() - duration('P180D')
WITH c, count(al) as recentHires, collect(al.linkedinId) as alumniIds
WHERE recentHires >= 2
WITH c, recentHires, alumniIds

// Count students eligible for this company
MATCH (s:Student {department: 'CSE'})
WITH c, recentHires, alumniIds, count(s) as eligibleStudents

RETURN {
  company: c.name,
  recentHires: recentHires,
  eligibleStudents: eligibleStudents,
  alumniReferrals: alumniIds,
  opportunityScore: (recentHires * 10 + eligibleStudents / 10)
} as lead

ORDER BY lead.opportunityScore DESC
LIMIT 20
```

---

## PART 8: EXAMPLE FLOW - Job Application to Approval

### User Story: TPO sends outreach email

```
FRONTEND (TPO)
───────────────────────────────────────────────────────────────────────
1. TPO logs in → App.tsx routes to TPOOutreachComplete
2. TPO selects template "Intro to HR Manager"
3. TPO picks 3 HR contacts (Jane, John, Maria)
4. TPO clicks "Generate Draft"

API CALL: POST /api/tpo/outreach/draft
Body: {
  templateId: "tpl-intro-hr",
  recipients: [
    { email: "jane@google.com", name: "Jane", company: "Google" },
    { email: "john@microsoft.com", name: "John", company: "Microsoft" },
    { email: "maria@amazon.com", name: "Maria", company: "Amazon" }
  ]
}

BACKEND (Express API)
───────────────────────────────────────────────────────────────────────
1. Authenticate JWT token → Extract TPO ID
2. Verify TPO has SEND_OUTREACH permission (RBAC middleware)
3. Load template from DB
4. For each recipient:
   - Call Orchestrator.handleDraftOutreach()
   - Claude personalizes email (5-10 sec)
   - Store personalized version

5. Create ApprovalRequest row:
   INSERT INTO approval_requests (
     action: 'BULK_SEND_EMAIL',
     approver_role: 'TPO',
     approver_user_id: tpoId,
     draft_content: json_array_of_emails,
     expires_at: NOW() + 7 days
   )

6. Log to audit_logs:
   INSERT INTO audit_logs (
     event_type: 'APPROVAL_REQUESTED',
     actor_id: tpoId,
     agent_name: 'OUTREACH_AGENT',
     approval_request_id: newApprovalId
   )

7. Send notification → TPO via email/in-app

Response JSON:
{
  "approvalRequestId": "apr-xyz789",
  "status": "PENDING",
  "draftEmails": [
    {
      "to": "jane@google.com",
      "subject": "LinkSi: Talented CSE Graduates Available",
      "body": "Hi Jane,\n\nWe have 23 talented CSE graduates...\n\nBest regards,\nTPO Team"
    },
    ...
  ],
  "approvalLink": "/approvals/apr-xyz789"
}

FRONTEND (TPO Approval Screen)
───────────────────────────────────────────────────────────────────────
3. TPO sees approval queue with 3 emails ready
4. TPO reviews each email draft
5. TPO clicks "APPROVE ALL" button

API CALL: POST /api/tpo/approvals/apr-xyz789/approve
Header: { Authorization: "Bearer <jwt-token>" }

BACKEND (Approval Gate)
───────────────────────────────────────────────────────────────────────
1. Load approval_requests row
2. Verify status = 'PENDING'
3. Verify approver matches JWT token
4. For each email in draft_content:
   - Call EmailBison.send({to, subject, body})
   - Get tracking_id back
   - Create email_tracking row
   - Status: 'SENT' → 'DELIVERED' (webhook from Bison)

5. Update approval_requests.status = 'APPROVED'
6. Insert into approval_status_transitions
7. Log to audit_logs (APPROVAL_GRANTED event):
   INSERT INTO audit_logs (
     event_type: 'APPROVAL_GRANTED',
     actor_id: tpoId,
     approval_request_id: aprId,
     timestamp: NOW()
   )

8. Log email_tracking updates:
   INSERT INTO audit_logs (
     event_type: 'EMAIL_SENT',
     email_tracking_id: tracking_id,
     recipient_domain: 'google.com'
   )

Response JSON:
{
  "approved": true,
  "executedAt": "2025-01-15T14:22:00Z",
  "emailsSent": 3,
  "trackingIds": ["bison-track-1", "bison-track-2", "bison-track-3"]
}

EMAIL SERVICE (EmailBison Webhook)
───────────────────────────────────────────────────────────────────────
Bison → Backend webhook: /webhooks/email-bison
Event: "email_delivered"
Payload: { tracking_id: "bison-track-1", status: "delivered", timestamp: ... }

Backend:
UPDATE email_tracking SET status = 'DELIVERED', delivered_at = NOW()
INSERT INTO audit_logs (event_type: 'EMAIL_DELIVERED', ...)

FRONTEND (Analytics)
───────────────────────────────────────────────────────────────────────
TPO refreshes AnalyticsReportingComplete
- See: "3 emails sent, 2 delivered, 1 open"
- Campaign status: "Active"
- Expected reply rate: 15-20%
```

---

## PART 9: SECURITY & PRIVACY

### JWT Token Structure

```json
{
  "sub": "user-uuid",
  "email": "tpo@college.edu",
  "role": "TPO",
  "iat": 1705330800,
  "exp": 1705417200,  // 24 hours
  "iss": "linksi.app",
  "permissions": ["SEND_OUTREACH", "VIEW_LEADS", "APPROVE_ACTIONS"]
}
```

### RBAC Enforcement

Every endpoint checks:
```
1. Token valid?
2. User role matches required role?
3. User has permission for action?

Example - TPO sending email:
middleware.requirePermission('SEND_OUTREACH') checks:
  if RolePermissions[user.role].includes('SEND_OUTREACH')
  if not, returns 403 Forbidden
```

### PII Protection

```
Before logging:
- Email: mask as "j***@gmail.com"
- Resume text: redacted
- Interview transcript: stored encrypted

After 90 days of account deletion:
- All resume files permanently deleted
- Interview transcripts deleted
- Audit logs retained for compliance
```

---

## PART 10: TESTING STRATEGY

### Property-Based Tests (fast-check)

```typescript
// Property 1: Scoring determinism
property('scoreComputesDeterministically', () => {
  const input = generateRandomScoringInput();
  const score1 = scoringEngine.computeMatchScore(input);
  const score2 = scoringEngine.computeMatchScore(input);
  expect(score1).toEqual(score2);
});

// Property 2: No approval = no email
property('noCommunicationWithoutApproval', async () => {
  const before = await emailService.countSent();
  approvalGate.createRequest(...);
  // Don't approve yet
  const after = await emailService.countSent();
  expect(after).toBe(before); // No email sent
  
  // Now approve
  await approvalGate.approveRequest(...);
  const final = await emailService.countSent();
  expect(final).toBe(before + 1); // Email sent
});
```

### Integration Tests

```
e2e: Student uploads resume → gets matches → sees interview questions
e2e: TPO creates lead → drafts email → approves → email sent → tracked
e2e: Score computed → cached → expired after 7 days → recomputed
```

---

## NEXT STEPS TO IMPLEMENT

1. **Week 1-2**: Database setup (PostgreSQL migrations, Neo4j constraints)
2. **Week 3-4**: Core services (Scoring Engine, Orchestrator, Approval Gate)
3. **Week 5-6**: APIs (Student endpoints, TPO endpoints)
4. **Week 7-8**: Integration (Auth, email, error handling)
5. **Week 9-10**: Testing (property-based, integration)
6. **Week 11-12**: Security hardening, launch prep

---

**All frontend modules ready ✅**
**Backend architecture documented ✅**
**Ready to build with confidence 🚀**
