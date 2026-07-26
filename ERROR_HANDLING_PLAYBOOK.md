# LinkSi Error Handling Playbook

## Overview
This document describes how the backend handles errors, maps them to user-facing messages, and prevents system failures.

---

## Error Categories

### 1. Database Errors (PostgreSQL)

| Error | Cause | Fix | User Message |
|-------|-------|-----|--------------|
| `UNIQUE constraint violation` | Duplicate email/roll number | Retry with unique value | "This email is already registered" |
| `FOREIGN KEY constraint` | Parent record missing | Validate FK before insert | "Invalid reference (company not found)" |
| `Connection timeout` | DB unreachable | Graceful degradation | "System maintenance. Please try again." |
| `Query timeout` (>30s) | Slow query | Fall back to cache | "Data loading slower than usual" |

**Implementation**:
```typescript
try {
  await db.query(sql);
} catch (error) {
  if (error.code === '23505') { // UNIQUE violation
    return { error: 'Email already registered', status: 409 };
  }
  return { error: 'System error, try again', status: 503 };
}
```

---

### 2. Neo4j Graph Errors

| Error | Cause | Fix | User Message |
|-------|-------|-----|--------------|
| `Neo4j timeout` | Graph query slow (Cypher inefficient) | Use cache + retry | "Loading data from slower source" |
| `Neo4j connection lost` | Network issue | Failover to read-only | "Real-time data unavailable" |
| `Node not found` | Stale reference | Auto-sync data | Return empty array safely |

**Implementation**:
```typescript
try {
  return await neoClient.query(cypher);
} catch (error) {
  if (error.code === 'ServiceUnavailable') {
    // Fall back to cached scores
    const cached = await cache.get(cacheKey);
    return cached || [];
  }
  throw error;
}
```

---

### 3. API & Validation Errors

| Error | Cause | Fix | User Message |
|-------|-------|-----|--------------|
| `Missing required field` | Malformed request | Validate schema | "Please provide [field name]" |
| `Invalid email format` | Bad data | Regex check | "Please enter valid email" |
| `Score out of range` | Logic bug | Clamp to 0-100 | Log as critical, return 0 |
| `Unauthorized (JWT expired)` | Token timeout | Auto-refresh | "Session expired, please login" |
| `Forbidden (RBAC fail)` | Insufficient permission | Block action | "You don't have permission" |

**Implementation**:
```typescript
const schema = z.object({
  email: z.string().email(),
  jobId: z.string().uuid(),
  score: z.number().min(0).max(100)
});

try {
  const data = schema.parse(body);
} catch (error) {
  return { error: error.issues[0].message, status: 400 };
}
```

---

### 4. External Service Errors

#### Claude API (LLM)

| Error | Cause | Fix | User Message |
|-------|-------|-----|--------------|
| Rate limit (429) | Too many requests | Queue + exponential backoff | "Processing... please wait" |
| Token limit exceeded | Prompt too long | Truncate context | "Generating summary..." |
| API error (5xx) | Service outage | Retry 3x with backoff | "AI service temporarily down" |

**Implementation**:
```typescript
async function callClaudeWithRetry(prompt: string, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await claude.messages.create({ messages: [{ role: 'user', content: prompt }] });
    } catch (error) {
      if (error.status === 429) {
        const delay = 1000 * Math.pow(2, attempt); // Exponential backoff
        await sleep(delay);
        continue;
      }
      throw error;
    }
  }
  return null; // All retries failed
}
```

#### EmailBison

| Error | Cause | Fix | User Message |
|-------|-------|-----|--------------|
| Invalid recipient | Bad email format | Validate before sending | "Invalid recipient email" |
| Send failed (no credit) | Account issue | Notify admin | "Cannot send email right now" |
| Delivery bounced | Recipient mailbox issue | Mark as BOUNCED in DB | "Email bounced, check recipient" |

**Implementation**:
```typescript
try {
  const response = await emailBison.send({
    to: email,
    subject: subject,
    body: body
  });
  
  // Store tracking info
  await trackingDB.create({
    tracking_id: response.tracking_id,
    status: 'SENT'
  });
} catch (error) {
  if (error.statusCode === 400) {
    return { error: 'Invalid email address', status: 400 };
  }
  // Queue for retry later
  await queue.add('retry_email', { to: email, subject, body });
}
```

---

### 5. Business Logic Errors

| Error | Cause | Fix | User Message |
|-------|-------|-----|--------------|
| Approval expired | >7 days old | Auto-reject | "Action expired, start over" |
| Lead already contacted | Duplicate action | Idempotent operation | "Already contacted this company" |
| Student already placed | Invalid state | Check DB before update | "Student already has offer" |
| Score computed but invalid | Corrupted data | Log + return 0 | Log critical alert |

