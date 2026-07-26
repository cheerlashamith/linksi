export type UserRole = 'student' | 'company' | 'tpo' | 'admin' | 'executive';
export type VerificationState = 'verified' | 'pending' | 'disputed' | 'rejected' | 'self-reported';

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// CORE ENTITIES
// ============================================================

export interface Department extends BaseEntity {
  name: string;
  code: string; // e.g., CSE, ECE
}

export interface Student extends BaseEntity {
  userId: string;
  name: string;
  rollNumber: string;
  departmentId: string;
  graduationYear: number;
  cgpa: number;
  email: string;
  phone?: string;
  skills: SkillEvidence[];
  projects: ProjectEvidence[];
  certifications: CertificationEvidence[];
  verificationStatus: VerificationState;
  activePlacementStatus: boolean;
  consentState: ConsentState;
}

export interface Company extends BaseEntity {
  legalName: string;
  displayName: string;
  industry: string;
  companySizeBand: string;
  locations: string[];
  website?: string;
  relationshipOwnerId?: string;
  relationshipScore: number; // Operational health score
  status: 'active' | 'dormant' | 'lead' | 'disqualified';
}

export interface HRContact extends BaseEntity {
  companyId: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
  linkedinUrl?: string;
  doNotContact: boolean;
}

export interface AlumniRelationship extends BaseEntity {
  studentId: string; // The original student record
  companyId: string;
  roleTitle: string;
  mentorshipOptIn: boolean;
  referralOptIn: boolean;
  consentExpiry?: string;
}

// ============================================================
// PIPELINE & OPPORTUNITIES
// ============================================================

export type LeadStage = 'Proposed' | 'Researching' | 'Ready for review' | 'Approved to contact' | 'Contacted' | 'Responding' | 'Meeting scheduled' | 'Opportunity identified' | 'Active partner' | 'Dormant' | 'Disqualified' | 'Converted to posting';

export interface Lead extends BaseEntity {
  targetCompanyId?: string;
  targetCompanyName: string;
  source: 'alumni' | 'public_signal' | 'faculty' | 'inbound' | 'tpo_research';
  evidenceLinks: string[];
  rationale: string;
  ownerId?: string;
  stage: LeadStage;
  approvalState: 'pending' | 'approved' | 'rejected';
}

export type JobStatus = 'Draft' | 'Needs review' | 'Approved' | 'Active' | 'Closing soon' | 'Closed' | 'Filled' | 'Cancelled' | 'Archived';

export interface JobRequirement {
  id: string;
  type: 'skill' | 'degree' | 'cgpa' | 'year' | 'branch' | 'other';
  value: string;
  isMandatory: boolean;
  sourceSentence?: string; // For tracing back to JD
}

export interface JobPosting extends BaseEntity {
  companyId: string;
  title: string;
  roleFamily: string;
  employmentType: 'full-time' | 'internship' | 'contract';
  workMode: 'onsite' | 'remote' | 'hybrid';
  locations: string[];
  packageFloor?: number;
  packageCeiling?: number;
  requirements: JobRequirement[];
  deadline: string;
  status: JobStatus;
  sourceId?: string;
}

// ============================================================
// EVIDENCE & SKILLS
// ============================================================

export interface EvidenceBase {
  id: string;
  source: 'institution' | 'provider' | 'student' | 'system';
  freshnessDate: string;
  verificationState: VerificationState;
  proofUrls?: string[]; // Links to verifiable credentials or original sources
}

export interface SkillEvidence extends EvidenceBase {
  skillName: string;
  proficiencyLevel?: string;
  providerData?: any; // e.g., GitHub, LeetCode data
}

export interface ProjectEvidence extends EvidenceBase {
  title: string;
  description: string;
  url?: string;
  technologies: string[];
}

export interface CertificationEvidence extends EvidenceBase {
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
}

export interface ResumeVersion extends BaseEntity {
  studentId: string;
  versionName: string;
  targetJobId?: string;
  content: string; // Markdown or structured JSON
  isSubmitted: boolean;
  atsScore?: number;
}

// ============================================================
// MATCHING & SCORE
// ============================================================

export interface ScoreFactor {
  name: string;
  weight: number;
  contribution: number;
  evidenceId?: string; // Links to EvidenceBase
}

