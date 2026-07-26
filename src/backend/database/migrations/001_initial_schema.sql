-- LinkSi Skylynx PostgreSQL Schema
-- Phase 1: User Management, Jobs, Leads, Approvals, Audit Log
-- Version: 1.0

-- ============================================================================
-- ENUMS
-- ============================================================================

CREATE TYPE user_role AS ENUM (
  'STUDENT',
  'TPO',
  'HR',
  'ALUMNI',
  'TRAINER',
  'HOD',
  'ADMIN'
);

CREATE TYPE placement_status AS ENUM (
  'SEEKING',
  'INTERVIEWING',
  'PLACED',
  'OPTED_OUT'
);

CREATE TYPE job_stage AS ENUM (
  'SCREENING',
  'TECHNICAL',
  'HR_ROUND',
  'OFFER'
);

CREATE TYPE lead_status AS ENUM (
  'PROPOSED',
  'CONTACTED',
  'RESPONDING',
  'ACTIVE_PARTNER',
  'DORMANT'
);

CREATE TYPE company_size AS ENUM (
  'SMALL',
  'MEDIUM',
  'LARGE',
  'ENTERPRISE'
);

CREATE TYPE approval_action AS ENUM (
  'SEND_HR_EMAIL',
  'SEND_ALUMNI_EMAIL',
  'BULK_SEND_EMAIL',
  'MOVE_LEAD_TO_CONTACTED',
  'MARK_STUDENT_FOR_COMPANY',
  'STUDENT_EXPORT_CUSTOMIZED_RESUME',
  'STUDENT_SHARE_INTERVIEW_REPORT'
);

CREATE TYPE approval_status AS ENUM (
  'PENDING',
  'APPROVED',
  'REJECTED',
  'EXPIRED'
);

CREATE TYPE audit_event_type AS ENUM (
  'AGENT_INVOKED',
  'AGENT_COMPLETED',
  'AGENT_ERROR',
  'APPROVAL_REQUESTED',
  'APPROVAL_GRANTED',
  'APPROVAL_REJECTED',
  'EMAIL_SENT',
  'EMAIL_DELIVERED',
  'EMAIL_FAILED',
  'EMAIL_OPENED',
  'EMAIL_REPLIED',
  'SCORE_COMPUTED',
  'STUDENT_PROFILE_UPDATED',
  'JOB_POSTED',
  'LEAD_STATUS_CHANGED',
  'USER_LOGIN',
  'USER_LOGOUT',
  'RESUME_UPLOADED'
);

-- ============================================================================
-- USERS & AUTHENTICATION
-- ============================================================================

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role user_role NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(500),
  phone VARCHAR(20),
  is_active BOOLEAN DEFAULT TRUE,
  linkedin_profile_id VARCHAR(255),
  email_verified_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- ============================================================================
-- STUDENT PROFILE
-- ============================================================================

CREATE TABLE student_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  roll_number VARCHAR(50) UNIQUE,
  department VARCHAR(100) NOT NULL,
  graduation_year INT NOT NULL,
  cgpa DECIMAL(3, 2),
  resume_url VARCHAR(500),
  resume_text TEXT,
  resume_embedding BYTEA, -- Vector1536 as bytea for embedding
  placement_status placement_status DEFAULT 'SEEKING',
  verified_skills TEXT[] DEFAULT '{}',
  self_reported_skills TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_student_department ON student_profiles(department);
CREATE INDEX idx_student_graduation_year ON student_profiles(graduation_year);
CREATE INDEX idx_student_cgpa ON student_profiles(cgpa);

-- ============================================================================
-- TPO PROFILE
-- ============================================================================

CREATE TABLE tpo_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  office_location VARCHAR(255),
  departments_managed TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- ALUMNI PROFILE
-- ============================================================================

CREATE TABLE alumni_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  current_company_id VARCHAR(255), -- LinkedIn company ID
  graduation_department VARCHAR(100),
  graduation_year INT,
  is_mentoring BOOLEAN DEFAULT FALSE,
  max_mentees INT DEFAULT 3,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- COMPANIES & HR CONTACTS
-- ============================================================================