**Implementation**:
```typescript
const approval = await db.approvalRequests.findById(id);
if (approval.expires_at < now()) {
  await db.approvalRequests.update(id, { status: 'EXPIRED' });
  return { error: 'Approval request expired', status: 410 };
}
```

---

## Error Response Format

All API errors follow this structure:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please provide a valid job ID",
    "details": {
      "field": "jobId",
      "value": "invalid-uuid"
    }
  },
  "status": 400,
  "timestamp": "2025-01-15T10:30:00Z",
  "requestId": "req-abc123"
}
```

---

## Frontend Error Handling

### How Frontend Receives & Displays Errors

```typescript
// API Call in React
try {
  const response = await fetch('/api/student/jobs/recommended');
  
  if (!response.ok) {
    const error = await response.json();
    
    // Map error code to user message
    switch (error.error.code) {
      case 'VALIDATION_ERROR':
        toast.error('Invalid input', error.error.message);
        break;
      case 'UNAUTHORIZED':
        redirectToLogin();
        break;
      case 'RATE_LIMIT':
        toast.warn('Please wait before trying again');
        break;
      case 'SERVICE_UNAVAILABLE':
        toast.error('System maintenance', 'We\'ll be back soon');
        break;
      default:
        toast.error('Something went wrong', 'Please try again later');
    }
    return null;
  }
  
  return response.json();
} catch (error) {
  toast.error('Network error', 'Check your connection');
}
```

---

## Monitoring & Alerting

### Critical Errors (Page & Alert Admin)

```
- Email send fails 3x → Alert TPO
- Score computed = 0 for all students → Alert engineering
- Neo4j unreachable → Graceful degrade + alert
- Approval gate not executing actions → Block + alert
- Audit log table full → Alert ops
```

### Non-Critical Errors (Log Only)

```
- Cache miss (falls back safely)
- Claude timeout (retry works)
- Resume parse partial (show what we got)
```

---

## Error Recovery Checklist

**For Each Error Type**:
- [ ] Can it be retried? (with backoff if external service)
- [ ] Is there a safe fallback? (cache, empty data, etc.)
- [ ] Should user be notified? (silent vs. visible)
- [ ] Should admin be alerted? (critical vs. non-critical)
- [ ] Should it be logged? (audit trail for compliance)

---

## LinkedIn Data Sync Errors

| Error | Cause | Fix | User Impact |
|-------|-------|-----|------------|
| CSV parse fails | Corrupt export | Validate before load | Sync skipped, retry next week |
| Duplicate alumni record | Data duplicate | Use MERGE not CREATE | No duplicates |
| Missing graduation year | Incomplete data | Use fallback year | Alumni still loaded, less precise |

**Weekly Sync Process**:
```
1. Admin downloads LinkedIn CSV export
2. Backend validates format:
   - Required columns: firstName, lastName, currentCompany, hireDate
   - Check for duplicates (email + company)
3. Load into Neo4j:
   - Use MERGE to handle duplicates
   - Log errors but continue
4. Update alumni_profiles table
5. Email admin if >5% records skipped
```

---

## Data Consistency Checks

### Scheduled Health Checks (Daily)

```typescript
// Check 1: Orphaned records
SELECT * FROM applications 
WHERE student_id NOT IN (SELECT id FROM student_profiles)

// Check 2: Approval gate consistency
SELECT COUNT(*) FROM approval_requests 
WHERE status = 'APPROVED' 
AND updated_at < NOW() - interval '1 day'
-- Should be 0 (all approvals should have been executed)

// Check 3: Score cache staleness
SELECT COUNT(*) FROM match_scores 
WHERE computed_at < NOW() - interval '7 days'
-- Flag old scores for recomputation

// Check 4: Email tracking gaps
SELECT COUNT(*) FROM email_tracking 
WHERE status = 'SENT' 
AND updated_at < NOW() - interval '1 hour'
-- Should be 0 (all sent emails should show delivered/bounced)
```

---

## Disaster Recovery

### Backup Strategy

```
PostgreSQL:
- Automated daily backups (AWS RDS)
- Point-in-time recovery up to 30 days
- Weekly encrypted snapshots to S3

Neo4j:
- Automated daily backups
- Can rebuild from LinkedIn export + relational DB
- Estimated rebuild time: 30 minutes

Audit Logs:
- Write-once, never delete (immutable)
- Backup every hour to cold storage
```

### Recovery Procedures

**If PostgreSQL corrupted**:
1. Restore from backup
2. Sync Neo4j from relational DB
3. Rebuild match_scores cache
4. Notify users of any lost data

**If Neo4j corrupted**:
1. Stop all scoring operations
2. Rebuild graph from PostgreSQL + LinkedIn export
3. Recompute all match scores
4. Resume operations

---

## Summary

**Never silent failures**: Always log and notify
**User-friendly messages**: Technical errors → simple language
**Graceful degradation**: Partial data > no data
**Auditability**: Every error logged with context