export interface ScoreExplanation {
  queryId: string;
  calculationVersion: string;
  calculatedAt: string;
  overallScore: number;
  isEligible: boolean;
  factors: ScoreFactor[];
  missingEvidence: string[];
}

export interface MatchRun extends BaseEntity {
  jobId: string;
  segmentId?: string;
  calculationVersion: string;
  results: {
    studentId: string;
    scoreExplanation: ScoreExplanation;
  }[];
  isApproved: boolean; // TPO approval for shortlist
}

export interface Segment extends BaseEntity {
  name: string;
  filters: any; // AST for boolean filters
  memberCount: number;
  lastCalculatedAt: string;
}

// ============================================================
// OPERATIONS & WORKFLOW
// ============================================================

export type ApplicationStage = 'Saved' | 'Eligibility checked' | 'Preparing' | 'Ready for review' | 'Submitted' | 'Under review' | 'Shortlisted' | 'Interview' | 'Offer' | 'Accepted' | 'Declined' | 'Rejected' | 'Withdrawn' | 'Closed';

export interface Application extends BaseEntity {
  studentId: string;
  jobId: string;
  resumeId: string;
  stage: ApplicationStage;
  consentEventId: string; // Links to Audit
}

export interface InterviewEvent extends BaseEntity {
  jobId: string;
  companyId: string;
  roundName: string;
  startTime: string;
  endTime: string;
  studentIds: string[];
  panelMembers: string[];
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
}

export interface Offer extends BaseEntity {
  applicationId: string;
  studentId: string;
  jobId: string;
  packageOffered: number;
  deadline: string;
  status: 'issued' | 'accepted' | 'declined' | 'expired' | 'joined' | 'deferred';
}

// ============================================================
// AGENTS & AUDIT
// ============================================================

export interface AgentRun extends BaseEntity {
  agentType: string;
  trigger: string;
  objective: string;
  status: 'Requested' | 'Preparing proposal' | 'Needs human review' | 'Approved' | 'Completed' | 'Failed';
  toolsInvoked: string[];
  recordsRead: string[];
  proposedChanges: any;
  approvalId?: string; // Link to human approval
}

export interface AuditEvent extends BaseEntity {
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  changes: any;
  ipAddress?: string;
}

export interface ConsentState {
  version: string;
  agreedAt: string;
  scopes: string[]; // e.g., 'share_profile_tpo', 'share_profile_companies'
}

export interface InboxMessage extends BaseEntity {
  recipientId: string;
  senderName: string;
  subject: string;
  body: string; // Markdown or plain text
  priority: 'low' | 'normal' | 'high' | 'urgent';
  actionUrl?: string;
  isRead: boolean;
  readAt?: string;
}

export interface OutreachCampaign extends BaseEntity {
  name: string;
  targetCompanyId?: string;
  hrContactIds: string[];
  aiDraftedSubject: string;
  aiDraftedBody: string;
  status: 'draft' | 'tpo_approved' | 'sent';
  sentAt?: string;
  approvedBy?: string;
}

export interface PlacementEvent extends BaseEntity {
  title: string;
  eventType: 'campus_drive' | 'tech_talk' | 'interview_slot' | 'assessment';
  companyId?: string;
  startTime: string;
  endTime: string;
  location: string;
  capacity?: number;
  rsvps: string[]; // array of studentIds
  status: 'scheduled' | 'cancelled' | 'completed';
}

export interface AgentStep {
  id: string;
  timestamp: string;
  actionType: 'think' | 'tool_call' | 'api_request' | 'extract' | 'verify';
  description: string;
  details?: string;
  status: 'success' | 'error' | 'pending';
}

export interface AgentRun extends BaseEntity {
  agentType: 'match_agent' | 'resume_parser' | 'outreach_drafter' | 'verification_bot';
  targetId: string; // e.g. applicationId, studentId
  status: 'running' | 'paused' | 'completed' | 'failed';
  steps: AgentStep[];
}

export interface JobOffer extends BaseEntity {
  studentId: string;
  companyId: string;
  jobId: string;
  salaryDetails: string;
  location: string;
  deadline: string;
  status: 'pending' | 'accepted' | 'declined' | 'expired';
}

export interface DepartmentStats {
  departmentId: string;
  name: string;
  activeStudents: number;
  placementRate: number; // percentage 0-100
  averageSalary: string;
  topSkills: { name: string; demandTrend: 'up' | 'down' | 'flat' }[];
  lastUpdated: string;
}
