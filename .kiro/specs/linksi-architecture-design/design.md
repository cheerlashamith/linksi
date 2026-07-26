# LinkSi Skylynx — Comprehensive Technical Architecture Design

**Feature**: Student & TPO Dashboards with AI-Agentic Orchestration  
**Version**: 1.0  
**Date**: Phase 1 (Student + TPO Dashboards)  
**Design Approach**: Deterministic scoring engine + multi-agent orchestration with human-in-the-loop approval gates

---

## 1. Overview

LinkSi Skylynx is a campus placement platform with two integrated dashboards (Student & TPO) powered by a deterministic AI system that never invents scores. The core principle: separate the calculation layer (verifiable, auditable) from the explanation layer (LLM-driven). All external-facing AI actions (emails, status changes, notifications) require explicit human approval before execution.

**Key architectural choices**:
- **Neo4j graph database** for skill/company/alumni relationships (already deployed with ~3,000 LinkedIn alumni records)
- **PostgreSQL** for relational data (users, sessions, audit logs)
- **Deterministic scoring engine** (pure arithmetic on graph queries, not LLM-generated)
- **Multi-agent orchestrator** (Claude-backed, constrained to gated outputs)
- **Approval gates** on all outbound actions
- **Single activity log** powering both UI explainability and system observability

---

## 2. High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                              │
│         (Next.js React, framer-motion UI)                    │
├──────────────────┬──────────────────┬──────────────────┐
│ Student          │ TPO              │ HOD (Phase 2)    │
│ Dashboard        │ Dashboard        │ Dashboard        │
└──────────────────┴──────────────────┴──────────────────┘
         ↓                  ↓                  ↓
┌─────────────────────────────────────────────────────────────┐
│              API GATEWAY & AUTH LAYER                        │
│     (RBAC: Student, TPO, HOD, Admin roles)                   │
│     (Session management, API rate limiting)                  │
└─────────────────────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────────────────────┐
│           ORCHESTRATOR & SERVICE LAYER                       │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Request Router & Conversation Context Manager        │   │
│  └─────────────────────────────────────────────────────┘   │
│            ↓                                                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │         DETERMINISTIC SCORING ENGINE               │    │
│  │  (Neo4j queries → weighted arithmetic → score)     │    │
│  └────────────────────────────────────────────────────┘    │
│            ↓                                                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Multi-Agent Orchestrator (Claude API)             │    │
│  │  ├─ Match Explanation Agent                        │    │
│  │  ├─ Resume Analysis Agent                          │    │
│  │  ├─ Interview Conduct Agent                        │    │
│  │  ├─ Outreach Draft Agent                           │    │
│  │  └─ Lead Generation Agent                          │    │
│  └────────────────────────────────────────────────────┘    │
│            ↓                                                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │    APPROVAL GATE (Human-in-the-Loop)               │    │
│  │  Queues actions for TPO/Student review before      │    │
│  │  any external effect (email, status change)        │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
         ↓
┌─────────────────────────────────────────────────────────────┐
│           DATA PERSISTENCE & INTEGRATIONS                    │
├──────────────────┬──────────────────┬──────────────────┐
│ PostgreSQL       │ Neo4j GraphRAG   │ External         │
│ (Users, Jobs,    │ (Skills, Alumni, │ Services         │
│  Audit Log)      │  Companies)      │ (Claude, Email,  │
│                  │                  │  Zoom, etc.)     │
└──────────────────┴──────────────────┴──────────────────┘
```

---

## 3. Core Type System & Data Models

All core entities are defined in a single TypeScript interface module for consistency across frontend, API, and services.

### 3.1 User & Role System

```typescript
// User roles and access control
export enum UserRole {
  STUDENT = 'STUDENT',
  TPO = 'TPO',
  HR = 'HR',
  ALUMNI = 'ALUMNI',
  TRAINER = 'TRAINER',
  HOD = 'HOD',
  ADMIN = 'ADMIN'
}

// Core user identity
export interface User {
  id: UUID;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl?: string;
  phone?: string;
  isActive: boolean;
  linkedinProfileId?: string;
  emailVerifiedAt?: ISO8601DateTime;
  createdAt: ISO8601DateTime;
  updatedAt: ISO8601DateTime;
}

// Extended profile for each role
export interface StudentProfile {
  userId: UUID;
  rollNumber: string;
  department: string;
  graduationYear: number;
  cgpa?: number; // 0-10 scale
  resumeUrl?: string;
  resumeEmbedding?: Vector1536; // semantic search vector
  placementStatus: 'SEEKING' | 'INTERVIEWING' | 'PLACED' | 'OPTED_OUT';
  verifiedSkills: string[]; // only skills with graph-backed evidence
  selfReportedSkills: string[]; // unverified claims from resume/profile
}

export interface TPOProfile {
  userId: UUID;
  officeLocation: string;
  departmentsManagedCodes: string[]; // e.g. ['CSE', 'ECE']
}

export interface AlumniProfile {
  userId: UUID;
  currentCompanyId: string; // LinkedIn company ID
  graduationDepartment: string;
  graduationYear: number;
  isMentoring: boolean;
  maxMentees: number;
}
```

### 3.2 Job Posting & Matching

```typescript
// Job posting (created by TPO or scraped, always TPO-curated)
export interface JobPosting {
  id: UUID;
  title: string;
  company: CompanyInfo;
  postedBy: UUID; // TPO staff member who posted/approved it
  
  // Job Requirements
  requiredSkills: string[];
  optionalSkills: string[];
  cgpaMinimum?: number;
  eligibleDepartments: string[];
  yearsOfExperience?: number;
  
  // Metadata
  jobDescription: string;
  salary: {
    currency: 'INR' | 'USD';
    min: number;
    max: number;
  };
  deadline: ISO8601DateTime;
  hiringStages: 'SCREENING' | 'TECHNICAL' | 'HR_ROUND' | 'OFFER'[];
  
  // Audit
  createdAt: ISO8601DateTime;
  updatedAt: ISO8601DateTime;
  isActive: boolean;
}

// Deterministic match result
export interface MatchScore {
  jobPostingId: UUID;
  studentId: UUID;
  scorePercentage: number; // 0-100, never LLM-generated
  
  // Explainability: show the components
  componentScores: {
    skillsMatched: {
      verified: string[]; // skills from graph
      unverified: string[]; // self-reported, flagged in UI
      missing: string[];
      points: number;
      weight: number; // e.g., 0.40
    };
    cgpaFit: {
      studentCGPA: number;
      requiredCGPA: number;
      points: number;
      weight: number; // e.g., 0.25
    };
    departmentEligibility: {
      isEligible: boolean;
      points: number;
      weight: number; // e.g., 0.15
    };
    projectRelevance: {
      matchedProjectIds: UUID[];
      relevanceScore: number; // 0-1
      points: number;
      weight: number; // e.g., 0.20
    };
  };
  
  // Query provenance: replicate this score by re-running the query
  queryTraceId: string; // hash of the exact graph query executed
  computedAt: ISO8601DateTime;
  
  // Confidence signal
  confidenceLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  confidenceReason?: string; // e.g., "unverified skills lower confidence"
  
  explanationDraft?: string; // LLM explanation (optional, re-generated on demand)
}

// Explanation layer (LLM-generated but score-bound)
export interface MatchExplanation {
  matchScoreId: UUID;
  narrative: string;
  
  // Citations: every claim must be backed by a graph node
  citedSkills: {
    skill: string;
    verifiedBy: 'PROJECT' | 'COURSE' | 'CERTIFICATION' | 'SELF_REPORTED';
    evidence: {
      projectId?: UUID;
      courseCode?: string;
      certificationUrl?: string;
    };
    flagged?: boolean; // true if unverified, UI shows hollow badge
  }[];
  
  generatedBy: 'MATCH_EXPLANATION_AGENT';
  generatedAt: ISO8601DateTime;
}
```

### 3.3 Resume & Verification

```typescript
export interface Resume {
  id: UUID;
  studentId: UUID;
  
  // Parsed resume structure
  education: ResumeEducation[];
  experience: ResumeExperience[];
  skills: ResumeSkill[];
  projects: ResumeProject[];
  certifications: ResumeCertification[];
  
  // Raw text & embedding
  rawText: string;
  embedding: Vector1536; // for semantic resume search
  
  // Verification status per skill
  skillVerificationStatus: Map<string, 'VERIFIED' | 'UNVERIFIED' | 'DISPUTED'>;
  
  // Audit trail
  uploadedAt: ISO8601DateTime;
  updatedAt: ISO8601DateTime;
  version: number;
}

export interface ResumeSkill {
  name: string;
  // Graph-backed evidence: if empty, skill is unverified
  verifiedBy: {
    projectIds?: UUID[];
    coursesCoded?: string[];
    certificationIds?: UUID[];
    endorsementCount?: number;
  };
  confidenceScore: 0 | 0.25 | 0.5 | 0.75 | 1.0; // 1.0 = highly verified
}

export interface ResumeProject {
  id: UUID;
  name: string;
  description: string;
  skills: string[];
  duration: { start: ISO8601DateTime; end: ISO8601DateTime };
  links: {
    github?: string;
    liveDemo?: string;
    documentation?: string;
  };
}

// Resume customization for a specific job
export interface CustomizedResume {
  id: UUID;
  studentId: UUID;
  jobPostingId: UUID;
  
  originalResume: Resume;
  customization: {
    recommendedSkillReorderingToHighlight: string[];
    recommendedProjectReordering: UUID[];
    suggestedBulletPointRewritesPerProject: Map<UUID, string[]>;
    keywordsFromJDNotInResume: string[];
  };
  
  // Student approval workflow
  approvalStatus: 'DRAFT' | 'PENDING_STUDENT_REVIEW' | 'APPROVED' | 'EXPORTED';
  studentApprovalDecisions?: {
    projectId: UUID;
    bulletPointIndex: number;
    approved: boolean;
    studentComment?: string;
  }[];
  
  exportedAt?: ISO8601DateTime;
}
```

### 3.4 Mock Interview & Evaluation

```typescript
export interface MockInterviewSession {
  id: UUID;
  studentId: UUID;
  conductedBy: 'INTERVIEW_AGENT'; // AI-conducted only in Phase 1
  
  // Interview configuration
  focusClaims: {
    skillName: string;
    resumeProjectId?: UUID;
    depth: 'SHALLOW' | 'MEDIUM' | 'DEEP';
  }[];
  
  // Interview transcript
  questionsAndAnswers: {
    questionNumber: number;
    question: string;
    studentAnswer: string;
    followUpQuestions?: string[];
    followUpAnswers?: string[];
    evaluationByAgent: {
      clarityScore: 0 | 0.25 | 0.5 | 0.75 | 1.0;
      technicalAccuracyScore: 0 | 0.25 | 0.5 | 0.75 | 1.0;
      depthOfKnowledge: 'SURFACE' | 'INTERMEDIATE' | 'DEEP';
      redFlags?: string[]; // e.g., ["contradicts resume claim", "overstated capability"]
    };
  }[];
  
  // Final report
  skillConfidenceMap: Map<string, {
    originalConfidence: number;
    updatedConfidence: number;
    changeReasoning: string;
  }>;
  
  readinessReport: {
    overallReadiness: 'NOT_READY' | 'PARTIALLY_READY' | 'READY' | 'STRONG';
    strengths: string[];
    areasForImprovement: string[];
    recommendedLearningResources?: string[]; // links to courses, docs
  };
  
  // Privacy: visible only to student by default
  visibility: 'PRIVATE_TO_STUDENT' | 'SHARED_WITH_TPO' | 'SHARED_WITH_COMPANY';
  sharingApprovedBy?: UUID; // student ID if they approved sharing
  
  conductedAt: ISO8601DateTime;
}

export interface InterviewQuestion {
  id: UUID;
  skillToTest: string;
  depth: 'SHALLOW' | 'MEDIUM' | 'DEEP';
  
