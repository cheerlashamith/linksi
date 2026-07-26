-- ==============================================================================
-- LINKSI (SKYLYNX) — FULL PRODUCTION SCHEMA
-- AI-Agentic Campus Placement & Alumni Networking Platform
-- PostgreSQL 15+ | pgvector | Apache AGE
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";
CREATE EXTENSION IF NOT EXISTS "age";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- SECTION 1 — SHARED UTILITY: updated_at trigger
-- ==============================================================================

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ==============================================================================
-- SECTION 2 — LINKEDIN MIRROR SCHEMA (external data source, synced nightly)
-- ==============================================================================

CREATE SCHEMA IF NOT EXISTS linkedin;

CREATE TABLE linkedin.companies (
    id                  VARCHAR(255) PRIMARY KEY,
    name                VARCHAR(255) NOT NULL,
    canonical_name      VARCHAR(255),
    industry            VARCHAR(150),
    size                VARCHAR(50),
    website             VARCHAR(500),
    founded             VARCHAR(4),
    created_at          TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE linkedin.schools (
    linkedin_id         VARCHAR(255) PRIMARY KEY,
    name                VARCHAR(255) NOT NULL,
    website             VARCHAR(500),
    linkedin_url        VARCHAR(500),
    location_city       VARCHAR(100),
    location_state      VARCHAR(100),
    location_country    VARCHAR(100)
);

CREATE TABLE linkedin.profiles (
    id                  VARCHAR(255) PRIMARY KEY,
    first_name          VARCHAR(100),
    last_name           VARCHAR(100),
    full_name           VARCHAR(200),
    work_email          VARCHAR(255),
    about               TEXT,
    headline            VARCHAR(255),
    linkedin_url        VARCHAR(500),
    image_url           VARCHAR(500),
    current_title       VARCHAR(255),
    current_location    VARCHAR(255),
    current_company_id  VARCHAR(255) REFERENCES linkedin.companies(id) ON DELETE SET NULL,
    embedding           vector(1536),          -- semantic embedding of about+headline
    created_at          TIMESTAMPTZ DEFAULT now(),
    updated_at          TIMESTAMPTZ DEFAULT now()
);
CREATE TRIGGER trg_linkedin_profiles_updated BEFORE UPDATE ON linkedin.profiles
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE linkedin.personal_emails (
    profile_id  VARCHAR(255) REFERENCES linkedin.profiles(id) ON DELETE CASCADE,
    email       VARCHAR(255) NOT NULL,
    PRIMARY KEY (profile_id, email)
);

CREATE TABLE linkedin.skills (
    profile_id  VARCHAR(255) REFERENCES linkedin.profiles(id) ON DELETE CASCADE,
    skill       VARCHAR(100) NOT NULL,
    PRIMARY KEY (profile_id, skill)
);

CREATE TABLE linkedin.smart_tags (
    profile_id  VARCHAR(255) REFERENCES linkedin.profiles(id) ON DELETE CASCADE,
    tag         VARCHAR(100) NOT NULL,
    PRIMARY KEY (profile_id, tag)
);

CREATE TABLE linkedin.experience (
    id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    profile_id   VARCHAR(255) REFERENCES linkedin.profiles(id) ON DELETE CASCADE,
    company_id   VARCHAR(255) REFERENCES linkedin.companies(id) ON DELETE SET NULL,
    title        VARCHAR(255),
    description  TEXT,
    start_date   DATE,
    end_date     DATE,
    is_current   BOOLEAN DEFAULT false,
    location     VARCHAR(255)
);

CREATE TABLE linkedin.education (
    id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    profile_id   VARCHAR(255) REFERENCES linkedin.profiles(id) ON DELETE CASCADE,
    school_id    VARCHAR(255) REFERENCES linkedin.schools(linkedin_id) ON DELETE SET NULL,
    start_date   DATE,
    end_date     DATE,
    grade        VARCHAR(50),
    degrees      VARCHAR(255)[],
    majors       VARCHAR(255)[],
    minors       VARCHAR(255)[]
);

CREATE TABLE linkedin.social_media (
    id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    profile_id   VARCHAR(255) REFERENCES linkedin.profiles(id) ON DELETE CASCADE,
    network      VARCHAR(50),
    url          VARCHAR(500),
    followers    INTEGER,
    connections  INTEGER
);

-- ==============================================================================
-- SECTION 3 — LINKSI CORE (identity, roles)
-- ==============================================================================

CREATE SCHEMA IF NOT EXISTS linksi;

CREATE TYPE linksi.user_role AS ENUM
  ('STUDENT', 'TPO', 'HR', 'ALUMNI', 'TRAINER', 'HOD', 'ADMIN');

CREATE TABLE linksi.users (
    id                    UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    linkedin_profile_id   VARCHAR(255) UNIQUE REFERENCES linkedin.profiles(id) ON DELETE SET NULL,
    email                 VARCHAR(255) UNIQUE NOT NULL,
    password_hash         VARCHAR(255) NOT NULL,
    full_name             VARCHAR(200) NOT NULL,
    role                  linksi.user_role NOT NULL,
    phone                 VARCHAR(20),
    avatar_url            VARCHAR(500),
    is_active             BOOLEAN DEFAULT true,
    email_verified_at     TIMESTAMPTZ,
    created_at            TIMESTAMPTZ DEFAULT now(),
    updated_at            TIMESTAMPTZ DEFAULT now()
);
CREATE TRIGGER trg_users_updated BEFORE UPDATE ON linksi.users
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Auth sessions / refresh tokens (needed for any real login flow)
CREATE TABLE linksi.auth_sessions (
    id               UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id          UUID NOT NULL REFERENCES linksi.users(id) ON DELETE CASCADE,
    refresh_token_hash VARCHAR(255) NOT NULL,
    user_agent       VARCHAR(300),
    ip_address       INET,
    expires_at       TIMESTAMPTZ NOT NULL,
    revoked_at       TIMESTAMPTZ,
    created_at       TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_auth_sessions_user ON linksi.auth_sessions(user_id);

-- ------------------------------------------------------------------------------
-- Role profiles
-- ------------------------------------------------------------------------------

CREATE TABLE linksi.students (
    user_id           UUID PRIMARY KEY REFERENCES linksi.users(id) ON DELETE CASCADE,
    roll_number       VARCHAR(50) UNIQUE NOT NULL,
    department        VARCHAR(100) NOT NULL,
    graduation_year   INTEGER NOT NULL,
    cgpa              DECIMAL(4,2) CHECK (cgpa BETWEEN 0 AND 10.0),
    resume_url        VARCHAR(500),
    resume_text       TEXT,
    resume_embedding  vector(1536),
    match_score_base  DECIMAL(5,2) DEFAULT 0.00,
    placement_status  VARCHAR(30) DEFAULT 'SEEKING'   -- SEEKING, INTERVIEWING, PLACED, OPTED_OUT
);
CREATE INDEX idx_students_dept_year ON linksi.students(department, graduation_year);

CREATE TABLE linksi.hrs (
    user_id       UUID PRIMARY KEY REFERENCES linksi.users(id) ON DELETE CASCADE,
    company_id    VARCHAR(255) REFERENCES linkedin.companies(id),
    designation   VARCHAR(150),
    is_verified   BOOLEAN DEFAULT false
);

CREATE TABLE linksi.tpos (
    user_id             UUID PRIMARY KEY REFERENCES linksi.users(id) ON DELETE CASCADE,
    office_location     VARCHAR(255),
    departments_managed VARCHAR(100)[]
);

CREATE TABLE linksi.alumni (
    user_id             UUID PRIMARY KEY REFERENCES linksi.users(id) ON DELETE CASCADE,
    current_company_id  VARCHAR(255) REFERENCES linkedin.companies(id),
    graduation_department VARCHAR(100),
    graduation_year     INTEGER NOT NULL,
    is_mentoring        BOOLEAN DEFAULT false,
    max_mentees         INTEGER DEFAULT 3
);

CREATE TABLE linksi.trainers (
    user_id                  UUID PRIMARY KEY REFERENCES linksi.users(id) ON DELETE CASCADE,
    specialization           VARCHAR(255),
    rating                   DECIMAL(3,2) DEFAULT 0.00,
    total_sessions           INTEGER DEFAULT 0,
    total_students_trained   INTEGER DEFAULT 0,
    is_available             BOOLEAN DEFAULT true
);

CREATE TABLE linksi.hods (
    user_id      UUID PRIMARY KEY REFERENCES linksi.users(id) ON DELETE CASCADE,
    department   VARCHAR(100) UNIQUE NOT NULL,
    designation  VARCHAR(150)
);

-- ==============================================================================
-- SECTION 4 — SKILLS (normalized, shared by students, jobs, training modules)
-- ==============================================================================

CREATE TABLE linksi.skills (
    id         UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name       VARCHAR(100) UNIQUE NOT NULL,
    category   VARCHAR(30) NOT NULL   -- TECH, SOFT, TOOL, DOMAIN
);

CREATE TABLE linksi.student_skills (
    student_id       UUID REFERENCES linksi.students(user_id) ON DELETE CASCADE,
    skill_id         UUID REFERENCES linksi.skills(id) ON DELETE CASCADE,
    proficiency      VARCHAR(20) DEFAULT 'INTERMEDIATE', -- BEGINNER, INTERMEDIATE, ADVANCED
    verified_by_ai   BOOLEAN DEFAULT false,
    PRIMARY KEY (student_id, skill_id)
);

-- ==============================================================================
-- SECTION 5 — JOBS, MATCHING, APPLICATIONS (the state machine)
-- ==============================================================================

CREATE TYPE linksi.job_status AS ENUM ('DRAFT', 'OPEN', 'REVIEW', 'CLOSED');

CREATE TABLE linksi.jobs (
    id                    UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    hr_user_id            UUID NOT NULL REFERENCES linksi.users(id) ON DELETE CASCADE,
    company_id            VARCHAR(255) REFERENCES linkedin.companies(id),
    title                 VARCHAR(255) NOT NULL,
    description           TEXT NOT NULL,
    min_cgpa              DECIMAL(4,2),
    eligible_departments  VARCHAR(100)[],
    experience_level      VARCHAR(50),
    package_details       VARCHAR(255),
    status                linksi.job_status DEFAULT 'DRAFT',
    job_embedding         vector(1536),
    posted_at             TIMESTAMPTZ,
    deadline              TIMESTAMPTZ,
    created_at            TIMESTAMPTZ DEFAULT now(),
    updated_at            TIMESTAMPTZ DEFAULT now()
);
CREATE TRIGGER trg_jobs_updated BEFORE UPDATE ON linksi.jobs
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_jobs_status ON linksi.jobs(status);
CREATE INDEX idx_jobs_embedding ON linksi.jobs USING hnsw (job_embedding vector_cosine_ops);

CREATE TABLE linksi.job_skills (
    job_id         UUID REFERENCES linksi.jobs(id) ON DELETE CASCADE,
    skill_id       UUID REFERENCES linksi.skills(id) ON DELETE CASCADE,
    is_mandatory   BOOLEAN DEFAULT true,
    PRIMARY KEY (job_id, skill_id)
);

CREATE TYPE linksi.application_status AS ENUM
  ('AI_MATCHED', 'TPO_APPROVED', 'HR_SHORTLISTED', 'INTERVIEW', 'OFFER', 'HIRED', 'REJECTED', 'WITHDRAWN');

CREATE TABLE linksi.applications (
    id                UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    job_id            UUID NOT NULL REFERENCES linksi.jobs(id) ON DELETE CASCADE,
    student_id        UUID NOT NULL REFERENCES linksi.students(user_id) ON DELETE CASCADE,
    status            linksi.application_status DEFAULT 'AI_MATCHED',
    ai_match_score    DECIMAL(5,2),
    ai_feedback_json  JSONB,          -- e.g. {"matched":["python","aws"],"missing":["docker"]}
    applied_at        TIMESTAMPTZ DEFAULT now(),
    updated_at        TIMESTAMPTZ DEFAULT now(),
    UNIQUE (job_id, student_id)
);
CREATE TRIGGER trg_applications_updated BEFORE UPDATE ON linksi.applications
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE INDEX idx_applications_student ON linksi.applications(student_id);
CREATE INDEX idx_applications_job ON linksi.applications(job_id);
CREATE INDEX idx_applications_status ON linksi.applications(status);

-- Append-only history of every status transition (who/what moved it, agent or human)
CREATE TABLE linksi.application_events (
    id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    application_id  UUID NOT NULL REFERENCES linksi.applications(id) ON DELETE CASCADE,
    from_status     linksi.application_status,
    to_status       linksi.application_status NOT NULL,
    actor_type      VARCHAR(20) NOT NULL,   -- AGENT, USER, SYSTEM
    actor_id        UUID,                   -- linksi.users.id or linksi.agents.id depending on actor_type
    note            TEXT,
    created_at      TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_app_events_application ON linksi.application_events(application_id);

CREATE TABLE linksi.interviews (
    id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    application_id  UUID NOT NULL REFERENCES linksi.applications(id) ON DELETE CASCADE,
    round_number    INTEGER NOT NULL DEFAULT 1,
    scheduled_at    TIMESTAMPTZ,
    mode            VARCHAR(20),            -- ONLINE, ON_CAMPUS
    interviewer     VARCHAR(255),
    outcome         VARCHAR(20),            -- PASS, FAIL, PENDING
    feedback        TEXT,
    created_at      TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE linksi.offers (
    id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    application_id  UUID NOT NULL UNIQUE REFERENCES linksi.applications(id) ON DELETE CASCADE,
    package_lpa     DECIMAL(8,2),
    offer_letter_url VARCHAR(500),
    status          VARCHAR(20) DEFAULT 'PENDING',  -- PENDING, ACCEPTED, DECLINED
    issued_at       TIMESTAMPTZ DEFAULT now(),
    responded_at    TIMESTAMPTZ
);

-- Alumni-sourced referrals feeding the referral agent
CREATE TABLE linksi.referrals (
    id            UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    alumni_id     UUID NOT NULL REFERENCES linksi.alumni(user_id) ON DELETE CASCADE,
    student_id    UUID NOT NULL REFERENCES linksi.students(user_id) ON DELETE CASCADE,
    job_id        UUID REFERENCES linksi.jobs(id) ON DELETE SET NULL,
    status        VARCHAR(20) DEFAULT 'REQUESTED', -- REQUESTED, ACCEPTED, DECLINED, SUBMITTED
    message       TEXT,
    created_at    TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- SECTION 6 — TRAINING & UPSKILLING
-- ==============================================================================

CREATE TABLE linksi.training_modules (
    id            UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    trainer_id    UUID REFERENCES linksi.trainers(user_id) ON DELETE SET NULL,
    title         VARCHAR(255) NOT NULL,
    description   TEXT,
    status        VARCHAR(20) DEFAULT 'PROPOSED', -- PROPOSED, HOD_APPROVED, ACTIVE, COMPLETED
    proposed_at   TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE linksi.training_module_skills (
    module_id   UUID REFERENCES linksi.training_modules(id) ON DELETE CASCADE,
    skill_id    UUID REFERENCES linksi.skills(id) ON DELETE CASCADE,
    PRIMARY KEY (module_id, skill_id)
);

CREATE TABLE linksi.student_training_enrollments (
    student_id  UUID REFERENCES linksi.students(user_id) ON DELETE CASCADE,
    module_id   UUID REFERENCES linksi.training_modules(id) ON DELETE CASCADE,
    status      VARCHAR(20) DEFAULT 'ENROLLED', -- ENROLLED, COMPLETED, DROPPED
    enrolled_at TIMESTAMPTZ DEFAULT now(),
    PRIMARY KEY (student_id, module_id)
);

-- ==============================================================================
-- SECTION 7 — AGENTIC LAYER
-- This is the piece the original draft lacked entirely: a registry of agents,
-- a task queue the orchestrator writes to, and a run log every worker appends
-- to. This is what lets you answer "why did the matching agent score this
-- student 72%" after the fact.
-- ==============================================================================

CREATE TABLE linksi.agents (
    id            UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name          VARCHAR(100) UNIQUE NOT NULL,   -- e.g. 'matching_agent'
    kind          VARCHAR(30) NOT NULL,           -- MATCHING, APPROVAL, TRAINING, REFERRAL, ORCHESTRATOR
    model         VARCHAR(100),                   -- model string used, e.g. claude-sonnet-4-6
    system_prompt_version VARCHAR(30),
    is_enabled    BOOLEAN DEFAULT true,
    created_at    TIMESTAMPTZ DEFAULT now()
);

CREATE TYPE linksi.task_status AS ENUM ('QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED');

-- Orchestrator writes here; each agent worker polls its own kind and claims rows.
CREATE TABLE linksi.agent_tasks (
    id             UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    agent_id       UUID NOT NULL REFERENCES linksi.agents(id),
    task_type      VARCHAR(50) NOT NULL,     -- SCORE_APPLICATION, PROPOSE_TRAINING, FIND_REFERRAL, ...
    payload_json   JSONB NOT NULL,           -- input context (application_id, student_id, etc.)
    status         linksi.task_status DEFAULT 'QUEUED',
    priority       SMALLINT DEFAULT 5,
    attempts       SMALLINT DEFAULT 0,
    max_attempts   SMALLINT DEFAULT 3,
    scheduled_for  TIMESTAMPTZ DEFAULT now(),
    claimed_at     TIMESTAMPTZ,
    completed_at   TIMESTAMPTZ,
    created_at     TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_agent_tasks_pending ON linksi.agent_tasks(status, scheduled_for)
  WHERE status = 'QUEUED';

-- Full run log — one row per agent invocation, tool calls included, for audit/debug.
CREATE TABLE linksi.agent_execution_logs (
    id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    task_id         UUID NOT NULL REFERENCES linksi.agent_tasks(id) ON DELETE CASCADE,
    agent_id        UUID NOT NULL REFERENCES linksi.agents(id),
    input_json      JSONB,
    output_json     JSONB,
    tool_calls_json JSONB,          -- array of {tool, args, result}
    reasoning_summary TEXT,
    tokens_used     INTEGER,
    latency_ms      INTEGER,
    error_message   TEXT,
    created_at      TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_agent_logs_task ON linksi.agent_execution_logs(task_id);

-- ==============================================================================
-- SECTION 8 — NOTIFICATIONS & AUDIT
-- ==============================================================================

CREATE TABLE linksi.notifications (
    id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id      UUID NOT NULL REFERENCES linksi.users(id) ON DELETE CASCADE,
    title        VARCHAR(200) NOT NULL,
    body         TEXT,
    category     VARCHAR(30),          -- APPLICATION, INTERVIEW, OFFER, TRAINING, SYSTEM
    is_read      BOOLEAN DEFAULT false,
    related_id   UUID,                 -- polymorphic pointer (application_id, offer_id, ...)
    created_at   TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_notifications_user_unread ON linksi.notifications(user_id) WHERE is_read = false;

CREATE TABLE linksi.audit_log (
    id           UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    actor_id     UUID REFERENCES linksi.users(id) ON DELETE SET NULL,
    action       VARCHAR(50) NOT NULL,   -- CREATE, UPDATE, DELETE, LOGIN, STATUS_CHANGE
    table_name   VARCHAR(100) NOT NULL,
    record_id    UUID,
    diff_json    JSONB,
    ip_address   INET,
    created_at   TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX idx_audit_log_table_record ON linksi.audit_log(table_name, record_id);

CREATE TABLE linksi.feedback (
    id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id     UUID REFERENCES linksi.users(id) ON DELETE SET NULL,
    context     VARCHAR(50),   -- e.g. 'application_match', 'training_module'
    rating      SMALLINT CHECK (rating BETWEEN 1 AND 5),
    comment     TEXT,
    created_at  TIMESTAMPTZ DEFAULT now()
);

-- ==============================================================================
-- SECTION 9 — AUTOMATION: notify + log on application status change
-- ==============================================================================

CREATE OR REPLACE FUNCTION linksi.fn_on_application_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    INSERT INTO linksi.application_events (application_id, from_status, to_status, actor_type, note)
    VALUES (NEW.id, OLD.status, NEW.status, 'SYSTEM', 'Auto-logged on status change');

    INSERT INTO linksi.notifications (user_id, title, body, category, related_id)
    SELECT u.id,
           'Application update',
           'Your application status changed to ' || NEW.status,
           'APPLICATION',
           NEW.id
    FROM linksi.students s
    JOIN linksi.users u ON u.id = s.user_id
    WHERE s.user_id = NEW.student_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_application_status_change
  AFTER UPDATE ON linksi.applications
  FOR EACH ROW EXECUTE FUNCTION linksi.fn_on_application_status_change();

-- ==============================================================================
-- SECTION 10 — MATCH SCORING HELPER (skill-overlap baseline; agent refines it)
-- ==============================================================================

CREATE OR REPLACE FUNCTION linksi.fn_baseline_match_score(p_student_id UUID, p_job_id UUID)
RETURNS DECIMAL(5,2) AS $$
DECLARE
  v_total_required INTEGER;
  v_matched        INTEGER;
BEGIN
  SELECT count(*) INTO v_total_required
  FROM linksi.job_skills WHERE job_id = p_job_id AND is_mandatory = true;

  IF v_total_required = 0 THEN
    RETURN 50.00; -- no mandatory skills listed, neutral baseline
  END IF;

  SELECT count(*) INTO v_matched
  FROM linksi.job_skills js
  JOIN linksi.student_skills ss
    ON ss.skill_id = js.skill_id AND ss.student_id = p_student_id
  WHERE js.job_id = p_job_id AND js.is_mandatory = true;

  RETURN round((v_matched::DECIMAL / v_total_required) * 100, 2);
END;
$$ LANGUAGE plpgsql;

-- ==============================================================================
-- SECTION 11 — REPORTING VIEWS
-- ==============================================================================

CREATE VIEW linksi.v_student_pipeline AS
SELECT
  s.user_id AS student_id,
  u.full_name,
  s.department,
  s.graduation_year,
  s.cgpa,
  s.placement_status,
  count(a.id) FILTER (WHERE a.status NOT IN ('REJECTED','WITHDRAWN')) AS active_applications,
  count(o.id) FILTER (WHERE o.status = 'ACCEPTED') AS offers_accepted
FROM linksi.students s
JOIN linksi.users u ON u.id = s.user_id
LEFT JOIN linksi.applications a ON a.student_id = s.user_id
LEFT JOIN linksi.offers o ON o.application_id = a.id
GROUP BY s.user_id, u.full_name, s.department, s.graduation_year, s.cgpa, s.placement_status;

CREATE VIEW linksi.v_job_funnel AS
SELECT
  j.id AS job_id,
  j.title,
  c.name AS company_name,
  j.status,
  count(a.id) AS total_applicants,
  count(a.id) FILTER (WHERE a.status = 'HR_SHORTLISTED') AS shortlisted,
  count(a.id) FILTER (WHERE a.status = 'OFFER') AS offered,
  count(a.id) FILTER (WHERE a.status = 'HIRED') AS hired
FROM linksi.jobs j
LEFT JOIN linkedin.companies c ON c.id = j.company_id
LEFT JOIN linksi.applications a ON a.job_id = j.id
GROUP BY j.id, j.title, c.name, j.status;

-- ==============================================================================
-- SECTION 12 — APACHE AGE GRAPH (multi-hop agentic matching / referral traversal)
-- ==============================================================================

SELECT create_graph('linksi_graph');

-- Node types: (Student), (Skill), (Company), (Job), (Alumni)
-- Edge types:
--   (Student)-[:HAS_SKILL]->(Skill)
--   (Job)-[:REQUIRES_SKILL]->(Skill)
--   (Student)-[:APPLIED_TO]->(Job)
--   (Alumni)-[:WORKS_AT]->(Company)
--   (Job)-[:BELONGS_TO]->(Company)
--   (Student)-[:CONNECTED_TO]->(Alumni)
--
-- Example: referral agent's 2-hop query — students who match a job's skills
-- AND have an alumni connection already working at the hiring company.
--
-- SELECT * FROM cypher('linksi_graph', $$
--   MATCH (s:Student)-[:HAS_SKILL]->(sk:Skill)<-[:REQUIRES_SKILL]-(j:Job)-[:BELONGS_TO]->(c:Company),
--         (s)-[:CONNECTED_TO]->(a:Alumni)-[:WORKS_AT]->(c)
--   WHERE j.id = $job_id
--   WITH s, count(sk) AS skill_overlap, a
--   RETURN s.id, skill_overlap, a.id AS referral_alumni
--   ORDER BY skill_overlap DESC
-- $$) AS (student_id AGTYPE, skill_overlap AGTYPE, referral_alumni AGTYPE);

-- ==============================================================================
-- SECTION 13 — SEED DATA: agent registry
-- ==============================================================================

INSERT INTO linksi.agents (name, kind, model, system_prompt_version) VALUES
  ('orchestrator',      'ORCHESTRATOR', 'claude-sonnet-5', 'v1'),
  ('matching_agent',    'MATCHING',     'claude-sonnet-5', 'v1'),
  ('approval_agent',    'APPROVAL',     'claude-haiku-4-5-20251001', 'v1'),
  ('training_agent',    'TRAINING',     'claude-sonnet-5', 'v1'),
  ('referral_agent',    'REFERRAL',     'claude-sonnet-5', 'v1');

-- ==============================================================================
-- SECTION 14 — PERFORMANCE INDEXES
-- ==============================================================================

CREATE INDEX idx_linkedin_profiles_email     ON linkedin.profiles(work_email);
CREATE INDEX idx_linkedin_skills_skill       ON linkedin.skills(skill);
CREATE INDEX idx_linkedin_profiles_embedding ON linkedin.profiles USING hnsw (embedding vector_cosine_ops);
CREATE INDEX idx_students_resume_embedding   ON linksi.students USING hnsw (resume_embedding vector_cosine_ops);
CREATE INDEX idx_linksi_users_role           ON linksi.users(role);
CREATE INDEX idx_linksi_referrals_alumni     ON linksi.referrals(alumni_id);
CREATE INDEX idx_linksi_interviews_app       ON linksi.interviews(application_id);