CREATE TABLE companies (
  id VARCHAR(255) PRIMARY KEY, -- LinkedIn company ID
  name VARCHAR(255) NOT NULL,
  canonical_name VARCHAR(255),
  industry VARCHAR(100),
  size company_size,
  website VARCHAR(500),
  founded INT,
  alumni_working_count INT DEFAULT 0,
  recent_hires_count INT DEFAULT 0,
  active_job_postings_count INT DEFAULT 0,
  last_interaction_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_companies_name ON companies(name);
CREATE INDEX idx_companies_industry ON companies(industry);

CREATE TABLE hr_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  linkedin_profile_id VARCHAR(255),
  company_id VARCHAR(255) NOT NULL REFERENCES companies(id),
  name VARCHAR(255) NOT NULL,
  title VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(20),
  first_contacted_by UUID REFERENCES users(id),
  first_contact_date TIMESTAMP WITH TIME ZONE,
  discovered_by VARCHAR(50), -- 'ALUMNI_MENTION', 'MANUAL_RESEARCH', 'LINKEDIN_SCRAPE'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_hr_contacts_company ON hr_contacts(company_id);
CREATE INDEX idx_hr_contacts_email ON hr_contacts(email);

-- ============================================================================
-- JOB POSTINGS
-- ============================================================================

CREATE TABLE job_postings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  company_id VARCHAR(255) NOT NULL REFERENCES companies(id),
  posted_by UUID NOT NULL REFERENCES users(id), -- TPO staff member
  required_skills TEXT[] NOT NULL DEFAULT '{}',
  optional_skills TEXT[] DEFAULT '{}',
  cgpa_minimum DECIMAL(3, 2),
  eligible_departments TEXT[] NOT NULL DEFAULT '{}',
  years_of_experience INT,
  job_description TEXT,
  salary_currency VARCHAR(10) DEFAULT 'INR',
  salary_min DECIMAL(10, 2),
  salary_max DECIMAL(10, 2),
  deadline TIMESTAMP WITH TIME ZONE NOT NULL,
  hiring_stages job_stage[] DEFAULT ARRAY['SCREENING', 'TECHNICAL', 'HR_ROUND', 'OFFER'],
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_job_postings_company ON job_postings(company_id);
CREATE INDEX idx_job_postings_posted_by ON job_postings(posted_by);
CREATE INDEX idx_job_postings_deadline ON job_postings(deadline);
CREATE INDEX idx_job_postings_is_active ON job_postings(is_active);

-- ============================================================================
-- MATCH SCORES (Deterministic Scoring Results)
-- ============================================================================

CREATE TABLE match_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_posting_id UUID NOT NULL REFERENCES job_postings(id),
  student_id UUID NOT NULL REFERENCES student_profiles(id),
  score_percentage INT NOT NULL, -- 0-100
  
  -- Component breakdown (JSON for flexibility)
  component_scores JSONB NOT NULL, -- { skillsMatched, cgpaFit, departmentEligibility, projectRelevance }
  
  -- Query provenance
  query_trace_id VARCHAR(50) NOT NULL,
  
  -- Confidence
  confidence_level VARCHAR(20) NOT NULL, -- HIGH, MEDIUM, LOW
  confidence_reason TEXT,
  
  computed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_match_scores_job ON match_scores(job_posting_id);
CREATE INDEX idx_match_scores_student ON match_scores(student_id);
CREATE INDEX idx_match_scores_score ON match_scores(score_percentage DESC);
CREATE INDEX idx_match_scores_trace_id ON match_scores(query_trace_id);

-- ============================================================================
-- RESUMES
-- ============================================================================

CREATE TABLE resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES student_profiles(id),
  raw_text TEXT NOT NULL,
  embedding BYTEA, -- Vector1536
  skill_verification_status JSONB DEFAULT '{}', -- { skillName: 'VERIFIED'|'UNVERIFIED'|'DISPUTED' }
  parsed_data JSONB NOT NULL, -- { education, experience, skills, projects, certifications }
  version INT DEFAULT 1,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_resumes_student ON resumes(student_id);

-- ============================================================================
-- CUSTOMIZED RESUMES
-- ============================================================================

CREATE TABLE customized_resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES student_profiles(id),
  job_posting_id UUID NOT NULL REFERENCES job_postings(id),
  original_resume_id UUID NOT NULL REFERENCES resumes(id),
  
  customization JSONB NOT NULL, -- { recommendedSkillReordering, projectReordering, bulletPointRewrites }
  approval_status VARCHAR(50) DEFAULT 'DRAFT', -- DRAFT, PENDING_STUDENT_REVIEW, APPROVED, EXPORTED
  student_approval_decisions JSONB DEFAULT '[]',
  
  exported_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_customized_resumes_student ON customized_resumes(student_id);
CREATE INDEX idx_customized_resumes_job ON customized_resumes(job_posting_id);

-- ============================================================================
-- MOCK INTERVIEW SESSIONS
-- ============================================================================

CREATE TABLE mock_interview_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES student_profiles(id),
  conducted_by VARCHAR(50) DEFAULT 'INTERVIEW_AGENT',
  
  focus_claims JSONB NOT NULL, -- [{ skillName, depth: SHALLOW|MEDIUM|DEEP }]
  questions_and_answers JSONB NOT NULL, -- Array of Q&A with evaluations
  
  skill_confidence_map JSONB, -- { skillName: { originalConfidence, updatedConfidence } }
  readiness_report JSONB, -- { overallReadiness, strengths, improvements }
  
  visibility VARCHAR(50) DEFAULT 'PRIVATE_TO_STUDENT', -- PRIVATE_TO_STUDENT, SHARED_WITH_TPO, SHARED_WITH_COMPANY
  sharing_approved_by UUID REFERENCES users(id),
  
  conducted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_mock_interviews_student ON mock_interview_sessions(student_id);
CREATE INDEX idx_mock_interviews_conducted_at ON mock_interview_sessions(conducted_at DESC);

-- ============================================================================
-- LEADS & PIPELINE
-- ============================================================================

CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id VARCHAR(255) NOT NULL REFERENCES companies(id),
  
  source_type VARCHAR(50) NOT NULL, -- ALUMNI_DISCOVERY, MANUAL_RESEARCH, INBOUND_APPLICATION
  discovered_by UUID REFERENCES users(id),
  
  status lead_status DEFAULT 'PROPOSED',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_leads_company ON leads(company_id);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_discovered_by ON leads(discovered_by);

CREATE TABLE lead_status_transitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  from_status lead_status,
  to_status lead_status NOT NULL,
  changed_by UUID NOT NULL REFERENCES users(id),
  changed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_lead_transitions_lead ON lead_status_transitions(lead_id);

-- ============================================================================
-- APPLICATIONS & TRACKING
-- ============================================================================

CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES student_profiles(id),
  job_posting_id UUID NOT NULL REFERENCES job_postings(id),
  
  status VARCHAR(50) DEFAULT 'APPLIED', -- APPLIED, SCREENING, TECHNICAL, HR_ROUND, OFFERED, REJECTED, WITHDRAWN
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_applications_student ON applications(student_id);
CREATE INDEX idx_applications_job ON applications(job_posting_id);
CREATE INDEX idx_applications_status ON applications(status);

-- ============================================================================
-- APPROVAL REQUESTS (Human-in-the-Loop)
-- ============================================================================

CREATE TABLE approval_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action approval_action NOT NULL,
  
  -- Who must approve
  approver_role user_role NOT NULL,
  approver_user_id UUID REFERENCES users(id),
  
  -- Context
  draft_content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}', -- jobId, studentId, templateId, recipientEmail, etc.
  
  -- Status & history
  status approval_status DEFAULT 'PENDING',
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_approval_requests_status ON approval_requests(status);
CREATE INDEX idx_approval_requests_approver ON approval_requests(approver_user_id);
CREATE INDEX idx_approval_requests_expires ON approval_requests(expires_at);