  // Generated per-interview from student's resume
  generatedFrom: {
    resumeProjectId?: UUID;
    resumeClaimText: string;
  };
  
  questionText: string;
  expectedAnswer?: string; // for reference only, not used to score
  followUpPaths: { [answer: string]: string }; // conditional follow-ups
}
```

### 3.5 Company, HR Contact & Alumni Network

```typescript
export interface Company {
  id: string; // LinkedIn company ID
  name: string;
  canonicalName: string;
  industry: string;
  size: 'SMALL' | 'MEDIUM' | 'LARGE' | 'ENTERPRISE';
  website: string;
  founded: number;
  
  // Relationship health
  alumniWorkingCount: number;
  recentHiresCount: number; // last 6 months
  activeJobPostingsCount: number;
  lastInteractionDate?: ISO8601DateTime;
  
  // Lead pipeline tracking
  leadStatus: 'UNKNOWN' | 'PROPOSED' | 'CONTACTED' | 'RESPONDING' | 'ACTIVE_PARTNER' | 'DORMANT';
  leadOwnedBy?: UUID; // TPO staff member responsible
}

export interface HRContact {
  id: UUID;
  linkedinProfileId: string;
  company: Company;
  
  name: string;
  title: string;
  email?: string; // may be null if not yet found
  phone?: string;
  
  // Relationship to us
  firstContactedBy?: UUID; // TPO staff
  firstContactDate?: ISO8601DateTime;
  responseHistory: {
    date: ISO8601DateTime;
    messageFrom: 'US' | 'HR';
    subject: string;
    responseTime?: number; // seconds to respond
  }[];
  
  // Sourcing
  discoveriedBy: 'ALUMNI_MENTION' | 'MANUAL_RESEARCH' | 'LINKEDIN_SCRAPE';
  alumni?: UUID[]; // student IDs of alumni who referred this contact
}

export interface AlumniConnection {
  alumniId: UUID;
  company: Company;
  title: string;
  joinedDate: ISO8601DateTime;
  isMentoring: boolean;
  
  // Mentoring relationship
  menteeIds?: UUID[];
  menteeCapacity?: number;
  
  // Network value
  skillsTheyCanTeach: string[];
  interviewExperienceYears: number;
}
```

### 3.6 Lead & Pipeline Management

```typescript
export interface Lead {
  id: UUID;
  company: Company;
  
  // Source of the lead
  source: {
    type: 'ALUMNI_DISCOVERY' | 'MANUAL_RESEARCH' | 'INBOUND_APPLICATION';
    discoveredBy?: UUID; // TPO staff
    alumni?: UUID[]; // alumni who enabled this connection
  };
  
  // Pipeline state
  status: 'PROPOSED' | 'CONTACTED' | 'RESPONDING' | 'ACTIVE_PARTNER' | 'DORMANT';
  statusTransitionHistory: {
    status: Lead['status'];
    changedAt: ISO8601DateTime;
    changedBy: UUID;
  }[];
  
  // HR contacts at this company
  hrContacts: HRContact[];
  
  // Associated job postings
  jobPostings: JobPosting[];
  
  // Lead generation reasoning
  proposalReasoning: {
    alumniCount: number;
    recentHireCount: number;
    matchedStudentCount: number;
    similarCompaniesHiringCount: number;
  };
  
  // Approval gate for status changes involving outreach
  pendingApproval?: {
    proposedAction: 'SEND_INTRODUCTION' | 'FOLLOW_UP';
    draftedMessage: string;
    approvalRequestedAt: ISO8601DateTime;
    approvalRequestedBy: UUID; // TPO staff or AI agent
  };
}

export interface LeadCandidate {
  id: UUID;
  lead: Lead;
  studentsEligible: UUID[];
  eligibilityReason: {
    skillMatch: string;
    cgpaFit: string;
    departmentMatch: string;
  };
}
```

---

## 4. Deterministic Scoring Engine

The heart of the system. This is **not** an LLM call — it's pure, auditable arithmetic.

### 4.1 Scoring Engine Architecture

```typescript
// Configuration: weights, thresholds, and scoring rules
export interface ScoringEngineConfig {
  weights: {
    skills: number; // 0.4
    cgpa: number; // 0.25
    departmentEligibility: number; // 0.15
    projectRelevance: number; // 0.2
  };
  
  thresholds: {
    minimumCGPA?: number;
    minimumVerifiedSkillsMatch: number; // e.g., 0.5 (50% of required)
    skillMatchingStrategy: 'EXACT_ONLY' | 'FUZZY_WITH_DISTANCE';
    fuzzyMatchingThreshold?: number; // e.g., 0.85
  };
  
  // External settings (can be tweaked by TPO policy)
  confidenceModifiers: {
    unverifiedSkillPenalty: 0.2; // reduce confidence by 20% if skill is unverified
    verifiedSkillBonus: 0.1; // increase by 10% if verified in graph
  };
}

// Input to the scoring engine: all data needed to compute a score
export interface ScoringInput {
  jobPosting: JobPosting;
  student: StudentProfile;
  resume: Resume;
  graphQueryResults: {
    studentVerifiedSkills: string[];
    studentProjects: { projectId: UUID; skills: string[]; }[];
    studentCourses: { courseCode: string; skills: string[]; }[];
  };
}

// Pure function: deterministic, same input → same output always
export interface ScoringEngine {
  /**
   * Compute a match score. This is the single source of truth for scores.
   * Preconditions:
   *  - input.jobPosting must have non-empty requiredSkills
   *  - input.student must have valid CGPA (if required by job)
   *  - input.graphQueryResults must be complete (all graph queries executed)
   *
   * Postconditions:
   *  - returned score.scorePercentage is between 0 and 100
   *  - returned score.componentScores sum to scorePercentage
   *  - returned score.queryTraceId is deterministic for this input (hash)
   *  - same input always produces same output
   */
  computeMatchScore(input: ScoringInput): MatchScore;
  
  /**
   * Audit: replicate a previous score by providing the trace ID.
   * Used to verify "why did this match change?" during explanations.
   */
  replayScoreFromTraceId(traceId: string): MatchScore;
  
  /**
   * Batch scoring: score a student against multiple jobs
   * Returns a ranked list of jobs sorted by match percentage
   */
  scoreStudentAgainstJobBatch(
    studentId: UUID,
    jobIds: UUID[]
  ): Promise<MatchScore[]>;
  
  /**
   * Batch scoring: score a job against eligible students
   * Applies job's eligibility filters (department, cgpa)
   */
  scoreJobAgainstStudentBatch(
    jobId: UUID
  ): Promise<MatchScore[]>;
}

// Implementation sketch (pseudo-TypeScript, actual implementation is in scoring service)
export class DeterministicScoringEngine implements ScoringEngine {
  constructor(
    private neoGraphClient: Neo4jClient,
    private config: ScoringEngineConfig,
    private logger: Logger
  ) {}
  
  async computeMatchScore(input: ScoringInput): Promise<MatchScore> {
    const traceId = this.generateTraceId(input);
    
    // Step 1: Skills matching
    const skillsScore = this.scoreSkillsMatch(
      input.jobPosting.requiredSkills,
      input.jobPosting.optionalSkills,
      input.graphQueryResults.studentVerifiedSkills,
      input.resume.selfReportedSkills
    );
    
    // Step 2: CGPA fit
    const cgpaScore = this.scoreCGPAFit(
      input.student.cgpa,
      input.jobPosting.cgpaMinimum
    );
    
    // Step 3: Department eligibility (binary gate)
    const deptEligible = input.jobPosting.eligibleDepartments.includes(
      input.student.department
    );
    const deptScore = deptEligible
      ? this.config.weights.departmentEligibility * 100
      : 0;
    
    // Step 4: Project relevance
    const projectScore = this.scoreProjectRelevance(
      input.jobPosting.requiredSkills,
      input.graphQueryResults.studentProjects
    );
    
    // Weighted sum
    const finalScore =
      skillsScore.points * this.config.weights.skills +
      cgpaScore.points * this.config.weights.cgpa +
      deptScore +
      projectScore.points * this.config.weights.projectRelevance;
    
    // Determine confidence level
    const confidenceLevel = this.determineConfidence(
      skillsScore.unverifiedCount,
      skillsScore.verifiedCount
    );
    
    this.logger.info('Score computed', {
      traceId,
      jobId: input.jobPosting.id,
      studentId: input.student.userId,
      finalScore,
      confidenceLevel
    });
    
    return {
      jobPostingId: input.jobPosting.id,
      studentId: input.student.userId,
      scorePercentage: Math.round(finalScore),
      componentScores: {
        skillsMatched: skillsScore,
        cgpaFit: cgpaScore,
        departmentEligibility: {
          isEligible: deptEligible,
          points: deptScore,
          weight: this.config.weights.departmentEligibility
        },
        projectRelevance: projectScore
      },
      queryTraceId: traceId,
      computedAt: new Date().toISOString(),
      confidenceLevel,
      confidenceReason: this.generateConfidenceReason(skillsScore)
    };
  }
  
  private scoreSkillsMatch(
    required: string[],
    optional: string[],
    verified: string[],
    unverified: string[]
  ): ScoringComponent {
    // Exact match first
    const verifiedMatches = required.filter(skill =>
      verified.some(v => this.skillsMatch(v, skill))
    );
    
    const unverifiedMatches = required.filter(skill =>
      !verifiedMatches.includes(skill) &&
      unverified.some(u => this.skillsMatch(u, skill))
    );
    
    // Points: verified skills worth more than unverified
    const verifiedPoints = (verifiedMatches.length / required.length) * 100 * 0.7;
    const unverifiedPoints =
      (unverifiedMatches.length / required.length) * 100 * 0.3;
    
    const totalPoints = Math.min(verifiedPoints + unverifiedPoints, 100);
    
    return {
      verified: verifiedMatches,
      unverified: unverifiedMatches,
      missing: required.filter(
        r => ![...verifiedMatches, ...unverifiedMatches].includes(r)
      ),
      points: totalPoints,
      weight: this.config.weights.skills
    };
  }
  
  private scoreCGPAFit(studentCGPA: number, required?: number): ScoringComponent {
    if (!required) return { points: 100, weight: this.config.weights.cgpa };
    
    if (studentCGPA < required) return { points: 0, weight: this.config.weights.cgpa };
    
    const cgpaPoints = Math.min(
      ((studentCGPA - required) / (10 - required)) * 100,
      100
    );
    
    return {
      points: cgpaPoints,
      weight: this.config.weights.cgpa,
      studentCGPA,
      requiredCGPA: required
    };
  }
  
  private scoreProjectRelevance(
    requiredSkills: string[],
    studentProjects: { projectId: UUID; skills: string[] }[]
  ): ScoringComponent {
    let matchedProjects = 0;
    let totalRelevanceScore = 0;
    
    for (const project of studentProjects) {
      const skillOverlap = project.skills.filter(s =>
        requiredSkills.some(r => this.skillsMatch(r, s))
      ).length;
      
      if (skillOverlap > 0) {
        matchedProjects++;
        totalRelevanceScore += Math.min(
          skillOverlap / requiredSkills.length,
          1.0
        );
      }
    }
    
    const relevanceScore =
      studentProjects.length > 0
        ? (totalRelevanceScore / studentProjects.length) * 100
        : 0;
    
    return {
      matchedProjectIds: studentProjects.slice(0, matchedProjects).map(p => p.projectId),
      relevanceScore: Math.min(relevanceScore, 100) / 100,
      points: Math.round((relevanceScore / 100) * 100),
      weight: this.config.weights.projectRelevance
    };
  }
  
