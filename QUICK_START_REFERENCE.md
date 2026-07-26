# LinkSi Quick Start Reference

## 🚀 Current Status

| Component | Status | Details |
|-----------|--------|---------|
| Frontend UI | ✅ COMPLETE | 9 modules, all rendering, no build errors |
| Dummy Data | ✅ COMPLETE | 20 students, 30 jobs, 15 companies, 12 leads, 15 alumni |
| App.tsx Routes | ✅ COMPLETE | All modules integrated and accessible |
| PostgreSQL Schema | 📋 DOCUMENTED | 16 tables, ready to migrate |
| Neo4j Setup | 📋 DOCUMENTED | Alumni graph, queries, LinkedIn sync |
| Scoring Engine | 📋 DESIGNED | Pseudocode with all 4 components |
| APIs | 📋 SPECIFIED | 15+ endpoints with request/response |
| Error Handling | 📋 DOCUMENTED | Recovery strategies for all error types |

---

## 🎯 What Each Document Does

### 1. BACKEND_IMPLEMENTATION_GUIDE.md
**When to read**: Starting backend development
- Part 1: Architecture overview
- Part 2: Feature breakdown (how frontend calls backend)
- Part 3: LinkedIn data integration
- Part 4: Error handling strategy
- Part 5: Implementation checklist
- Part 6: Feature matrix (Component → API → Response)
- Part 7: Field mappings (LinkedIn CSV → Neo4j)
- Part 8: Complete flow example
- Part 9: Security model
- Part 10: Testing strategy

### 2. ERROR_HANDLING_PLAYBOOK.md
**When to read**: Implementing error recovery
- Database errors (constraint violations, timeouts)
- Graph errors (Neo4j failures, fallbacks)
- API errors (validation, auth)
- External service errors (Claude rate limits, EmailBison)
- Business logic errors (expired approvals, duplicates)
- Plus: Monitoring, alerting, disaster recovery

### 3. PROJECT_STATUS_SUMMARY.md
**When to read**: Understanding current status
- What's built (9 frontend modules)
- What's documented (backend spec)
- API contracts (all 15+ endpoints)
- Database schemas (PostgreSQL + Neo4j)
- Implementation roadmap (12 weeks)
- Success criteria

---

## 🏃 Running the Frontend Now

```bash
# Terminal 1: Start dev server
npm run dev

# Terminal 2: Open browser
http://localhost:5173

# Navigate to modules
- Student Dashboard (route: 'student-complete')
- Mock Interview (route: 'mock-interview')
- Alumni Mentoring (route: 'alumni-mentoring')
- TPO Lead Pipeline (route: 'tpo-leads')
- TPO Candidate Ranking (route: 'tpo-candidates')
- TPO Outreach (route: 'tpo-outreach')
- TPO Agent Activity (route: 'tpo-agents')
- Analytics (route: 'analytics')
```

---

## 🏗️ Building Backend (Next Steps)

### Week 1-2: Database
```bash
# Create migrations folder
mkdir -p src/backend/database/migrations

# Run PostgreSQL migrations
psql -U postgres -f src/backend/database/migrations/001_initial_schema.sql

# Load Neo4j constraints
# (Use Neo4j Browser or client)
```

### Week 3-4: Services
```
Priority order:
1. DeterministicScoringEngine (foundation for all matching)
2. Orchestrator (routes requests to agents)
3. ApprovalGate (human-in-the-loop for external actions)
4. AuditLogger (logs all actions)
```

### Week 5-6: APIs
```
Start with Student Dashboard APIs (simpler, less state):
1. GET /api/student/jobs/recommended
2. GET /api/student/jobs/:id/match-score
3. POST /api/student/resume/upload

Then TPO APIs (more complex, requires approvals):
1. GET /api/tpo/leads
2. POST /api/tpo/leads/:id/move
3. POST /api/tpo/outreach/draft
```

---

## 🔗 API Quick Reference

### Student APIs

```
GET /api/student/jobs/recommended
├─ Auth: JWT (Student role)
├─ Calls: ScoringEngine.scoreStudentAgainstJobBatch()
└─ Returns: [{ id, title, company, matchScore: 91, components, confidence }]

GET /api/student/jobs/:id/match-score
├─ Auth: JWT (Student role)
├─ Calls: Neo4j for verified skills + scoring cache
└─ Returns: { scorePercentage, componentScores, explanation, queryTraceId }

POST /api/student/interviews/start
├─ Auth: JWT (Student role)
├─ Calls: Orchestrator.handleConductInterview()
└─ Returns: { sessionId, question, questionNumber }
```

### TPO APIs

```
GET /api/tpo/leads
├─ Auth: JWT (TPO role)
├─ Calls: Query leads table by status
└─ Returns: { proposed, contacted, responding, active }

POST /api/tpo/leads/:id/move
├─ Auth: JWT (TPO role)
├─ Calls: ApprovalGate.requestApproval() (if moving to CONTACTED)
└─ Returns: { approvalRequestId, status: PENDING }

POST /api/tpo/approvals/:id/approve
├─ Auth: JWT (TPO role)
├─ Calls: ApprovalGate.approveRequest() → EmailBison.send()
└─ Returns: { approved: true, emailsSent: 3, trackingIds[] }
```