CREATE TABLE approval_status_transitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  approval_request_id UUID NOT NULL REFERENCES approval_requests(id) ON DELETE CASCADE,
  from_status approval_status,
  to_status approval_status NOT NULL,
  changed_by UUID REFERENCES users(id),
  reason TEXT,
  changed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_approval_transitions_request ON approval_status_transitions(approval_request_id);

-- ============================================================================
-- EMAIL TRACKING
-- ============================================================================

CREATE TABLE email_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  approval_request_id UUID REFERENCES approval_requests(id),
  
  tracking_id VARCHAR(255) UNIQUE, -- From EmailBison
  recipient_email VARCHAR(255) NOT NULL,
  subject VARCHAR(500),
  status VARCHAR(50), -- QUEUED, SENT, FAILED, BOUNCED, DELIVERED, OPENED, CLICKED, REPLIED
  
  sent_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  opened_at TIMESTAMP WITH TIME ZONE,
  replied_at TIMESTAMP WITH TIME ZONE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_email_tracking_status ON email_tracking(status);
CREATE INDEX idx_email_tracking_approval ON email_tracking(approval_request_id);

-- ============================================================================
-- AUDIT LOG (Immutable Event Record)
-- ============================================================================

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type audit_event_type NOT NULL,
  
  -- Actor
  actor_id UUID NOT NULL REFERENCES users(id),
  actor_role user_role NOT NULL,
  
  -- Resource
  resource_type VARCHAR(50), -- STUDENT, JOB, LEAD, EMAIL, SCORE, APPROVAL
  resource_id UUID,
  
  -- Details
  action_description TEXT,
  input_data JSONB, -- Sanitized
  output_data JSONB,
  
  -- Agent-specific
  agent_name VARCHAR(100),
  agent_request_id UUID,
  
  -- Approval-specific
  approval_request_id UUID REFERENCES approval_requests(id),
  approval_status approval_status,
  approver_comments TEXT,
  
  -- Email-specific
  email_tracking_id VARCHAR(255) REFERENCES email_tracking(tracking_id),
  email_status VARCHAR(50),
  recipient_domain VARCHAR(100), -- Sanitized (no full email)
  
  -- Error handling
  error_code VARCHAR(50),
  error_message TEXT,
  
  -- Session tracking
  session_id UUID,
  
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_actor ON audit_logs(actor_id);
CREATE INDEX idx_audit_logs_event_type ON audit_logs(event_type);
CREATE INDEX idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
CREATE INDEX idx_audit_logs_timestamp ON audit_logs(timestamp DESC);
CREATE INDEX idx_audit_logs_approval ON audit_logs(approval_request_id);