  private skillsMatch(skill1: string, skill2: string): boolean {
    // Exact match or fuzzy match if configured
    if (skill1.toLowerCase() === skill2.toLowerCase()) return true;
    
    if (this.config.thresholds.skillMatchingStrategy === 'FUZZY_WITH_DISTANCE') {
      const distance = this.levenshteinDistance(skill1, skill2);
      const maxLen = Math.max(skill1.length, skill2.length);
      const similarity = 1 - distance / maxLen;
      return similarity >= (this.config.thresholds.fuzzyMatchingThreshold || 0.85);
    }
    
    return false;
  }
  
  private levenshteinDistance(a: string, b: string): number {
    const matrix = Array(b.length + 1)
      .fill(null)
      .map(() => Array(a.length + 1).fill(0));
    
    for (let i = 0; i <= a.length; i++) matrix[0][i] = i;
    for (let j = 0; j <= b.length; j++) matrix[j][0] = j;
    
    for (let j = 1; j <= b.length; j++) {
      for (let i = 1; i <= a.length; i++) {
        const indicator = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[j][i] = Math.min(
          matrix[j][i - 1] + 1,
          matrix[j - 1][i] + 1,
          matrix[j - 1][i - 1] + indicator
        );
      }
    }
    
    return matrix[b.length][a.length];
  }
  
  private determineConfidence(unverified: number, verified: number): 'HIGH' | 'MEDIUM' | 'LOW' {
    const ratio = verified / (verified + unverified || 1);
    if (ratio >= 0.8) return 'HIGH';
    if (ratio >= 0.5) return 'MEDIUM';
    return 'LOW';
  }
  
  private generateConfidenceReason(skillsScore: ScoringComponent): string {
    const unverifiedCount = (skillsScore.unverified || []).length;
    if (unverifiedCount > 0) {
      return `${unverifiedCount} skills are self-reported and unverified in the knowledge graph`;
    }
    return 'All matched skills verified from graph data (projects, courses)';
  }
  
  private generateTraceId(input: ScoringInput): string {
    // Deterministic hash of input state
    return this.hashObject({
      jobId: input.jobPosting.id,
      studentId: input.student.userId,
      jobRequirements: input.jobPosting.requiredSkills.sort(),
      studentVerifiedSkills: input.graphQueryResults.studentVerifiedSkills.sort(),
      studentCGPA: input.student.cgpa,
      timestamp: new Date().toISOString().split('T')[0] // daily bucketing for cache
    });
  }
  
  private hashObject(obj: any): string {
    // Use crypto.subtle.digest or similar for real implementation
    return Buffer.from(JSON.stringify(obj)).toString('base64').slice(0, 12);
  }
  
  async replayScoreFromTraceId(traceId: string): Promise<MatchScore> {
    // Look up score cache by traceId
    const cached = await this.cacheClient.get(`score:${traceId}`);
    if (!cached) throw new Error(`No score found for trace ${traceId}`);
    return JSON.parse(cached);
  }
  
  async scoreStudentAgainstJobBatch(studentId: UUID, jobIds: UUID[]): Promise<MatchScore[]> {
    const student = await this.getStudentProfile(studentId);
    const jobs = await this.getJobPostings(jobIds);
    
    const scores = await Promise.all(
      jobs.map(job =>
        this.computeMatchScore({
          jobPosting: job,
          student,
          resume: await this.getResume(studentId),
          graphQueryResults: await this.queryGraphForStudent(studentId)
        })
      )
    );
    
    return scores.sort((a, b) => b.scorePercentage - a.scorePercentage);
  }
  
  async scoreJobAgainstStudentBatch(jobId: UUID): Promise<MatchScore[]> {
    const job = await this.getJobPosting(jobId);
    
    // Apply job's eligibility filters first
    const eligibleStudents = await this.getStudentsByEligibility(
      job.eligibleDepartments,
      job.cgpaMinimum
    );
    
    const scores = await Promise.all(
      eligibleStudents.map(student =>
        this.computeMatchScore({
          jobPosting: job,
          student,
          resume: await this.getResume(student.userId),
          graphQueryResults: await this.queryGraphForStudent(student.userId)
        })
      )
    );
    
    return scores.sort((a, b) => b.scorePercentage - a.scorePercentage);
  }
  
  // Helper methods (actual implementation in data layer)
  private async getStudentProfile(studentId: UUID): Promise<StudentProfile> {
    throw new Error('Not implemented');
  }
  
  private async getJobPostings(jobIds: UUID[]): Promise<JobPosting[]> {
    throw new Error('Not implemented');
  }
  
  private async getResume(studentId: UUID): Promise<Resume> {
    throw new Error('Not implemented');
  }
  
  private async queryGraphForStudent(studentId: UUID): Promise<any> {
    throw new Error('Not implemented');
  }
  
  private async getJobPosting(jobId: UUID): Promise<JobPosting> {
    throw new Error('Not implemented');
  }
  
  private async getStudentsByEligibility(
    departments: string[],
    minCGPA?: number
  ): Promise<StudentProfile[]> {
    throw new Error('Not implemented');
  }
  
  private async cacheClient: any = null;
}
```

### 4.2 Score Computation Properties

**Precondition**: All required inputs are present and valid
- jobPosting.requiredSkills is a non-empty array
- student.cgpa is a valid number (if required by job)
- graphQueryResults contains all graph queries

**Postcondition**: Returned score satisfies invariants
- scorePercentage ∈ [0, 100]
- componentScores.skillsMatched.points + cgpaFit.points + ... ≤ 100
- queryTraceId is deterministic (same input hash → same trace ID)
- confidenceLevel reflects ratio of verified vs. unverified skills

**Loop Invariant** (for batch scoring):
- After processing k jobs: all scores are computed with same algorithm version
- Ranking by scorePercentage remains stable (no score changes mid-batch)

---

## 5. Multi-Agent Orchestrator

All AI logic that generates text or decisions flows through this layer. Crucially: no external actions (emails, database writes, status changes) happen without explicit human approval.

### 5.1 Orchestrator Core

```typescript
// Request types: what the orchestrator can handle
export type OrchestratorRequest =
  | { type: 'EXPLAIN_MATCH'; jobId: UUID; studentId: UUID }
  | { type: 'ANALYZE_RESUME'; resumeId: UUID; targetJobId?: UUID }
  | { type: 'CONDUCT_INTERVIEW'; studentId: UUID; focusSkills: string[] }
  | { type: 'DRAFT_OUTREACH'; templateId: UUID; recipient: HRContact | AlumniProfile }
  | { type: 'GENERATE_LEADS'; targetDepartments?: string[] };

export interface OrchestratorContext {
  userId: UUID;
  userRole: UserRole;
  sessionId: UUID;
  conversationHistory: Message[];
  approvalGateStatus: 'OPEN' | 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface OrchestratorResponse<T> {
  requestId: UUID;
  result: T;
  agentUsed: string;
  logId: UUID; // reference to audit log entry
  requiresApproval: boolean;
  approvalLink?: string;
  generatedAt: ISO8601DateTime;
}

export interface Orchestrator {
  /**
   * Process a user request through the appropriate agent.
   * Precondition: request is well-formed and user is authorized
   * Postcondition: result is generated (or approval requested), logged, and returned
   */
  processRequest(request: OrchestratorRequest, context: OrchestratorContext): Promise<OrchestratorResponse<any>>;
  
  /**
   * Get the conversation state for a session
   */
  getSessionContext(sessionId: UUID): Promise<OrchestratorContext>;
  
  /**
   * Store a message in conversation history (for multi-turn agent logic)
   */
  addMessageToHistory(sessionId: UUID, message: Message): Promise<void>;
}

export class DefaultOrchestrator implements Orchestrator {
  constructor(
    private claudeClient: AnthropicClient,
    private scoringEngine: ScoringEngine,
    private approvalGate: ApprovalGate,
    private auditLogger: AuditLogger,
    private neoGraphClient: Neo4jClient
  ) {}
  
  async processRequest(
    request: OrchestratorRequest,
    context: OrchestratorContext
  ): Promise<OrchestratorResponse<any>> {
    const requestId = generateUUID();
    
    try {
      let result: any;
      let agentName: string;
      let requiresApproval = false;
      
      switch (request.type) {
        case 'EXPLAIN_MATCH':
          ({ result, agentName, requiresApproval } = await this.handleExplainMatch(request));
          break;
        
        case 'ANALYZE_RESUME':
          ({ result, agentName, requiresApproval } = await this.handleAnalyzeResume(request));
          break;
        
        case 'CONDUCT_INTERVIEW':
          ({ result, agentName, requiresApproval } = await this.handleConductInterview(request));
          break;
        
        case 'DRAFT_OUTREACH':
          ({ result, agentName, requiresApproval } = await this.handleDraftOutreach(request));
          break;
        
        case 'GENERATE_LEADS':
          ({ result, agentName, requiresApproval } = await this.handleGenerateLeads(request));
          break;
        
        default:
          throw new Error(`Unknown request type: ${(request as any).type}`);
      }
      
      // Log the action
      const logId = await this.auditLogger.logAgentAction({
        requestId,
        userId: context.userId,
        userRole: context.userRole,
        requestType: request.type,
        agentName,
        result: this.sanitizeForLogging(result),
        requiresApproval,
        timestamp: new Date().toISOString(),
        sessionId: context.sessionId
      });
      
      return {
        requestId,
        result,
        agentUsed: agentName,
        logId,
        requiresApproval,
        approvalLink: requiresApproval ? `/approvals/${requestId}` : undefined,
        generatedAt: new Date().toISOString()
      };
    } catch (error) {
      await this.auditLogger.logAgentError({
        requestId,
        userId: context.userId,
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      });
      throw error;
    }
  }
  
  private async handleExplainMatch(
    request: Extract<OrchestratorRequest, { type: 'EXPLAIN_MATCH' }>
  ): Promise<{ result: MatchExplanation; agentName: string; requiresApproval: boolean }> {
    // Step 1: Get the match score (already computed, deterministic)
    const matchScore = await this.getMatchScore(request.jobId, request.studentId);
    
    if (!matchScore) {
      throw new Error(`No match score found for job ${request.jobId} and student ${request.studentId}`);
    }
    
    // Step 2: Query graph to get the cited nodes
    const citedSkills = await this.neoGraphClient.query(
      `MATCH (s:Student {id: $studentId})-[r:HAS_SKILL]->(sk:Skill)
       WHERE sk.name IN $skillsToExplain
       RETURN sk.name as skill, r.verifiedBy as verifiedBy, r.evidence as evidence`,
      {
        studentId: request.studentId,
        skillsToExplain: [
          ...matchScore.componentScores.skillsMatched.verified,
          ...matchScore.componentScores.skillsMatched.unverified
        ]
      }
    );
    
    // Step 3: LLM generates explanation (Claude)
    const explanation = await this.claudeClient.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 500,
      system: `You are an AI explaining job match scores. 
        You have ONLY the score (${matchScore.scorePercentage}%) and the graph-verified skills.
        You CANNOT state any percentage other than ${matchScore.scorePercentage}%.
        You MUST cite only the skills that appear in the provided graph data.
        If a skill is unverified (self-reported only), mark it with [UNVERIFIED].`,
      messages: [
        {
          role: 'user',
          content: `Explain why this student got a ${matchScore.scorePercentage}% match for this job.
          
        Matched skills (verified from graph):
        ${matchScore.componentScores.skillsMatched.verified.join(', ')}
        
        Unverified skills (claimed by student):
        ${matchScore.componentScores.skillsMatched.unverified.join(', ')}
        
        Missing skills:
        ${matchScore.componentScores.skillsMatched.missing.join(', ')}`
        }
      ]
    });
    
    const narrative =
      explanation.content[0].type === 'text' ? explanation.content[0].text : '';
    
    // Step 4: Bind citations (verify every skill mentioned in narrative against graph)
    const citedSkillsWithEvidence = await this.bindCitations(
      narrative,
      citedSkills,
      matchScore
    );
    
    const result: MatchExplanation = {
      matchScoreId: matchScore.id || 'unknown',
      narrative,
      citedSkills: citedSkillsWithEvidence,
      generatedBy: 'MATCH_EXPLANATION_AGENT',
      generatedAt: new Date().toISOString()
    };
    
