-- ==============================================================================
-- LINKSI SANITIZED SQL FOR DBDIAGRAM.IO IMPORT
-- This version contains ONLY pure tables and foreign keys.
-- All schemas, triggers, procedures, views, extensions, custom types (like vector),
-- and AGE graph functions have been removed so dbdiagram's parser runs perfectly.
-- ==============================================================================

-- ==============================================================================
-- 1. LINKEDIN MIRROR TABLES
-- ==============================================================================

CREATE TABLE linkedin_companies (
    id                  VARCHAR(255) PRIMARY KEY,
    name                VARCHAR(255) NOT NULL,
    canonical_name      VARCHAR(255),
    industry            VARCHAR(150),
    size                VARCHAR(50),
    website             VARCHAR(500),
    founded             VARCHAR(4),
    created_at          TIMESTAMP DEFAULT now()
);

CREATE TABLE linkedin_schools (
    linkedin_id         VARCHAR(255) PRIMARY KEY,
    name                VARCHAR(255) NOT NULL,
    website             VARCHAR(500),
    linkedin_url        VARCHAR(500),
    location_city       VARCHAR(100),
    location_state      VARCHAR(100),
    location_country    VARCHAR(100)
);

CREATE TABLE linkedin_profiles (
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
    current_company_id  VARCHAR(255) REFERENCES linkedin_companies(id) ON DELETE SET NULL,
    embedding           TEXT, -- vector type replaced with TEXT for importer
    created_at          TIMESTAMP DEFAULT now(),
    updated_at          TIMESTAMP DEFAULT now()
);

CREATE TABLE linkedin_personal_emails (
    profile_id  VARCHAR(255) REFERENCES linkedin_profiles(id) ON DELETE CASCADE,
    email       VARCHAR(255) NOT NULL,
    PRIMARY KEY (profile_id, email)
);

CREATE TABLE linkedin_skills (
    profile_id  VARCHAR(255) REFERENCES linkedin_profiles(id) ON DELETE CASCADE,
    skill       VARCHAR(100) NOT NULL,
    PRIMARY KEY (profile_id, skill)
);

CREATE TABLE linkedin_smart_tags (
    profile_id  VARCHAR(255) REFERENCES linkedin_profiles(id) ON DELETE CASCADE,
    tag         VARCHAR(100) NOT NULL,
    PRIMARY KEY (profile_id, tag)
);

CREATE TABLE linkedin_experience (
    id           UUID PRIMARY KEY,
    profile_id   VARCHAR(255) REFERENCES linkedin_profiles(id) ON DELETE CASCADE,
    company_id   VARCHAR(255) REFERENCES linkedin_companies(id) ON DELETE SET NULL,
    title        VARCHAR(255),
    description  TEXT,
    start_date   DATE,
    end_date     DATE,
    is_current   BOOLEAN DEFAULT false,
    location     VARCHAR(255)
);

CREATE TABLE linkedin_education (
    id           UUID PRIMARY KEY,
    profile_id   VARCHAR(255) REFERENCES linkedin_profiles(id) ON DELETE CASCADE,
    school_id    VARCHAR(255) REFERENCES linkedin_schools(linkedin_id) ON DELETE SET NULL,
    start_date   DATE,
    end_date     DATE,
    grade        VARCHAR(50),
    degrees      VARCHAR(255), -- Array stripped for dbdiagram
    majors       VARCHAR(255),
    minors       VARCHAR(255)
);

CREATE TABLE linkedin_social_media (
    id           UUID PRIMARY KEY,
    profile_id   VARCHAR(255) REFERENCES linkedin_profiles(id) ON DELETE CASCADE,
    network      VARCHAR(50),
    url          VARCHAR(500),
    followers    INTEGER,
    connections  INTEGER
);

-- ==============================================================================
-- 2. LINKSI CORE (Identity, Roles)
-- ==============================================================================

CREATE TABLE users (
    id                    UUID PRIMARY KEY,
    linkedin_profile_id   VARCHAR(255) UNIQUE REFERENCES linkedin_profiles(id) ON DELETE SET NULL,
    email                 VARCHAR(255) UNIQUE NOT NULL,
    password_hash         VARCHAR(255) NOT NULL,
    full_name             VARCHAR(200) NOT NULL,
    role                  VARCHAR(50) NOT NULL, -- Enum converted to VARCHAR
    phone                 VARCHAR(20),
    avatar_url            VARCHAR(500),
    is_active             BOOLEAN DEFAULT true,
    email_verified_at     TIMESTAMP,
    created_at            TIMESTAMP DEFAULT now(),
    updated_at            TIMESTAMP DEFAULT now()
);

CREATE TABLE auth_sessions (
    id                 UUID PRIMARY KEY,
    user_id            UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    refresh_token_hash VARCHAR(255) NOT NULL,
    user_agent         VARCHAR(300),
    ip_address         VARCHAR(45), -- INET converted to VARCHAR
    expires_at         TIMESTAMP NOT NULL,
    revoked_at         TIMESTAMP,
    created_at         TIMESTAMP DEFAULT now()
);