-- ============================================================================
-- EMAIL TEMPLATES
-- ============================================================================

CREATE TABLE email_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  body TEXT NOT NULL,
  context_description TEXT, -- When to use this template
  created_by UUID NOT NULL REFERENCES users(id),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- MENTORING REQUESTS
-- ============================================================================

CREATE TABLE mentoring_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES student_profiles(id),
  alumni_id UUID NOT NULL REFERENCES users(id),
  
  status VARCHAR(50) DEFAULT 'PENDING', -- PENDING, ACCEPTED, REJECTED, COMPLETED
  template_used_id UUID REFERENCES email_templates(id),
  personal_message TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_mentoring_requests_alumni ON mentoring_requests(alumni_id);
CREATE INDEX idx_mentoring_requests_student ON mentoring_requests(student_id);
CREATE INDEX idx_mentoring_requests_status ON mentoring_requests(status);

-- ============================================================================
-- SESSIONS (Authentication)
-- ============================================================================

CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token VARCHAR(500) NOT NULL UNIQUE,
  ip_address INET,
  user_agent TEXT,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_sessions_user ON sessions(user_id);
CREATE INDEX idx_sessions_token ON sessions(token);
CREATE INDEX idx_sessions_expires ON sessions(expires_at);

-- ============================================================================
-- DATA CONSENT (GDPR/Privacy)
-- ============================================================================