    return { result, agentName: 'MATCH_EXPLANATION_AGENT', requiresApproval: false };
  }
  
  private async handleAnalyzeResume(
    request: Extract<OrchestratorRequest, { type: 'ANALYZE_RESUME' }>
  ): Promise<{ result: any; agentName: string; requiresApproval: boolean }> {
    const resume = await this.getResume(request.resumeId);
    const jobPosting = request.targetJobId
      ? await this.getJobPosting(request.targetJobId)
      : null;
    
    // Query graph for this student's verified skills
    const verifiedSkills = await this.neoGraphClient.query(
      `MATCH (s:Student {resumeId: $resumeId})-[:HAS_VERIFIED_SKILL]->(sk:Skill)
       RETURN sk.name as skill, sk.source as source`,
      { resumeId: request.resumeId }
    );
    
    // LLM: analyze resume for gaps
    const analysis = await this.claudeClient.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 800,
      system: `You are a resume analyst for a campus placement platform.
        Analyze the resume for:
        1. Claimed skills that have graph evidence (verified)
        2. Claimed skills with NO graph evidence (unverified)
        3. Skills missing for the target role (if provided)
        
        Be specific: instead of "missing React", say "missing React - widely used in full-stack roles".`,
      messages: [
        {
          role: 'user',
          content: `Resume skills claimed: ${resume.skills.map(s => s.name).join(', ')}
          
        Verified from knowledge graph: ${verifiedSkills.map((s: any) => s.skill).join(', ')}
        
        ${
          jobPosting
            ? `Target job requires: ${jobPosting.requiredSkills.join(', ')}`
            : 'No specific target job.'
        }`
        }
      ]
    });
    
    const analysisText =
      analysis.content[0].type === 'text' ? analysis.content[0].text : '';
    
    return {
      result: {
        resumeId: request.resumeId,
        analysis: analysisText,
        verifiedSkillsCount: verifiedSkills.length,
        unverifiedSkillsCount: resume.skills.length - verifiedSkills.length,
        recommendation:
          verifiedSkills.length / resume.skills.length > 0.7
            ? 'STRONG - Most skills are verified'
            : 'CAUTION - Many unverified skills, consider adding projects'
      },
      agentName: 'RESUME_ANALYSIS_AGENT',
      requiresApproval: false
    };
  }
  
  private async handleConductInterview(
    request: Extract<OrchestratorRequest, { type: 'CONDUCT_INTERVIEW' }>
  ): Promise<{ result: MockInterviewSession; agentName: string; requiresApproval: boolean }> {
    const student = await this.getStudentProfile(request.studentId);
    const resume = await this.getResume(student.userId);
    
    // Select focus skills (from request or top resume claims)
    const focusSkills =
      request.focusSkills.length > 0
        ? request.focusSkills
        : resume.skills.slice(0, 3).map(s => s.name);
    
    const session: MockInterviewSession = {
      id: generateUUID(),
      studentId: request.studentId,
      conductedBy: 'INTERVIEW_AGENT',
      focusClaims: focusSkills.map(skill => ({
        skillName: skill,
        depth: 'MEDIUM' // Adjust per skill if needed
      })),
      questionsAndAnswers: [],
      skillConfidenceMap: new Map(),
      readinessReport: {
        overallReadiness: 'PARTIALLY_READY',
        strengths: [],
        areasForImprovement: []
      },
      visibility: 'PRIVATE_TO_STUDENT',
      conductedAt: new Date().toISOString()
    };
    
    // Multi-turn: AI asks questions, gets responses, evaluates
    for (const claim of session.focusClaims) {
      const projectsForSkill = resume.projects.filter(p =>
        p.skills.includes(claim.skillName)
      );
      
      const question = await this.claudeClient.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 200,
        system: `You are a technical interviewer. Ask ONE specific question about "${claim.skillName}".
          If the student claims a project, ask about that project.
          Go deep: ask about decisions made, tradeoffs, what they'd do differently.`,
        messages: [
          {
            role: 'user',
            content: `Generate a question about their "${claim.skillName}" skill.
            ${projectsForSkill.length > 0 ? `They mention: ${projectsForSkill.map(p => p.name).join(', ')}` : ''}`
          }
        ]
      });
      
      const questionText =
        question.content[0].type === 'text' ? question.content[0].text : '';
      
      // In a real system, this would be interactive (student answers live)
      // For now, return draft interview for student to take
      session.questionsAndAnswers.push({
        questionNumber: session.questionsAndAnswers.length + 1,
        question: questionText,
        studentAnswer: '[PENDING STUDENT RESPONSE]',
        evaluationByAgent: {
          clarityScore: 0.5,
          technicalAccuracyScore: 0.5,
          depthOfKnowledge: 'INTERMEDIATE'
        }
      });
    }
    
    return {
      result: session,
      agentName: 'INTERVIEW_AGENT',
      requiresApproval: false
    };
  }
  
  private async handleDraftOutreach(
    request: Extract<OrchestratorRequest, { type: 'DRAFT_OUTREACH' }>
  ): Promise<{ result: any; agentName: string; requiresApproval: boolean }> {
    const template = await this.getTemplate(request.templateId);
    const recipient = request.recipient;
    
    // LLM: personalize the template
    const draft = await this.claudeClient.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 400,
      system: `You are a professional email writer. Personalize the template below for the recipient.
        Keep it brief (150-200 words). Do NOT invent facts about the recipient — use only provided info.`,
      messages: [
        {
          role: 'user',
          content: `Template:
        ${template.body}
        
        Recipient: ${recipient instanceof HRContact ? recipient.name + ' at ' + recipient.company.name : recipient}
        
        Context: ${template.context || 'General outreach'}`
        }
      ]
    });
    
    const draftText =
      draft.content[0].type === 'text' ? draft.content[0].text : '';
    
    // This REQUIRES approval before sending
    return {
      result: {
        draftId: generateUUID(),
        to: recipient instanceof HRContact ? recipient.email : 'N/A',
        subject: template.subject,
        body: draftText,
        template: template.name,
        generatedAt: new Date().toISOString()
      },
      agentName: 'OUTREACH_AGENT',
      requiresApproval: true // KEY: this cannot send without human click
    };
  }
  
  private async handleGenerateLeads(
    request: Extract<OrchestratorRequest, { type: 'GENERATE_LEADS' }>
  ): Promise<{ result: Lead[]; agentName: string; requiresApproval: boolean }> {
    const targetDepts = request.targetDepartments || ['CSE', 'ECE'];
    
    // Query: companies with recent alumni hires
    const candidateCompanies = await this.neoGraphClient.query(
      `MATCH (a:Alumni)-[:WORKS_AT]->(c:Company)
       WHERE a.graduationDepartment IN $depts
       AND date(a.hireDate) > date.today() - duration('P180D')
       WITH c, COUNT(a) as recentHireCount
       WHERE recentHireCount >= 2
       RETURN c.id, c.name, c.industry, recentHireCount
       ORDER BY recentHireCount DESC
       LIMIT 10`,
      { depts: targetDepts }
    );
    
    // LLM: score leads by opportunity
    const leads: Lead[] = [];
    
    for (const company of candidateCompanies) {
      const leadProposal = await this.claudeClient.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 200,
        system: `Rate this company as a lead opportunity (1-10). Why?`,
        messages: [
          {
            role: 'user',
            content: `Company: ${company.name}, Industry: ${company.industry}. Recent hires: ${company.recentHireCount} alumni.`
          }
        ]
      });
      
      const score = parseInt(
        (leadProposal.content[0].type === 'text'
          ? leadProposal.content[0].text
          : '5'
        ).match(/\d+/)?.[0] || '5'
      );
      
      if (score >= 7) {
        leads.push({
          id: generateUUID(),
          company: company as Company,
          source: {
            type: 'ALUMNI_DISCOVERY',
            alumni: [] // Populated from graph
          },
          status: 'PROPOSED',
          statusTransitionHistory: [
            {
              status: 'PROPOSED',
              changedAt: new Date().toISOString(),
              changedBy: 'LEAD_AGENT'
            }
          ],
          hrContacts: [],
          jobPostings: [],
          proposalReasoning: {
            alumniCount: company.recentHireCount,
            recentHireCount: company.recentHireCount,
            matchedStudentCount: 0,
            similarCompaniesHiringCount: 0
          }
        });
      }
    }
    
    return {
      result: leads,
      agentName: 'LEAD_GENERATION_AGENT',
      requiresApproval: false // Proposals don't require approval, but outreach does
    };
  }
  
  // Helper methods (stubs for brevity; actual implementations fetch from DB)
  private async getMatchScore(jobId: UUID, studentId: UUID): Promise<MatchScore | null> {
    throw new Error('Not implemented');
  }
  
  private async getResume(studentId: UUID): Promise<Resume> {
    throw new Error('Not implemented');
  }
  
  private async getStudentProfile(studentId: UUID): Promise<StudentProfile> {
    throw new Error('Not implemented');
  }
  
  private async getJobPosting(jobId: UUID): Promise<JobPosting> {
    throw new Error('Not implemented');
  }
  
  private async getTemplate(templateId: UUID): Promise<any> {
    throw new Error('Not implemented');
  }
  
  private async bindCitations(
    narrative: string,
    citedSkills: any[],
    matchScore: MatchScore
  ): Promise<MatchExplanation['citedSkills']> {
    throw new Error('Not implemented');
  }
  
  private sanitizeForLogging(result: any): any {
    // Remove sensitive data before logging
    return result;
  }
}
```

---

## 6. Approval Gate & Human-in-the-Loop Architecture

No external action (email sent, status changed, offer made) happens without explicit human approval. This is architectural, not a UI nicety.

### 6.1 Approval Gate Types

```typescript
export enum ApprovalAction {
  // Outreach actions (require TPO approval)
  SEND_HR_EMAIL = 'SEND_HR_EMAIL',
  SEND_ALUMNI_EMAIL = 'SEND_ALUMNI_EMAIL',
  BULK_SEND_EMAIL = 'BULK_SEND_EMAIL',
  
  // Status changes (require TPO approval)
  MOVE_LEAD_TO_CONTACTED = 'MOVE_LEAD_TO_CONTACTED',
  MARK_STUDENT_FOR_COMPANY = 'MARK_STUDENT_FOR_COMPANY',
  
  // Student approval (student must approve)
  STUDENT_EXPORT_CUSTOMIZED_RESUME = 'STUDENT_EXPORT_CUSTOMIZED_RESUME',
  STUDENT_SHARE_INTERVIEW_REPORT = 'STUDENT_SHARE_INTERVIEW_REPORT'
}

export enum ApprovalStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  EXPIRED = 'EXPIRED'
}

export interface ApprovalRequest {
  id: UUID;
  action: ApprovalAction;
  
  // Who must approve
  approverRole: UserRole; // STUDENT, TPO, ADMIN
  approverUserId?: UUID; // specific person if assigned
  
  // Context
  draftContent: string; // what will happen if approved
  metadata: {
    jobId?: UUID;
    studentId?: UUID;
    templateId?: UUID;
    recipientEmail?: string;
  };
  
  // Status
  status: ApprovalStatus;
  statusTransitionHistory: {
    status: ApprovalStatus;
    changedAt: ISO8601DateTime;
    changedBy?: UUID;
  }[];
  
  expiresAt: ISO8601DateTime;
  createdAt: ISO8601DateTime;
}

export interface ApprovalGate {
  /**
   * Create an approval request for a gated action.
   * Precondition: action type is valid and all metadata provided
   * Postcondition: request stored with PENDING status, approver notified
   */
  requestApproval(request: ApprovalRequest): Promise<ApprovalRequest>;
  