CREATE TABLE students (
    user_id           UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    roll_number       VARCHAR(50) UNIQUE NOT NULL,
    department        VARCHAR(100) NOT NULL,
    graduation_year   INTEGER NOT NULL,
    cgpa              DECIMAL(4,2),
    resume_url        VARCHAR(500),
    resume_text       TEXT,
    resume_embedding  TEXT, -- vector type replaced with TEXT
    match_score_base  DECIMAL(5,2) DEFAULT 0.00,
    placement_status  VARCHAR(30) DEFAULT 'SEEKING'
);

CREATE TABLE hrs (
    user_id       UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    company_id    VARCHAR(255) REFERENCES linkedin_companies(id),
    designation   VARCHAR(150),
    is_verified   BOOLEAN DEFAULT false
);

CREATE TABLE tpos (
    user_id             UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    office_location     VARCHAR(255),
    departments_managed VARCHAR(255)
);

CREATE TABLE alumni (
    user_id               UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    current_company_id    VARCHAR(255) REFERENCES linkedin_companies(id),
    graduation_department VARCHAR(100),
    graduation_year       INTEGER NOT NULL,
    is_mentoring          BOOLEAN DEFAULT false,
    max_mentees           INTEGER DEFAULT 3
);

CREATE TABLE trainers (
    user_id                  UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    specialization           VARCHAR(255),
    rating                   DECIMAL(3,2) DEFAULT 0.00,
    total_sessions           INTEGER DEFAULT 0,
    total_students_trained   INTEGER DEFAULT 0,
    is_available             BOOLEAN DEFAULT true
);

CREATE TABLE hods (
    user_id      UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    department   VARCHAR(100) UNIQUE NOT NULL,
    designation  VARCHAR(150)
);

-- ==============================================================================
-- 3. SKILLS
-- ==============================================================================

CREATE TABLE skills (
    id         UUID PRIMARY KEY,
    name       VARCHAR(100) UNIQUE NOT NULL,
    category   VARCHAR(30) NOT NULL
);

CREATE TABLE student_skills (
    student_id       UUID REFERENCES students(user_id) ON DELETE CASCADE,
    skill_id         UUID REFERENCES skills(id) ON DELETE CASCADE,
    proficiency      VARCHAR(20) DEFAULT 'INTERMEDIATE',
    verified_by_ai   BOOLEAN DEFAULT false,
    PRIMARY KEY (student_id, skill_id)
);

-- ==============================================================================
-- 4. JOBS, MATCHING, APPLICATIONS
-- ==============================================================================

CREATE TABLE jobs (
    id                    UUID PRIMARY KEY,
    hr_user_id            UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_id            VARCHAR(255) REFERENCES linkedin_companies(id),
    title                 VARCHAR(255) NOT NULL,
    description           TEXT NOT NULL,
    min_cgpa              DECIMAL(4,2),
    eligible_departments  VARCHAR(255),
    experience_level      VARCHAR(50),
    package_details       VARCHAR(255),
    status                VARCHAR(50) DEFAULT 'DRAFT', -- Enum converted to VARCHAR
    job_embedding         TEXT, -- vector type replaced with TEXT
    posted_at             TIMESTAMP,
    deadline              TIMESTAMP,
    created_at            TIMESTAMP DEFAULT now(),
    updated_at            TIMESTAMP DEFAULT now()
);

CREATE TABLE job_skills (
    job_id         UUID REFERENCES jobs(id) ON DELETE CASCADE,
    skill_id       UUID REFERENCES skills(id) ON DELETE CASCADE,
    is_mandatory   BOOLEAN DEFAULT true,
    PRIMARY KEY (job_id, skill_id)
);

CREATE TABLE applications (
    id                UUID PRIMARY KEY,
    job_id            UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    student_id        UUID NOT NULL REFERENCES students(user_id) ON DELETE CASCADE,
    status            VARCHAR(50) DEFAULT 'AI_MATCHED', -- Enum converted to VARCHAR
    ai_match_score    DECIMAL(5,2),
    ai_feedback_json  TEXT, -- JSONB replaced with TEXT for importer
    applied_at        TIMESTAMP DEFAULT now(),
    updated_at        TIMESTAMP DEFAULT now(),
    UNIQUE (job_id, student_id)
);

CREATE TABLE application_events (
    id              UUID PRIMARY KEY,
    application_id  UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
    from_status     VARCHAR(50),
    to_status       VARCHAR(50) NOT NULL,
    actor_type      VARCHAR(20) NOT NULL,
    actor_id        UUID,
    note            TEXT,
    created_at      TIMESTAMP DEFAULT now()
);

CREATE TABLE interviews (
    id              UUID PRIMARY KEY,
    application_id  UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
    round_number    INTEGER NOT NULL DEFAULT 1,
    scheduled_at    TIMESTAMP,
    mode            VARCHAR(20),
    interviewer     VARCHAR(255),
    outcome         VARCHAR(20),
    feedback        TEXT,
    created_at      TIMESTAMP DEFAULT now()
);