CREATE TABLE data_consent (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  
  allow_resume_analysis BOOLEAN DEFAULT TRUE,
  allow_mock_interview_transcript BOOLEAN DEFAULT TRUE,
  allow_skill_inference BOOLEAN DEFAULT TRUE,
  allow_alumni_outreach BOOLEAN DEFAULT TRUE,
  allow_account_deletion BOOLEAN DEFAULT FALSE,
  
  requested_deletion_at TIMESTAMP WITH TIME ZONE,
  
  consent_given_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- CONFIGURATION (Externalized Settings)
-- ============================================================================

CREATE TABLE configuration (
  key VARCHAR(255) PRIMARY KEY,
  value JSONB NOT NULL,
  description TEXT,
  updated_by UUID REFERENCES users(id),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default scoring engine configuration
INSERT INTO configuration (key, value, description) VALUES
  ('scoring_weights', 
   '{"skills": 0.4, "cgpa": 0.25, "departmentEligibility": 0.15, "projectRelevance": 0.2}'::jsonb,
   'Weights for deterministic scoring engine'),
  ('scoring_thresholds',
   '{"skillMatchingStrategy": "FUZZY_WITH_DISTANCE", "fuzzyMatchingThreshold": 0.85}'::jsonb,
   'Thresholds for skill matching algorithm'),
  ('approval_expiration_days',
   '7'::jsonb,
   'Days before approval requests expire'),
  ('email_notification_method',
   '"BOTH"'::jsonb,
   'Email or in-app notifications for approvals'),
  ('audit_retention_days',
   '365'::jsonb,
   'Days to retain audit logs');

-- ============================================================================
-- CONSTRAINTS & VALIDATIONS
-- ============================================================================

-- Ensure CGPA is valid (0-10 scale)
ALTER TABLE student_profiles ADD CONSTRAINT cgpa_valid CHECK (cgpa IS NULL OR (cgpa >= 0 AND cgpa <= 10));
ALTER TABLE job_postings ADD CONSTRAINT cgpa_min_valid CHECK (cgpa_minimum IS NULL OR (cgpa_minimum >= 0 AND cgpa_minimum <= 10));

-- Ensure salary ranges are valid
ALTER TABLE job_postings ADD CONSTRAINT salary_range_valid CHECK (salary_max IS NULL OR salary_min IS NULL OR salary_max >= salary_min);

-- Ensure scores are valid
ALTER TABLE match_scores ADD CONSTRAINT score_valid CHECK (score_percentage >= 0 AND score_percentage <= 100);

-- ============================================================================
-- TRIGGERS (Audit log for critical updates)
-- ============================================================================

-- Trigger to log student profile updates
CREATE OR REPLACE FUNCTION audit_student_profile_update()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO audit_logs (
    event_type, actor_id, actor_role, resource_type, resource_id,
    action_description, input_data, output_data
  ) VALUES (
    'STUDENT_PROFILE_UPDATED',
    COALESCE(NEW.user_id, OLD.user_id),
    'STUDENT',
    'STUDENT',
    COALESCE(NEW.id, OLD.id),
    'Student profile updated',
    to_jsonb(OLD),
    to_jsonb(NEW)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_audit_student_profile
AFTER UPDATE ON student_profiles
FOR EACH ROW
WHEN (OLD IS DISTINCT FROM NEW)
EXECUTE FUNCTION audit_student_profile_update();

-- Trigger to log job postings
CREATE OR REPLACE FUNCTION audit_job_posted()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO audit_logs (
      event_type, actor_id, actor_role, resource_type, resource_id,
      action_description, output_data
    ) VALUES (
      'JOB_POSTED',
      NEW.posted_by,
      'TPO',
      'JOB',
      NEW.id,
      'New job posting created',
      to_jsonb(NEW)
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_audit_job_posted
AFTER INSERT ON job_postings
FOR EACH ROW
EXECUTE FUNCTION audit_job_posted();

-- Trigger to log lead status changes
CREATE OR REPLACE FUNCTION audit_lead_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO audit_logs (
      event_type, actor_id, actor_role, resource_type, resource_id,
      action_description
    ) VALUES (
      'LEAD_STATUS_CHANGED',
      NEW.changed_by,
      'TPO',
      'LEAD',
      NEW.lead_id,
      'Lead status changed from ' || NEW.from_status || ' to ' || NEW.to_status
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_audit_lead_status
AFTER INSERT ON lead_status_transitions
FOR EACH ROW
EXECUTE FUNCTION audit_lead_status_change();

-- ============================================================================
-- FINAL NOTES
-- ============================================================================
-- 1. All timestamps use TIMESTAMP WITH TIME ZONE for UTC consistency
-- 2. UUIDs used for primary keys for distributed system compatibility
-- 3. JSONB used for flexible nested structures (component scores, customizations)
-- 4. Indexes created on frequently queried columns for performance
-- 5. Triggers maintain audit trail for critical operations
-- 6. Foreign keys ensure referential integrity
-- 7. Enums provide type safety and prevent invalid values
-- 8. Configuration table allows runtime tuning without code changes