  /**
   * Approve a pending request. This EXECUTES the action.
   * Precondition: request.status === PENDING, approver is authorized
   * Postcondition: action executed (email sent, DB updated), request.status = APPROVED
   */
  approveRequest(requestId: UUID, approverUserId: UUID): Promise<void>;
  
  /**
   * Reject a pending request. This DISCARDS the action.
   * Precondition: request.status === PENDING
   * Postcondition: request.status = REJECTED, no side effects
   */
  rejectRequest(requestId: UUID, approverUserId: UUID, reason?: string): Promise<void>;
  
  /**
   * Get pending approvals for a user (dashboard)
   */
  getPendingApprovalsForUser(userId: UUID): Promise<ApprovalRequest[]>;
}

export class DefaultApprovalGate implements ApprovalGate {
  constructor(
    private db: Database,
    private emailClient: EmailBisonClient,
    private auditLogger: AuditLogger,
    private notificationService: NotificationService
  ) {}
  
  async requestApproval(request: ApprovalRequest): Promise<ApprovalRequest> {
    // Store in DB with PENDING status
    const stored = await this.db.approvalRequests.create({
      ...request,
      id: generateUUID(),
      status: ApprovalStatus.PENDING,
      statusTransitionHistory: [
        {
          status: ApprovalStatus.PENDING,
          changedAt: new Date().toISOString()
        }
      ],
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days
    });
    
    // Notify approver(s)
    await this.notificationService.notifyApprovalPending({
      requestId: stored.id,
      action: stored.action,
      approverRole: stored.approverRole,
      approverUserId: stored.approverUserId
    });
    
    return stored;
  }
  