CREATE TABLE offers (
    id              UUID PRIMARY KEY,
    application_id  UUID NOT NULL UNIQUE REFERENCES applications(id) ON DELETE CASCADE,
    package_lpa     DECIMAL(8,2),
    offer_letter_url VARCHAR(500),
    status          VARCHAR(20) DEFAULT 'PENDING',
    issued_at       TIMESTAMP DEFAULT now(),
    responded_at    TIMESTAMP
);

CREATE TABLE referrals (
    id            UUID PRIMARY KEY,
    alumni_id     UUID NOT NULL REFERENCES alumni(user_id) ON DELETE CASCADE,
    student_id    UUID NOT NULL REFERENCES students(user_id) ON DELETE CASCADE,
    job_id        UUID REFERENCES jobs(id) ON DELETE SET NULL,
    status        VARCHAR(20) DEFAULT 'REQUESTED',
    message       TEXT,
    created_at    TIMESTAMP DEFAULT now()
);

-- ==============================================================================
-- 5. TRAINING
-- ==============================================================================

CREATE TABLE training_modules (
    id            UUID PRIMARY KEY,
    trainer_id    UUID REFERENCES trainers(user_id) ON DELETE SET NULL,
    title         VARCHAR(255) NOT NULL,
    description   TEXT,
    status        VARCHAR(20) DEFAULT 'PROPOSED',
    proposed_at   TIMESTAMP DEFAULT now()
);

CREATE TABLE training_module_skills (
    module_id   UUID REFERENCES training_modules(id) ON DELETE CASCADE,
    skill_id    UUID REFERENCES skills(id) ON DELETE CASCADE,
    PRIMARY KEY (module_id, skill_id)
);

CREATE TABLE student_training_enrollments (
    student_id  UUID REFERENCES students(user_id) ON DELETE CASCADE,
    module_id   UUID REFERENCES training_modules(id) ON DELETE CASCADE,
    status      VARCHAR(20) DEFAULT 'ENROLLED',
    enrolled_at TIMESTAMP DEFAULT now(),
    PRIMARY KEY (student_id, module_id)
);

-- ==============================================================================
-- 6. AGENTIC LAYER
-- ==============================================================================

CREATE TABLE agents (
    id            UUID PRIMARY KEY,
    name          VARCHAR(100) UNIQUE NOT NULL,
    kind          VARCHAR(30) NOT NULL,
    model         VARCHAR(100),
    system_prompt_version VARCHAR(30),
    is_enabled    BOOLEAN DEFAULT true,
    created_at    TIMESTAMP DEFAULT now()
);

CREATE TABLE agent_tasks (
    id             UUID PRIMARY KEY,
    agent_id       UUID NOT NULL REFERENCES agents(id),
    task_type      VARCHAR(50) NOT NULL,
    payload_json   TEXT,
    status         VARCHAR(50) DEFAULT 'QUEUED',
    priority       SMALLINT DEFAULT 5,
    attempts       SMALLINT DEFAULT 0,
    max_attempts   SMALLINT DEFAULT 3,
    scheduled_for  TIMESTAMP DEFAULT now(),
    claimed_at     TIMESTAMP,
    completed_at   TIMESTAMP,
    created_at     TIMESTAMP DEFAULT now()
);

CREATE TABLE agent_execution_logs (
    id              UUID PRIMARY KEY,
    task_id         UUID NOT NULL REFERENCES agent_tasks(id) ON DELETE CASCADE,
    agent_id        UUID NOT NULL REFERENCES agents(id),
    input_json      TEXT,
    output_json     TEXT,
    tool_calls_json TEXT,
    reasoning_summary TEXT,
    tokens_used     INTEGER,
    latency_ms      INTEGER,
    error_message   TEXT,
    created_at      TIMESTAMP DEFAULT now()
);

-- ==============================================================================
-- 7. NOTIFICATIONS & AUDIT
-- ==============================================================================

CREATE TABLE notifications (
    id           UUID PRIMARY KEY,
    user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title        VARCHAR(200) NOT NULL,
    body         TEXT,
    category     VARCHAR(30),
    is_read      BOOLEAN DEFAULT false,
    related_id   UUID,
    created_at   TIMESTAMP DEFAULT now()
);

CREATE TABLE audit_log (
    id           UUID PRIMARY KEY,
    actor_id     UUID REFERENCES users(id) ON DELETE SET NULL,
    action       VARCHAR(50) NOT NULL,
    table_name   VARCHAR(100) NOT NULL,
    record_id    UUID,
    diff_json    TEXT,
    ip_address   VARCHAR(45),
    created_at   TIMESTAMP DEFAULT now()
);

CREATE TABLE feedback (
    id          UUID PRIMARY KEY,
    user_id     UUID REFERENCES users(id) ON DELETE SET NULL,
    context     VARCHAR(50),
    rating      SMALLINT,
    comment     TEXT,
    created_at  TIMESTAMP DEFAULT now()
);