---

## 📊 Data Flow Example

```
User opens StudentDashboardComplete
  ↓
Component mounts → calls GET /api/student/jobs/recommended
  ↓
Backend:
  1. Authenticate JWT token
  2. Load student profile (CGPA, skills, department)
  3. Query PostgreSQL for active jobs
  4. For each job:
     - Call ScoringEngine.computeMatchScore()
     - Get { scorePercentage, componentScores, queryTraceId }
     - Store in match_scores table for audit
  5. Sort by score DESC
  ↓
Response: { jobs: [{ id, matchScore: 91, components }] }
  ↓
Frontend:
  - Display jobs ranked by score
  - Show score breakdown (skills, CGPA, dept, projects)
  - User can click job for details
```

---

## 🔒 Security Checklist

Before going to production, verify:

- [ ] All endpoints have JWT authentication
- [ ] RBAC middleware enforces role permissions
- [ ] PII is masked in logs (emails, resume text)
- [ ] Approval gate prevents email without approval
- [ ] Audit log captures all actions (immutable)
- [ ] Score formula uses no LLM (auditable)
- [ ] Neo4j graph queries don't expose sensitive data
- [ ] Database backups tested (daily)
- [ ] Rate limiting on APIs (prevent DoS)
- [ ] CORS properly configured (frontend domain only)

---

## 🚨 Common Issues & Fixes

### Issue: Build Error in StudentDashboardComplete
**Fixed**: TypeScript interface spread operator syntax
```typescript
// Before (WRONG):
interface ScoredJob {
  ...typeof jobs[0];
  matchScore: number;
}

// After (CORRECT):
interface ScoredJob {
  id: string;
  title: string;
  // ... all fields listed explicitly
  matchScore: number;
}
```

### Issue: Neo4j Query Timeout
**Solution**: Use cache fallback
```typescript
try {
  return await neoClient.query(cypher);
} catch (error) {
  if (error.timeout) {
    const cached = await cache.get(cacheKey);
    return cached || []; // Fall back gracefully
  }
}
```

### Issue: Email Not Sending
**Check**: ApprovalGate status
```typescript
// Email only sends if approval.status === 'APPROVED'
// Check: Is approval_requests.status = 'PENDING'?
SELECT * FROM approval_requests WHERE id = 'apr-123';
// If PENDING, user hasn't clicked approve yet
```

---

## 📈 Performance Targets

| Operation | Target | Notes |
|-----------|--------|-------|
| Get recommended jobs | < 500ms | Cached scores + DB query |
| Compute match score | < 100ms | Pure arithmetic on graph data |
| Draft email (Claude) | < 3s | Exponential backoff on rate limit |
| List leads (Kanban) | < 300ms | Direct DB query with indexes |
| Approval execution | < 500ms | Email send async, return immediately |

---

## 🧪 Testing Priorities

### Must Have
- [ ] Scoring determinism (same input → same score)
- [ ] Approval gate (email only on approval)
- [ ] Audit trail completeness

### Should Have
- [ ] API contract validation
- [ ] Error recovery (timeout, retry)
- [ ] Concurrent requests (race conditions)

### Nice to Have
- [ ] Load testing (1000+ concurrent users)
- [ ] Penetration testing (security)
- [ ] Accessibility testing (WCAG compliance)

---

## 📞 Key Contacts for Questions

**Frontend Issues**: Check App.tsx in active editor  
**Backend Design**: See BACKEND_IMPLEMENTATION_GUIDE.md  
**Error Scenarios**: See ERROR_HANDLING_PLAYBOOK.md  
**Project Status**: See PROJECT_STATUS_SUMMARY.md  
**Architecture**: See .kiro/specs/linksi-architecture-design/design.md  

---

## 🎓 Learning Order

If new to project, read in this order:

1. PROJECT_STATUS_SUMMARY.md (5 min) - Get overview
2. BACKEND_IMPLEMENTATION_GUIDE.md Part 2 (10 min) - Feature breakdown
3. BACKEND_IMPLEMENTATION_GUIDE.md Part 8 (15 min) - Real flow example
4. Run `npm run dev` and explore frontend (10 min)
5. Error handling for your task (from ERROR_HANDLING_PLAYBOOK.md)

---

## ✅ Pre-Launch Checklist

- [ ] All 9 frontend modules tested
- [ ] PostgreSQL database migrated
- [ ] Neo4j loaded with alumni data
- [ ] All 15+ APIs implemented & tested
- [ ] 80%+ test coverage
- [ ] Security audit passed
- [ ] Performance benchmarks met
- [ ] Error handling verified
- [ ] Audit logs verified
- [ ] LinkedIn data sync working
- [ ] Approval workflow end-to-end tested
- [ ] Email delivery verified
- [ ] Documentation complete
- [ ] Team trained on system

---

**Status**: Frontend ✅ | Backend 📋 | Ready to Build 🚀

Last updated: Jan 15, 2025