  async approveRequest(requestId: UUID, approverUserId: UUID): Promise<void> {
    const request = await this.db.approvalRequests.findById(requestId);
    
    if (!request) throw new Error(`Approval request not found: ${requestId}`);
    if (request.status !== ApprovalStatus.PENDING) {
      throw new Error(`Cannot approve non-pending request: ${request.status}`);
    }
    
    // EXECUTE the action
    try {
      switch (request.action) {
        case ApprovalAction.SEND_HR_EMAIL:
          await this.emailClient.send({
            to: request.metadata.recipientEmail!,
            subject: '[SUBJECT_FROM_DRAFT]',
            body: request.draftContent
          });
          break;
        
        case ApprovalAction.BULK_SEND_EMAIL:
          // Parse recipients from metadata
          const recipients = (request.metadata as any).recipients || [];
          for (const recipient of recipients) {
            await this.emailClient.send({
              to: recipient.email,
              subject: '[SUBJECT_FROM_DRAFT]',
              body: request.draftContent // Same body for all in template
            });
          }
          break;
        
        case ApprovalAction.MOVE_LEAD_TO_CONTACTED:
          await this.db.leads.update(request.metadata.leadId!, {
            status: 'CONTACTED',
            lastStatusChangeAt: new Date().toISOString()
          });
          break;
        
        case ApprovalAction.STUDENT_EXPORT_CUSTOMIZED_RESUME:
          // Generate resume PDF/DOCX and return URL
          // (actual file service call)
          break;
        
        default:
          throw new Error(`Unknown action type: ${request.action}`);
      }
      
      // Mark as APPROVED
      await this.db.approvalRequests.update(requestId, {
        status: ApprovalStatus.APPROVED,
        statusTransitionHistory: [
          ...request.statusTransitionHistory,
          {
            status: ApprovalStatus.APPROVED,
            changedAt: new Date().toISOString(),
            changedBy: approverUserId
          }
        ]
      });
      
      await this.auditLogger.logApprovalAction({
        requestId,
        action: request.action,
        approvedBy: approverUserId,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      await this.auditLogger.logApprovalError({
        requestId,
        action: request.action,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      throw error;
    }
  }
  
  async rejectRequest(
    requestId: UUID,
    approverUserId: UUID,
    reason?: string
  ): Promise<void> {
    const request = await this.db.approvalRequests.findById(requestId);
    
    if (!request) throw new Error(`Approval request not found: ${requestId}`);
    if (request.status !== ApprovalStatus.PENDING) {
      throw new Error(`Cannot reject non-pending request: ${request.status}`);
    }
    
    // Mark as REJECTED (no side effects)
    await this.db.approvalRequests.update(requestId, {
      status: ApprovalStatus.REJECTED,
      statusTransitionHistory: [
        ...request.statusTransitionHistory,
        {
          status: ApprovalStatus.REJECTED,
          changedAt: new Date().toISOString(),
          changedBy: approverUserId
        }
      ]
    });
    
    await this.auditLogger.logApprovalRejection({
      requestId,
      action: request.action,
      rejectedBy: approverUserId,
      reason,
      timestamp: new Date().toISOString()
    });
  }
  
  async getPendingApprovalsForUser(userId: UUID): Promise<ApprovalRequest[]> {
    return this.db.approvalRequests.query({
      status: ApprovalStatus.PENDING,
      approverUserId: userId,
      expiresAt: { $gt: new Date().toISOString() }
    });
  }
}
```

---

## 7. API Layer & Service Contracts

### 7.1 Student Dashboard API

```typescript
export interface StudentDashboardAPI {
  // Job discovery
  GET /api/student/jobs/recommended
  // Returns: ranked list of Job Postings matching the student
  // Query params: page, limit, filters (department, salary, deadline)
  // Response: { jobs: JobPosting[], totalCount, page, nextCursor }
  
  GET /api/student/jobs/:jobId/match-score
  // Returns: MatchScore with explainability breakdown
  // Response: MatchScore (see §3.2)
  
  GET /api/student/jobs/:jobId/match-explanation
  // Returns: LLM-generated explanation (cached or generated on demand)
  // Response: MatchExplanation (see §3.2)
  
  // Resume management
  POST /api/student/resume/upload
  // Upload resume PDF/DOCX
  // Body: FormData with resume file
  // Response: { resumeId, parseStatus, skillsExtracted: string[] }
  
  GET /api/student/resume/:resumeId/analysis
  // Get skill gap analysis
  // Response: { analysis: string, verifiedCount, unverifiedCount, recommendation }
  
  POST /api/student/resume/customize-for-job
  // Get resume customization suggestions for a specific job
  // Body: { jobId, resumeId }
  // Response: CustomizedResume (see §3.3)
  
  POST /api/student/resume/customize/:customizedResumeId/approve-change
  // Student approves individual bullet-point rewrites
  // Body: { projectId, bulletPointIndex, approved }
  // Response: { approved, customizationStatus }
  
  POST /api/student/resume/customize/:customizedResumeId/export
  // Export customized resume (creates approval request)
  // Response: ApprovalRequest with export link
  
  // Mock interviews
  POST /api/student/interviews/start
  // Start a mock interview session
  // Body: { focusSkills?: string[] }
  // Response: MockInterviewSession with first question
  
  POST /api/student/interviews/:sessionId/answer
  // Submit answer to current question
  // Body: { questionNumber, answer }
  // Response: { nextQuestion, evaluationOfPreviousAnswer }
  
  GET /api/student/interviews/:sessionId/report
  // Get final interview readiness report
  // Response: { readinessReport, skillConfidenceMap, sharingOption }
  
  POST /api/student/interviews/:sessionId/share-with-tpo
  // Student opts to share interview results with TPO
  // Body: { share: boolean }
  // Response: { sharingStatus, approvalId? }
  
  // Alumni connect
  GET /api/student/alumni/by-company/:companyId
  // List alumni working at a company
  // Response: { alumni: AlumniConnection[], totalCount }
  
  POST /api/student/alumni/:alumniId/request-mentoring
  // Send mentoring request (templates only, no free-form)
  // Body: { templateId, personalMessage }
  // Response: ApprovalRequest (sent to TPO first)
  
  // Activity center
  GET /api/student/activity
  // Timeline of student's own actions (resume uploads, interview sessions, applications)
  // Response: { activities: Activity[], totalCount }
}

// Implementation skeleton
export class StudentDashboardController {
  constructor(
    private studentService: StudentService,
    private scoringEngine: ScoringEngine,
    private orchestrator: Orchestrator,
    private approvalGate: ApprovalGate
  ) {}
  
  async getRecommendedJobs(studentId: UUID, query: any) {
    const student = await this.studentService.getProfile(studentId);
    const activeJobs = await this.studentService.getActiveJobPostings(
      student.department,
      student.graduationYear
    );
    
    const scores = await this.scoringEngine.scoreStudentAgainstJobBatch(
      studentId,
      activeJobs.map(j => j.id)
    );
    
    return {
      jobs: scores.map(s => ({
        ...s,
        // Include job details too
      })),
      totalCount: scores.length,
      page: query.page || 1
    };
  }
  
  async getMatchScore(studentId: UUID, jobId: UUID) {
    const score = await this.scoringEngine.computeMatchScore({
      jobPosting: await this.getJobPosting(jobId),
      student: await this.studentService.getProfile(studentId),
      resume: await this.studentService.getResume(studentId),
      graphQueryResults: await this.queryGraphForStudent(studentId)
    });
    
    return score;
  }
  
  async getMatchExplanation(studentId: UUID, jobId: UUID) {
    const response = await this.orchestrator.processRequest(
      { type: 'EXPLAIN_MATCH', jobId, studentId },
      {
        userId: studentId,
        userRole: UserRole.STUDENT,
        sessionId: generateUUID(),
        conversationHistory: []
      }
    );
    
    return response.result as MatchExplanation;
  }
}
```

### 7.2 TPO Dashboard API

```typescript
export interface TPODashboardAPI {
  // CRM: Companies & HR contacts
  GET /api/tpo/companies
  // List companies with relationship health
  // Response: { companies: Company[], totalCount }
  
  GET /api/tpo/companies/:companyId/health
  // Relationship health score, alumni count, recent hiring activity
  // Response: { alumni: number, recentHires: number, activePostings: number, lastInteraction }
  
  POST /api/tpo/contacts/add
  // Manually add HR contact
  // Body: { email, name, companyId, title }
  // Response: { contactId, verificationStatus }
  
  // Leads & pipeline
  GET /api/tpo/leads
  // Kanban board data: leads grouped by status
  // Response: { proposed: Lead[], contacted: Lead[], responding: Lead[], active: Lead[] }
  
  POST /api/tpo/leads/:leadId/move
  // Move lead to next pipeline stage (creates approval request if outreach needed)
  // Body: { newStatus, draftMessage? }
  // Response: ApprovalRequest if outreach, or updated Lead
  
  // Job postings & eligible students
  POST /api/tpo/jobs/create
  // Create job posting
  // Body: { title, company, requiredSkills, cgpa, departments, deadline }
  // Response: { jobId, eligibleStudentCount }
  
  GET /api/tpo/jobs/:jobId/candidates
  // Get ranked candidates for job (uses scoring engine)
  // Query: filters (minScore, department)
  // Response: { candidates: MatchScore[], totalCount }
  
  // Segmentation & filtering
  POST /api/tpo/segments/create
  // Create a reusable student segment
  // Body: { name, filters: { cgpa, department, skills, graduationYear } }
  // Response: { segmentId, matchedStudentCount }
  
  GET /api/tpo/segments/:segmentId/students
  // Get students matching a segment
  // Response: { students: StudentProfile[], totalCount }
  
  // Outreach
  POST /api/tpo/outreach/draft
  // Draft bulk outreach (creates ApprovalRequest)
  // Body: { template, recipients: HRContact[], personalizedContent? }
  // Response: ApprovalRequest with batch ID
  
  POST /api/tpo/outreach/template/create
  // Create email template
  // Body: { name, subject, body, context }
  // Response: { templateId }
  
  // Agent activity
  GET /api/tpo/agents/activity
  // Timeline of all AI agent actions (not human actions)
  // Query: filters (agentName, actionType, dateRange)
  // Response: { activities: AgentAction[], totalCount }
  
  GET /api/tpo/agents/activity/:logId
  // Deep dive into specific agent action
  // Response: { action, input, output, reasoning, approvalStatus, approvalHistory }
  
  // Approvals
  GET /api/tpo/approvals/pending
  // Get pending approval requests for this TPO
  // Response: { approvals: ApprovalRequest[], totalCount }
  
  POST /api/tpo/approvals/:requestId/approve
  // Approve an outreach or action
  // Response: { approved, executedAt, result }
  
  POST /api/tpo/approvals/:requestId/reject
  // Reject an approval request
  // Body: { reason? }
  // Response: { rejected, reason }
}

export class TPODashboardController {
  constructor(
    private tpoService: TPOService,
    private approvalGate: ApprovalGate,
    private orchestrator: Orchestrator,
    private scoringEngine: ScoringEngine
  ) {}
  
  async getLeads(tpoId: UUID) {
    const leads = await this.tpoService.getLeads(tpoId);
    
    return {
      proposed: leads.filter(l => l.status === 'PROPOSED'),
      contacted: leads.filter(l => l.status === 'CONTACTED'),
      responding: leads.filter(l => l.status === 'RESPONDING'),
      active: leads.filter(l => l.status === 'ACTIVE_PARTNER')
    };
  }
  
  async moveLeadStatus(tpoId: UUID, leadId: UUID, newStatus: string) {
    const lead = await this.tpoService.getLead(leadId);
    
    // If moving to CONTACTED, requires outreach approval
    if (newStatus === 'CONTACTED' && lead.status === 'PROPOSED') {
      const approvalRequest = await this.approvalGate.requestApproval({
        action: ApprovalAction.MOVE_LEAD_TO_CONTACTED,
        approverRole: UserRole.TPO,
        approverUserId: tpoId,
        draftContent: `Move lead "${lead.company.name}" from PROPOSED to CONTACTED`,
        metadata: { leadId },
        status: ApprovalStatus.PENDING,
        statusTransitionHistory: [],
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString()
      });
      
      return approvalRequest;
    }
    
    // Other status changes are immediate
    return this.tpoService.updateLeadStatus(leadId, newStatus);
  }
  
  async generateLeads(tpoId: UUID, departments: string[]) {
    const response = await this.orchestrator.processRequest(
      { type: 'GENERATE_LEADS', targetDepartments: departments },
      {
        userId: tpoId,
        userRole: UserRole.TPO,
        sessionId: generateUUID(),
        conversationHistory: []
      }
    );
    
    return response.result as Lead[];
  }
}
```

---

## 8. Neo4j Graph Schema

The graph stores all relationship data (skills, alumni, companies, projects). It's the single source of truth for computing match scores.

### 8.1 Node Types

```typescript
// Cypher schema definition
/*
CREATE CONSTRAINT student_id IF NOT EXISTS FOR (n:Student) REQUIRE n.id IS UNIQUE;
CREATE CONSTRAINT company_id IF NOT EXISTS FOR (n:Company) REQUIRE n.linkedinId IS UNIQUE;
CREATE CONSTRAINT skill_name IF NOT EXISTS FOR (n:Skill) REQUIRE n.name IS UNIQUE;
CREATE CONSTRAINT project_id IF NOT EXISTS FOR (n:Project) REQUIRE n.id IS UNIQUE;
CREATE CONSTRAINT alumni_id IF NOT EXISTS FOR (n:Alumni) REQUIRE n.userId IS UNIQUE;

CREATE INDEX idx_student_dept IF NOT EXISTS FOR (n:Student) ON (n.department, n.graduationYear);
CREATE INDEX idx_skill_category IF NOT EXISTS FOR (n:Skill) ON (n.category);
CREATE INDEX idx_company_industry IF NOT EXISTS FOR (n:Company) ON (n.industry);
CREATE INDEX idx_project_skills IF NOT EXISTS FOR (n:Project) ON (n.skillTags);
*/

// Node definitions
export interface GraphNode {
  id: string;
  labels: string[];
  properties: Record<string, any>;
}

// Student node
export interface StudentNode {
  id: UUID; // same as StudentProfile.userId
  labels: ['Student'];
  properties: {
    rollNumber: string;
    department: string;
    graduationYear: number;
    cgpa: number;
    resumeEmbedding: Vector1536;
  };
}

// Skill node
export interface SkillNode {
  id: string;
  labels: ['Skill'];
  properties: {
    name: string;
    category: 'PROGRAMMING' | 'FRAMEWORK' | 'TOOL' | 'DOMAIN' | 'SOFT';
    relatedSkills: string[]; // e.g., React → JavaScript, Node.js
  };
}

// Project node (part of student's portfolio)
export interface ProjectNode {
  id: UUID;
  labels: ['Project'];
  properties: {
    studentId: UUID;
    name: string;
    description: string;
    duration: { start: ISO8601DateTime; end: ISO8601DateTime };
    skillTags: string[];
    links: {
      github?: string;
      liveDemo?: string;
    };
  };
}

// Company node
export interface CompanyNode {
  id: string;
  labels: ['Company'];
  properties: {
    linkedinId: string; // link to LinkedIn mirror schema
    name: string;
    industry: string;
    size: string;
  };
}

// Alumni node (edges to both Student and Company)
export interface AlumniNode {
  id: UUID;
  labels: ['Alumni'];
  properties: {
    userId: UUID;
    studentId: UUID; // link to Student node
    companyId: string;
    currentTitle: string;
    joinedDate: ISO8601DateTime;
  };
}

// Job requirement node
export interface JobRequirementNode {
  id: UUID;
  labels: ['JobRequirement'];
  properties: {
    jobId: UUID;
    requiredSkills: string[];
    optionalSkills: string[];
    minCGPA?: number;
    eligibleDepartments: string[];
  };
}

// Course node (for skill verification)
export interface CourseNode {
  id: string; // course code
  labels: ['Course'];
  properties: {
    name: string;
    department: string;
    skillsTeach: string[];
  };
}
```

### 8.2 Relationship Types

```typescript
/*
Cypher relationships:

STUDENT -[:HAS_SKILL {verifiedBy, confidence}]-> SKILL
STUDENT -[:COMPLETED_PROJECT]-> PROJECT
STUDENT -[:COMPLETED_COURSE]-> COURSE
STUDENT -[:ATTENDED_COLLEGE]-> COLLEGE

PROJECT -[:USES_SKILL]-> SKILL
PROJECT -[:BUILT_WITH_TECH]-> SKILL
COURSE -[:TEACHES_SKILL]-> SKILL

ALUMNI -[:WORKS_AT]-> COMPANY
ALUMNI -[:MENTORS]-> STUDENT

JOB -[:REQUIRES_SKILL]-> SKILL
JOB -[:OPTIONAL_SKILL]-> SKILL
JOB -[:POSTED_BY_COMPANY]-> COMPANY

STUDENT -[:IS_ELIGIBLE_FOR]-> JOB (computed, cached relationship)
STUDENT -[:MATCHED_WITH]-> JOB (computed, cached with score)
*/

export enum RelationshipType {
  HAS_SKILL = 'HAS_SKILL',
  COMPLETED_PROJECT = 'COMPLETED_PROJECT',
  COMPLETED_COURSE = 'COMPLETED_COURSE',
  ATTENDED_COLLEGE = 'ATTENDED_COLLEGE',
  
  USES_SKILL = 'USES_SKILL',
  TEACHES_SKILL = 'TEACHES_SKILL',
  
  WORKS_AT = 'WORKS_AT',
  MENTORS = 'MENTORS',
  
  REQUIRES_SKILL = 'REQUIRES_SKILL',
  POSTED_BY = 'POSTED_BY',
  
  IS_ELIGIBLE_FOR = 'IS_ELIGIBLE_FOR', // cached
  MATCHED_WITH = 'MATCHED_WITH' // cached with score
}

export interface GraphRelationship {
  source: string; // node ID
  target: string; // node ID
  type: RelationshipType;
  properties: Record<string, any>;
}

// HAS_SKILL relationship: student claimed or demonstrated a skill
export interface HasSkillRelationship {
  type: RelationshipType.HAS_SKILL;
  properties: {
    verifiedBy: 'PROJECT' | 'COURSE' | 'CERTIFICATION' | 'SELF_REPORTED';
    confidence: number; // 0-1, 1.0 = verified from graph
    evidenceIds?: string[]; // links to project/course IDs
    addedAt: ISO8601DateTime;
  };
}

// Example queries used by the scoring engine
export const GraphQueries = {
  // Get all skills a student has (with verification status)
  studentSkills: `
    MATCH (s:Student {id: $studentId})-[rel:HAS_SKILL]->(sk:Skill)
    RETURN sk.name as skill, rel.verifiedBy as verifiedBy, rel.confidence as confidence
    ORDER BY rel.confidence DESC
  `,
  
  // Get all projects a student completed
  studentProjects: `
    MATCH (s:Student {id: $studentId})-[:COMPLETED_PROJECT]->(p:Project)
    MATCH (p)-[:USES_SKILL]->(sk:Skill)
    RETURN p.id as projectId, p.name as projectName, collect(sk.name) as skills
  `,
  
  // Get alumni working at a specific company
  alumniAtCompany: `
    MATCH (a:Alumni)-[:WORKS_AT]->(c:Company {linkedinId: $companyId})
    RETURN a.userId as alumniId, a.currentTitle as title
  `,
  
  // Get companies with recent alumni hires (for lead generation)
  companiesWithRecentHires: `
    MATCH (al:Alumni {graduationDepartment: $department})-[:WORKS_AT]->(c:Company)
    WHERE datetime(al.joinedDate) > datetime.now() - duration('P180D')
    WITH c, count(al) as recentHireCount
    WHERE recentHireCount >= 2
    RETURN c.linkedinId as companyId, c.name as companyName, recentHireCount
    ORDER BY recentHireCount DESC
  `,
  
  // Get students eligible for a job (gates: department, CGPA)
  eligibleStudentsForJob: `
    MATCH (j:JobRequirement {jobId: $jobId})
    MATCH (s:Student)
    WHERE s.department IN j.eligibleDepartments
    AND (j.minCGPA IS NULL OR s.cgpa >= j.minCGPA)
    RETURN s.id as studentId
  `,
  
  // Get skill recommendations for a student targeting a role
  missingSkillsForRole: `
    MATCH (j:JobRequirement {jobId: $jobId})-[:REQUIRES_SKILL]->(reqSkill:Skill)
    MATCH (s:Student {id: $studentId})
    WITH s, collect(reqSkill.name) as requiredSkills
    MATCH (s)-[:HAS_SKILL]->(haveSkill:Skill)
    WITH requiredSkills, collect(haveSkill.name) as haveSkills
    RETURN [skill IN requiredSkills WHERE NOT skill IN haveSkills] as missingSkills
  `
};
```

---

## 9. Audit Log & Observability

Every agent action, approval, and external communication is logged to a single immutable audit table. This log powers:
1. **Explainability** (UI shows "why did this happen")
2. **Compliance** (audit trail for stakeholders)
3. **Debugging** (engineers trace system behavior)

### 9.1 Audit Log Schema

```typescript
export enum AuditEventType {
  // Agent actions
  AGENT_INVOKED = 'AGENT_INVOKED',
  AGENT_COMPLETED = 'AGENT_COMPLETED',
  AGENT_ERROR = 'AGENT_ERROR',
  
  // Approvals
  APPROVAL_REQUESTED = 'APPROVAL_REQUESTED',
  APPROVAL_GRANTED = 'APPROVAL_GRANTED',
  APPROVAL_REJECTED = 'APPROVAL_REJECTED',
  
  // External actions
  EMAIL_SENT = 'EMAIL_SENT',
  EMAIL_DELIVERED = 'EMAIL_DELIVERED',
  EMAIL_FAILED = 'EMAIL_FAILED',
  EMAIL_OPENED = 'EMAIL_OPENED',
  EMAIL_REPLIED = 'EMAIL_REPLIED',
  
  // Data changes
  SCORE_COMPUTED = 'SCORE_COMPUTED',
  STUDENT_PROFILE_UPDATED = 'STUDENT_PROFILE_UPDATED',
  JOB_POSTED = 'JOB_POSTED',
  LEAD_STATUS_CHANGED = 'LEAD_STATUS_CHANGED',
  
  // User actions
  USER_LOGIN = 'USER_LOGIN',
  USER_LOGOUT = 'USER_LOGOUT',
  RESUME_UPLOADED = 'RESUME_UPLOADED'
}

export interface AuditLogEntry {
  id: UUID;
  eventType: AuditEventType;
  timestamp: ISO8601DateTime;
  
  // Actor
  actorId: UUID; // user or system
  actorRole: UserRole;
  
  // Context
  resourceType: 'STUDENT' | 'JOB' | 'LEAD' | 'EMAIL' | 'SCORE' | 'APPROVAL';
  resourceId: UUID;
  
  // Details
  actionDescription: string;
  input?: Record<string, any>; // sanitized (no passwords, emails)
  output?: Record<string, any>;
  
  // For agent actions
  agentName?: string;
  agentRequestId?: UUID;
  
  // For approvals
  approvalRequestId?: UUID;
  approvalStatus?: ApprovalStatus;
  approverComments?: string;
  
  // For emails
  emailTrackingId?: string; // from EmailBison
  emailStatus?: 'DRAFTED' | 'QUEUED' | 'SENT' | 'FAILED' | 'BOUNCED';
  recipient?: string; // sanitized to domain only
  
  // Errors
  errorCode?: string;
  errorMessage?: string;
  
  // Immutable
  createdAt: ISO8601DateTime; // should equal timestamp
}

export interface AuditLogger {
  // Log agent action
  logAgentAction(event: {
    requestId: UUID;
    userId: UUID;
    userRole: UserRole;
    requestType: string;
    agentName: string;
    result: any;
    requiresApproval: boolean;
    timestamp: ISO8601DateTime;
    sessionId: UUID;
  }): Promise<UUID>;
  
  // Log approval decision
  logApprovalAction(event: {
    requestId: UUID;
    action: ApprovalAction;
    approvedBy: UUID;
    timestamp: ISO8601DateTime;
  }): Promise<UUID>;
  
  // Query audit log
  queryAuditLog(filters: {
    resourceId?: UUID;
    eventType?: AuditEventType;
    actorId?: UUID;
    dateRange?: { start: ISO8601DateTime; end: ISO8601DateTime };
    limit?: number;
  }): Promise<AuditLogEntry[]>;
  
  // Get entry by ID (for detailed view)
  getAuditEntry(id: UUID): Promise<AuditLogEntry>;
}

export class PostgresAuditLogger implements AuditLogger {
  constructor(private db: Database) {}
  
  async logAgentAction(event: any): Promise<UUID> {
    const id = generateUUID();
    
    await this.db.query(`
      INSERT INTO audit_logs (
        id, eventType, timestamp, actorId, actorRole,
        resourceType, resourceId, actionDescription,
        agentName, agentRequestId, input, output, sessionId
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
    `, [
      id,
      AuditEventType.AGENT_INVOKED,
      event.timestamp,
      event.userId,
      event.userRole,
      'AGENT_ACTION',
      event.requestId,
      `Agent ${event.agentName} invoked for ${event.requestType}`,
      event.agentName,
      event.requestId,
      JSON.stringify({}), // input (sanitized)
      JSON.stringify(event.result),
      event.sessionId
    ]);
    
    return id;
  }
  
  async logApprovalAction(event: any): Promise<UUID> {
    const id = generateUUID();
    
    await this.db.query(`
      INSERT INTO audit_logs (
        id, eventType, timestamp, actorId, resourceType, resourceId,
        actionDescription, approvalRequestId, approvalStatus
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    `, [
      id,
      AuditEventType.APPROVAL_GRANTED,
      event.timestamp,
      event.approvedBy,
      'APPROVAL',
      event.requestId,
      `Approved action: ${event.action}`,
      event.requestId,
      ApprovalStatus.APPROVED
    ]);
    
    return id;
  }
  
  async queryAuditLog(filters: any): Promise<AuditLogEntry[]> {
    let query = 'SELECT * FROM audit_logs WHERE 1=1';
    const params: any[] = [];
    
    if (filters.resourceId) {
      query += ` AND resourceId = $${params.length + 1}`;
      params.push(filters.resourceId);
    }
    
    if (filters.eventType) {
      query += ` AND eventType = $${params.length + 1}`;
      params.push(filters.eventType);
    }
    
    if (filters.dateRange) {
      query += ` AND timestamp BETWEEN $${params.length + 1} AND $${params.length + 2}`;
      params.push(filters.dateRange.start, filters.dateRange.end);
    }
    
    query += ' ORDER BY timestamp DESC LIMIT $' + (params.length + 1);
    params.push(filters.limit || 100);
    
    return this.db.query(query, params);
  }
  
  async getAuditEntry(id: UUID): Promise<AuditLogEntry> {
    const [entry] = await this.db.query(
      'SELECT * FROM audit_logs WHERE id = $1',
      [id]
    );
    return entry;
  }
}
```

---

## 10. Deployment & Configuration

### 10.1 Environment Configuration

```typescript
export interface LinkSiConfig {
  // Database
  postgres: {
    host: string;
    port: number;
    database: string;
    user: string;
    password: string;
  };
  
  neo4j: {
    uri: string;
    user: string;
    password: string;
    database: string;
  };
  
  // External services
  anthropic: {
    apiKey: string;
    model: 'claude-3-5-sonnet-20241022';
  };
  
  emailBison: {
    apiKey: string;
    fromAddress: string;
    fromName: string;
  };
  
  // Scoring engine config
  scoring: {
    weights: {
      skills: 0.4;
      cgpa: 0.25;
      departmentEligibility: 0.15;
      projectRelevance: 0.2;
    };
    thresholds: {
      skillMatchingStrategy: 'FUZZY_WITH_DISTANCE';
      fuzzyMatchingThreshold: 0.85;
    };
  };
  
  // Approval gate
  approvals: {
    expirationDays: 7;
    notificationMethod: 'EMAIL' | 'IN_APP' | 'BOTH';
  };
  
  // Audit log
  audit: {
    retentionDays: 365; // 1 year retention
    compressionAfterDays: 30;
  };
}

// Load config from environment
export const loadConfig = (): LinkSiConfig => {
  return {
    postgres: {
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      database: process.env.DB_NAME || 'linksi',
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || ''
    },
    neo4j: {
      uri: process.env.NEO4J_URI || 'bolt://localhost:7687',
      user: process.env.NEO4J_USER || 'neo4j',
      password: process.env.NEO4J_PASSWORD || '',
      database: process.env.NEO4J_DB || 'neo4j'
    },
    anthropic: {
      apiKey: process.env.ANTHROPIC_API_KEY || '',
      model: 'claude-3-5-sonnet-20241022'
    },
    emailBison: {
      apiKey: process.env.EMAIL_BISON_API_KEY || '',
      fromAddress: process.env.EMAIL_FROM_ADDRESS || 'noreply@linksi.app',
      fromName: process.env.EMAIL_FROM_NAME || 'LinkSi Team'
    },
    scoring: {
      weights: {
        skills: 0.4,
        cgpa: 0.25,
        departmentEligibility: 0.15,
        projectRelevance: 0.2
      },
      thresholds: {
        skillMatchingStrategy: 'FUZZY_WITH_DISTANCE',
        fuzzyMatchingThreshold: 0.85
      }
    },
    approvals: {
      expirationDays: 7,
      notificationMethod: 'BOTH'
    },
    audit: {
      retentionDays: 365,
      compressionAfterDays: 30
    }
  };
};
```

---

## 11. Correctness Properties & Test Strategy

### 11.1 Scoring Engine Properties

**Property 1: Determinism**
```typescript
// For identical input, scoring must produce identical output
property('scoreComputesDeterministically', () => {
  const input: ScoringInput = {
    jobPosting: testJob,
    student: testStudent,
    resume: testResume,
    graphQueryResults: testGraphResults
  };
  
  const score1 = scoringEngine.computeMatchScore(input);
  const score2 = scoringEngine.computeMatchScore(input);
  
  expect(score1.scorePercentage).toBe(score2.scorePercentage);
  expect(score1.queryTraceId).toBe(score2.queryTraceId);
});
```

**Property 2: Score Bounds**
```typescript
property('scoreAlwaysBetween0And100', (input: ScoringInput) => {
  const score = scoringEngine.computeMatchScore(input);
  expect(score.scorePercentage).toBeGreaterThanOrEqual(0);
  expect(score.scorePercentage).toBeLessThanOrEqual(100);
});
```

**Property 3: Component Sum**
```typescript
property('componentScoresRespectWeights', (input: ScoringInput) => {
  const score = scoringEngine.computeMatchScore(input);
  const sum =
    score.componentScores.skillsMatched.points * score.componentScores.skillsMatched.weight +
    score.componentScores.cgpaFit.points * score.componentScores.cgpaFit.weight +
    score.componentScores.departmentEligibility.points * score.componentScores.departmentEligibility.weight +
    score.componentScores.projectRelevance.points * score.componentScores.projectRelevance.weight;
  
  expect(sum).toBeCloseTo(score.scorePercentage, 0); // within rounding error
});
```

**Property 4: Score Monotonicity (on skill match)**
```typescript
property('scoreIncreasesWith MoreSkillMatches', () => {
  const inputWithFewerSkills = {
    ...baseInput,
    graphQueryResults: {
      ...baseInput.graphQueryResults,
      studentVerifiedSkills: ['React', 'Node.js']
    }
  };
  
  const inputWithMoreSkills = {
    ...baseInput,
    graphQueryResults: {
      ...baseInput.graphQueryResults,
      studentVerifiedSkills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL']
    }
  };
  
  const scoreFewerSkills = scoringEngine.computeMatchScore(inputWithFewerSkills);
  const scoreMoreSkills = scoringEngine.computeMatchScore(inputWithMoreSkills);
  
  expect(scoreMoreSkills.scorePercentage).toBeGreaterThanOrEqual(scoreFewerSkills.scorePercentage);
});
```

### 11.2 Approval Gate Properties

**Property 5: No Action Without Approval**
```typescript
property('noCommunicationWithoutApprovalGrant', async () => {
  const approvalRequest = new ApprovalRequest({
    action: ApprovalAction.SEND_HR_EMAIL,
    status: ApprovalStatus.PENDING
  });
  
  // Verify email NOT sent yet
  const sentEmails = await emailService.getSentEmails({
    to: approvalRequest.metadata.recipientEmail
  });
  
  const emailCountBefore = sentEmails.length;
  
  // Now approve
  await approvalGate.approveRequest(approvalRequest.id, approverId);
  
  // Verify email WAS sent
  const sentEmailsAfter = await emailService.getSentEmails({
    to: approvalRequest.metadata.recipientEmail
  });
  
  expect(sentEmailsAfter.length).toBe(emailCountBefore + 1);
});
```

**Property 6: Audit Trail Completeness**
```typescript
property('everyApprovalIsAudited', async () => {
  const approvalRequest = await approvalGate.requestApproval({
    action: ApprovalAction.MOVE_LEAD_TO_CONTACTED,
    ...
  });
  
  await approvalGate.approveRequest(approvalRequest.id, userId);
  
  const auditLog = await auditLogger.queryAuditLog({
    resourceId: approvalRequest.id,
    eventType: AuditEventType.APPROVAL_GRANTED
  });
  
  expect(auditLog.length).toBeGreaterThan(0);
  expect(auditLog[0].actorId).toBe(userId);
  expect(auditLog[0].timestamp).toBeDefined();
});
```

### 11.3 Resume Customization Properties

**Property 7: No Invented Skills**
```typescript
property('customizedResumeOnlyUsesVerifiedSkills', async () => {
  const customization = await resumeService.customizeResumeForJob({
    resumeId,
    jobId
  });
  
  // Extract all skills mentioned in customized bullet points
  const mentionedSkills = extractSkillsFromText(customization.customization.suggestedBulletPointRewritesPerProject);
  
  // Verify each mentioned skill exists in original resume or graph
  for (const skill of mentionedSkills) {
    const inOriginalResume = originalResume.skills.some(s => s.name === skill);
    const inGraph = studentVerifiedSkills.includes(skill);
    
    expect(inOriginalResume || inGraph).toBe(true);
  }
});
```

### 11.4 Test Execution

```typescript
// Unit tests
npm run test:unit

// Property-based tests (using fast-check)
npm run test:properties

// Integration tests (real Neo4j + PostgreSQL)
npm run test:integration

// Approval gate scenarios
npm run test:approvals

// Scoring engine correctness
npm run test:scoring -- --verbose
```

---

## 12. Error Handling & Resilience

### 12.1 Common Failure Scenarios

| Scenario | Behavior | User Impact |
|----------|----------|------------|
| Neo4j graph query timeout | Fallback to cached scores; show "scores may be outdated" badge | Low (data is stale but usable) |
| Resume upload parse fails | Return structured error; prompt user to re-upload or manually tag skills | Medium (user blocked, but temporary) |
| Claude API rate limit | Queue request, retry with exponential backoff; notify TPO of delay | Low (eventual consistency) |
| EmailBison delivery fails | Mark email as FAILED in audit log; display error to TPO with retry button | High (reputational risk if silent) |
| Database connection loss | Gracefully degrade; read-only mode until reconnected | Medium (until resolved) |
| Approval request expires | Automatically reject; notify approver that action was discarded | Medium (user must restart) |
| Student submits false interview answer | Interview agent flags as "unusual answer pattern"; lower confidence but doesn't block | Low (non-punitive) |

### 12.2 Error Recovery Strategies

```typescript
export interface ErrorRecoveryStrategy {
  // Retry with exponential backoff
  retryWithBackoff: (
    operation: () => Promise<any>,
    maxRetries: number = 3,
    initialDelayMs: number = 100
  ) => Promise<any>;
  
  // Fallback to cached data
  fallbackToCache: (
    cacheKey: string,
    currentOperation: () => Promise<any>
  ) => Promise<any>;
  
  // Graceful degradation
  degradeGracefully: (
    operation: () => Promise<any>,
    fallbackValue: any
  ) => Promise<any>;
}

export class ErrorRecovery implements ErrorRecoveryStrategy {
  async retryWithBackoff(
    operation: () => Promise<any>,
    maxRetries: number = 3,
    initialDelayMs: number = 100
  ): Promise<any> {
    let lastError: Error | null = null;
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        
        if (attempt < maxRetries) {
          const delayMs = initialDelayMs * Math.pow(2, attempt);
          await new Promise(resolve => setTimeout(resolve, delayMs));
        }
      }
    }
    
    throw lastError;
  }
  
  async fallbackToCache(
    cacheKey: string,
    currentOperation: () => Promise<any>
  ): Promise<any> {
    try {
      return await currentOperation();
    } catch (error) {
      const cached = await this.cacheClient.get(cacheKey);
      if (cached) {
        logger.warn(`Falling back to cached data for ${cacheKey}`);
        return JSON.parse(cached);
      }
      throw error;
    }
  }
  
  async degradeGracefully(
    operation: () => Promise<any>,
    fallbackValue: any
  ): Promise<any> {
    try {
      return await operation();
    } catch (error) {
      logger.error(`Operation failed, degrading gracefully`, { error });
      return fallbackValue;
    }
  }
}
```

---

## 13. Security & Privacy Architecture

### 13.1 RBAC (Role-Based Access Control)

```typescript
export const RolePermissions: Record<UserRole, Permission[]> = {
  [UserRole.STUDENT]: [
    'VIEW_OWN_JOBS',
    'VIEW_OWN_MATCHES',
    'UPLOAD_RESUME',
    'CUSTOMIZE_RESUME',
    'TAKE_INTERVIEW',
    'VIEW_INTERVIEW_REPORT',
    'REQUEST_MENTORING'
  ],
  
  [UserRole.TPO]: [
    'CREATE_JOB',
    'MANAGE_LEADS',
    'VIEW_STUDENT_SEGMENT',
    'DRAFT_OUTREACH',
    'APPROVE_OUTREACH',
    'VIEW_AGENT_ACTIVITY',
    'VIEW_CRM_CONTACTS',
    'MANAGE_COMPANY_RELATIONSHIPS'
  ],
  
  [UserRole.HOD]: [
    // Phase 2
    'VIEW_DEPARTMENT_ANALYTICS',
    'VIEW_PLACEMENT_FUNNEL',
    'VIEW_CROSS_DEPT_BENCHMARKS'
  ],
  
  [UserRole.ADMIN]: [
    'MANAGE_USERS',
    'MANAGE_ROLES',
    'VIEW_AUDIT_LOG',
    'CONFIGURE_SCORING_ENGINE'
  ],
  
  [UserRole.ALUMNI]: [
    'VIEW_MENTEE_REQUESTS',
    'ACCEPT_MENTORING',
    'SCHEDULE_CALLS'
  ],
  
  [UserRole.HR]: [
    'VIEW_SHORTLIST',
    'SCHEDULE_INTERVIEWS',
    'SEND_OFFERS'
  ]
};

// Middleware: enforce RBAC at API layer
export const requirePermission = (permission: Permission) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user; // from JWT middleware
    if (!user) return res.status(401).send('Unauthorized');
    
    const userPermissions = RolePermissions[user.role];
    if (!userPermissions.includes(permission)) {
      return res.status(403).send('Forbidden');
    }
    
    next();
  };
};
```

### 13.2 PII Protection

```typescript
export class PIIProtection {
  // Encrypt resume text at rest
  async encryptResumeText(text: string): Promise<string> {
    return crypto.subtle.encrypt('AES-256-GCM', this.encryptionKey, text);
  }
  
  // Mask email in logs
  maskEmail(email: string): string {
    const [local, domain] = email.split('@');
    return `${local.slice(0, 2)}***@${domain}`;
  }
  
  // Scrub sensitive fields before logging
  scrubForAuditLog(data: any): any {
    const scrubbed = JSON.parse(JSON.stringify(data));
    if (scrubbed.password) scrubbed.password = '[REDACTED]';
    if (scrubbed.email) scrubbed.email = this.maskEmail(scrubbed.email);
    if (scrubbed.resume) scrubbed.resume = '[REDACTED]';
    return scrubbed;
  }
}
```

### 13.3 Consent & Data Retention

```typescript
export interface DataConsent {
  userId: UUID;
  
  // Tracking PII across the system
  allowResumeAnalysis: boolean;
  allowMockInterviewTranscript: boolean;
  allowSkillInference: boolean;
  allowAlumniOutreach: boolean;
  
  // Data deletion
  allowAccountDeletion: boolean;
  requestedDeletionAt?: ISO8601DateTime;
  
  consentGivenAt: ISO8601DateTime;
  lastUpdatedAt: ISO8601DateTime;
}

// Hard deletion: 90 days after user account deletion
export const dataDeletionPolicy = {
  resumeText: '90 days after account deletion',
  interviewTranscript: '90 days after account deletion',
  sessionLogs: 'Immediate',
  auditLog: 'Retained indefinitely (for compliance)'
};
```

---

## 14. Dependencies & Third-Party Integrations

### 14.1 Backend Dependencies

```json
{
  "dependencies": {
    "@anthropic-ai/sdk": "^0.24.0",
    "neo4j": "^5.x",
    "pg": "^8.11.3",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.x",
    "dotenv": "^16.x",
    "axios": "^1.6.0",
    "uuid": "^9.x"
  },
  "devDependencies": {
    "@types/express": "^4.x",
    "@types/node": "^20.x",
    "jest": "^29.x",
    "fast-check": "^3.x",
    "ts-jest": "^29.x"
  }
}
```

### 14.2 Frontend Dependencies

```json
{
  "dependencies": {
    "next": "^14.x",
    "react": "^18.x",
    "framer-motion": "^10.x",
    "shadcn/ui": "^0.x",
    "@tanstack/react-query": "^5.x",
    "axios": "^1.6.0"
  },
  "devDependencies": {
    "@types/react": "^18.x",
    "typescript": "^5.x",
    "tailwindcss": "^3.x"
  }
}
```

### 14.3 External Service Integrations

| Service | Purpose | Protocol | Notes |
|---------|---------|----------|-------|
| Anthropic Claude API | LLM orchestration | REST HTTP | Model: claude-3-5-sonnet-20241022 |
| EmailBison | Outbound email & tracking | REST HTTP | Provides delivery/open/click tracking |
| Neo4j GraphRAG | Knowledge graph queries | Bolt protocol | Deployed locally or cloud instance |
| PostgreSQL | Relational storage | TCP | Schema in §8 |
| Zoom API | Interview scheduling | REST HTTP | Returns meeting links |
| Google Calendar API | Calendar integration | REST HTTP | For scheduling blocks |
| LinkedIn (manual export) | Alumni data source | Periodic manual export | ~3,000 records, nightly re-sync |

---

## 15. Phasing & Future Expansion

### Phase 1 (Current Scope)
- ✓ Student Dashboard (job matching, resume customization, mock interviews, alumni connect)
- ✓ TPO Dashboard (CRM, lead generation, approvals, activity center)
- ✓ Deterministic scoring engine
- ✓ Multi-agent orchestration
- ✓ Approval gates for all external actions
- ✓ Audit log & observability

### Phase 2 (HOD Dashboard)
- HOD cross-department analytics
- Placement funnel dashboards
- Cross-department benchmarking
- Hiring trends by role, company, department

### Phase 3+ (Future)
- Multi-college support (per-college data isolation)
- Expanded third-party integrations
- Advanced lead scoring (ML-based)
- Student cohort analysis
- Interview feedback loop (improve question quality)

---

## 16. Open Design Questions to Resolve

1. **LinkedIn data refresh cadence**: How often re-export? Who owns re-consenting alumni? Answer needed before Phase 1 launch.

2. **Interview transcript retention**: Mock interview transcripts contain sensitive skill gap data. Default: private to student. Who can request access? Answer needed before launch.

3. **Approval batch size limits**: At scale, a TPO might have 50+ pending emails. Bulk approve or individual? Consider "trusted template" fast-path (pre-approved templates skip review). Answer needed for TPO UX polish.

4. **Score recompute cadence**: Should scores automatically refresh daily? Weekly? On-demand? If a student adds a skill, should all their cached match scores invalidate? Answer needed for cache strategy.

5. **Cost & latency of two-layer trust model**: Every match costs 1 Neo4j query + 1 Claude call. Verify load testing before full cohort usage. Consider batch pre-computation during off-hours.

6. **HOD audit access**: Can HOD see individual student interview transcripts (with consent)? Can they override TPO approvals? Answer needed for Phase 2 RBAC.

---

## 17. Summary: Key Design Principles

1. **Separate Calculation from Explanation**: Scoring is deterministic (never LLM), explanations are LLM-generated but score-bound.
2. **Explainability by Default**: Every score, every decision shows receipts (components, graph nodes, query trace).
3. **Human-in-the-Loop for External Actions**: No email, no status change, no offer happens without explicit human approval.
4. **Single Audit Trail**: One immutable log powers UI explainability, system observability, and compliance.
5. **Confidence Levels**: Not all scores are equal. Verified skills → HIGH confidence. Unverified claims → LOW confidence. UI shows the distinction.
6. **Graph as Source of Truth**: Neo4j is the single source of truth for relationships. PostgreSQL is for transactional data. Both together enable explainable AI.
7. **Phased Rollout**: Phase 1 is Student + TPO. Phase 2 adds HOD. This allows testing and feedback before multi-college scaling.

