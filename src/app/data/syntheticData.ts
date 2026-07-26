import { Company, HRContact, AlumniRelationship, Lead, Student, JobPosting, Application, MatchRun, ScoreExplanation, ResumeVersion, InboxMessage, OutreachCampaign, PlacementEvent, AgentRun, JobOffer, DepartmentStats } from '../types/domain';

export const generateId = () => Math.random().toString(36).substring(2, 9);

export const syntheticStudents: Student[] = [
  {
    id: 'grad-2023-101',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    userId: 'u101',
    name: 'Rajesh Kumar',
    rollNumber: 'CS2019045',
    departmentId: 'dept-cse',
    graduationYear: 2023,
    cgpa: 8.5,
    email: 'rajesh.kumar@example.com',
    skills: [
      { id: 'sk-1', source: 'institution', freshnessDate: '2023-05-01', verificationState: 'verified', skillName: 'Java', proficiencyLevel: 'Advanced', proofUrls: ['https://verify.institution.edu/sk-1'] },
      { id: 'sk-2', source: 'student', freshnessDate: '2023-06-15', verificationState: 'self-reported', skillName: 'Spring Boot' }
    ], 
    projects: [
      { id: 'prj-1', source: 'student', freshnessDate: '2023-04-10', verificationState: 'self-reported', title: 'E-commerce Backend', description: 'Built a scalable backend for an e-commerce platform using Spring Boot and PostgreSQL.', technologies: ['Java', 'Spring Boot', 'PostgreSQL'], proofUrls: ['https://github.com/rajesh/ecommerce'] }
    ], 
    certifications: [
      { id: 'cert-1', source: 'provider', freshnessDate: '2022-12-01', verificationState: 'verified', name: 'AWS Certified Developer', issuer: 'Amazon Web Services', issueDate: '2022-12-01', expiryDate: '2025-12-01', proofUrls: ['https://aws.amazon.com/verify/cert-1'] }
    ],
    verificationStatus: 'verified',
    activePlacementStatus: false,
    consentState: { version: '1.0', agreedAt: new Date().toISOString(), scopes: ['share_profile_tpo'] }
  },
  {
    id: 'grad-2024-505',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    userId: 'u505',
    name: 'Priya Sharma',
    rollNumber: 'CS2020032',
    departmentId: 'dept-cse',
    graduationYear: 2024,
    cgpa: 9.1,
    email: 'priya.sharma@example.com',
    skills: [
      { id: 'sk-3', source: 'provider', freshnessDate: '2024-01-10', verificationState: 'verified', skillName: 'React', proficiencyLevel: 'Expert' },
      { id: 'sk-4', source: 'institution', freshnessDate: '2023-11-20', verificationState: 'verified', skillName: 'TypeScript', proficiencyLevel: 'Advanced' },
      { id: 'sk-5', source: 'student', freshnessDate: '2024-02-05', verificationState: 'self-reported', skillName: 'Node.js', proficiencyLevel: 'Intermediate' }
    ], 
    projects: [
      { id: 'prj-2', source: 'institution', freshnessDate: '2023-12-15', verificationState: 'verified', title: 'Smart Campus Management System', description: 'Developed the frontend for a smart campus application integrating IoT sensors.', technologies: ['React', 'TypeScript', 'TailwindCSS'], url: 'https://github.com/priyasharma/smart-campus' },
      { id: 'prj-3', source: 'student', freshnessDate: '2024-01-20', verificationState: 'self-reported', title: 'Real-time Chat App', description: 'A real-time chat application using WebSockets.', technologies: ['Node.js', 'Socket.io', 'React'] }
    ], 
    certifications: [
      { id: 'cert-2', source: 'provider', freshnessDate: '2023-08-15', verificationState: 'verified', name: 'Meta Frontend Developer Professional Certificate', issuer: 'Meta (Coursera)', issueDate: '2023-08-15' }
    ],
    verificationStatus: 'verified',
    activePlacementStatus: false,
    consentState: { version: '1.0', agreedAt: new Date().toISOString(), scopes: ['share_profile_tpo'] }
  },
  {
    id: 'grad-2024-808',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    userId: 'u808',
    name: 'Arjun Patel',
    rollNumber: 'EC2020078',
    departmentId: 'dept-ece',
    graduationYear: 2024,
    cgpa: 8.8,
    email: 'arjun.patel@example.com',
    skills: [
      { id: 'sk-6', source: 'institution', freshnessDate: '2023-10-01', verificationState: 'verified', skillName: 'C++', proficiencyLevel: 'Advanced' },
      { id: 'sk-7', source: 'student', freshnessDate: '2024-03-01', verificationState: 'self-reported', skillName: 'Embedded Systems', proficiencyLevel: 'Intermediate' }
    ], 
    projects: [
      { id: 'prj-4', source: 'institution', freshnessDate: '2023-11-30', verificationState: 'verified', title: 'Autonomous Drone Navigation', description: 'Programmed autonomous navigation algorithms for drones.', technologies: ['C++', 'ROS', 'Python'] }
    ], 
    certifications: [],
    verificationStatus: 'verified',
    activePlacementStatus: false,
    consentState: { version: '1.0', agreedAt: new Date().toISOString(), scopes: ['share_profile_tpo'] }
  }
];

export const syntheticCompanies: Company[] = [
  {
    id: 'comp-asterbyte',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    legalName: 'AsterByte Systems Inc.',
    displayName: 'AsterByte Systems',
    industry: 'Enterprise Software',
    companySizeBand: '1000-5000',
    locations: ['Bangalore', 'Pune', 'Hyderabad'],
    website: 'https://asterbyte.example.com',
    relationshipOwnerId: 'tpo-1',
    relationshipScore: 85,
    status: 'active'
  },
  {
    id: 'comp-northstar',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    legalName: 'Northstar Analytics LLC',
    displayName: 'Northstar Analytics',
    industry: 'Data Science',
    companySizeBand: '500-1000',
    locations: ['Gurugram', 'Mumbai'],
    website: 'https://northstar.example.com',
    relationshipScore: 60,
    status: 'dormant'
  },
  {
    id: 'comp-greengrid',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    legalName: 'GreenGrid Mobility Pvt Ltd',
    displayName: 'GreenGrid Mobility',
    industry: 'Electric Vehicles',
    companySizeBand: '100-500',
    locations: ['Chennai', 'Pune'],
    website: 'https://greengrid.example.com',
    relationshipScore: 40,
    status: 'lead'
  }
];

export const syntheticAlumniRelationships: AlumniRelationship[] = [
  // 4 alumni at AsterByte as per demo script
  {
    id: 'alum-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2023-101',
    companyId: 'comp-asterbyte',
    roleTitle: 'Software Engineer II',
    mentorshipOptIn: true,
    referralOptIn: true
  },
  {
    id: 'alum-2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2024-202',
    companyId: 'comp-asterbyte',
    roleTitle: 'Frontend Engineer',
    mentorshipOptIn: true,
    referralOptIn: false
  },
  {
    id: 'alum-3',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2022-303',
    companyId: 'comp-asterbyte',
    roleTitle: 'Senior Backend Engineer',
    mentorshipOptIn: false,
    referralOptIn: true
  },
  {
    id: 'alum-4',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2025-404',
    companyId: 'comp-asterbyte',
    roleTitle: 'Graduate Software Engineer',
    mentorshipOptIn: true,
    referralOptIn: true
  },
  // 3 alumni at Northstar
  {
    id: 'alum-5',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2024-505',
    companyId: 'comp-northstar',
    roleTitle: 'Data Analyst',
    mentorshipOptIn: true,
    referralOptIn: true
  },
  {
    id: 'alum-6',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2023-606',
    companyId: 'comp-northstar',
    roleTitle: 'Data Engineer',
    mentorshipOptIn: false,
    referralOptIn: false
  },
  {
    id: 'alum-7',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2025-707',
    companyId: 'comp-northstar',
    roleTitle: 'Data Analyst Intern',
    mentorshipOptIn: true,
    referralOptIn: true
  },
  // 1 alumni at GreenGrid
  {
    id: 'alum-8',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2024-808',
    companyId: 'comp-greengrid',
    roleTitle: 'Embedded Systems Associate',
    mentorshipOptIn: true,
    referralOptIn: true
  }
];

export const syntheticLeads: Lead[] = [
  {
    id: 'lead-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    targetCompanyId: 'comp-greengrid',
    targetCompanyName: 'GreenGrid Mobility',
    source: 'alumni',
    evidenceLinks: ['internal://alumni/grad-2024-808'],
    rationale: 'Alumnus hired recently as Embedded Systems Associate. Sector matches ECE growth priority.',
    ownerId: 'tpo-1',
    stage: 'Proposed',
    approvalState: 'pending'
  }
];

export const syntheticJobs: JobPosting[] = [
  {
    id: 'job-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    companyId: 'comp-asterbyte',
    title: 'Software Engineer II (Campus)',
    roleFamily: 'Engineering',
    employmentType: 'full-time',
    workMode: 'hybrid',
    locations: ['Bangalore'],
    packageFloor: 1200000,
    packageCeiling: 1800000,
    requirements: [
      { id: 'req-1', type: 'cgpa', value: '8.0', isMandatory: true },
      { id: 'req-2', type: 'branch', value: 'CSE, IT', isMandatory: true }
    ],
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Active'
  },
  {
    id: 'job-2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    companyId: 'comp-northstar',
    title: 'Data Analyst Intern',
    roleFamily: 'Data',
    employmentType: 'internship',
    workMode: 'remote',
    locations: ['Remote'],
    packageFloor: 400000,
    packageCeiling: 600000,
    requirements: [
      { id: 'req-3', type: 'cgpa', value: '7.5', isMandatory: false }
    ],
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'Active'
  }
];

export const syntheticApplications: Application[] = [
  {
    id: 'app-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2024-505',
    jobId: 'job-1',
    resumeId: 'res-1',
    stage: 'Under review',
    consentEventId: 'evt-1'
  },
  {
    id: 'app-2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2024-808',
    jobId: 'job-1',
    resumeId: 'res-2',
    stage: 'Interview',
    consentEventId: 'evt-2'
  }
];

export const syntheticMatchRuns: MatchRun[] = [
  {
    id: 'match-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    jobId: 'job-1',
    calculationVersion: 'v2.1.0-deterministic',
    isApproved: false,
    results: [
      {
        studentId: 'grad-2024-505',
        scoreExplanation: {
          queryId: 'q-1',
          calculationVersion: 'v2.1.0-deterministic',
          calculatedAt: new Date().toISOString(),
          overallScore: 92,
          isEligible: true,
          factors: [
            { name: 'CGPA Match (>= 8.0)', weight: 40, contribution: 40, evidenceId: 'grad-2024-505-cgpa' },
            { name: 'Branch Match (CSE)', weight: 30, contribution: 30, evidenceId: 'grad-2024-505-dept' },
            { name: 'Skill: React (Expert)', weight: 30, contribution: 22, evidenceId: 'sk-3' }
          ],
          missingEvidence: []
        }
      },
      {
        studentId: 'grad-2024-808',
        scoreExplanation: {
          queryId: 'q-2',
          calculationVersion: 'v2.1.0-deterministic',
          calculatedAt: new Date().toISOString(),
          overallScore: 65,
          isEligible: false,
          factors: [
            { name: 'CGPA Match (>= 8.0)', weight: 40, contribution: 40, evidenceId: 'grad-2024-808-cgpa' },
            { name: 'Branch Match (ECE vs required CSE,IT)', weight: 30, contribution: 0, evidenceId: 'grad-2024-808-dept' },
            { name: 'Skills related to Software Eng', weight: 30, contribution: 25, evidenceId: 'sk-6' }
          ],
          missingEvidence: ['Branch requirement not met']
        }
      }
    ]
  }
];

export const syntheticResumes: ResumeVersion[] = [
  {
    id: 'res-1',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    studentId: 'grad-2024-505',
    versionName: 'General Frontend SWE',
    content: 'Priya Sharma\nFrontend Engineer\n\nSkills: React, TypeScript, Node.js\n\nExperience: Frontend for smart campus application.',
    isSubmitted: false,
    atsScore: 65
  },
  {
    id: 'res-2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'grad-2024-505',
    versionName: 'AsterByte Tailored Resume',
    targetJobId: 'job-1',
    content: 'Priya Sharma\nSoftware Engineer II\n\nSkills: React (Expert), TypeScript, Node.js\n\nExperience: Smart Campus System (IoT frontend, React, TS).',
    isSubmitted: true,
    atsScore: 92
  }
];

export const syntheticInboxMessages: InboxMessage[] = [
  {
    id: 'msg-1',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    recipientId: 'u505',
    senderName: 'Placement Office',
    subject: 'Action Required: AsterByte Shortlist Documentation',
    body: 'You have been shortlisted for the AsterByte Software Engineer role. Please verify your skills and submit your tailored resume by Friday.',
    priority: 'high',
    actionUrl: '/student/applications/job-1',
    isRead: false
  },
  {
    id: 'msg-2',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    recipientId: 'u505',
    senderName: 'LinkSi System',
    subject: 'Welcome to your Career Command Center',
    body: 'Your profile has been successfully imported from the university ERP. You can now start exploring opportunities.',
    priority: 'normal',
    isRead: true,
    readAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const syntheticOutreachCampaigns: OutreachCampaign[] = [
  {
    id: 'camp-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name: 'AsterByte Top Candidates Fall 2024',
    targetCompanyId: 'comp-1',
    hrContactIds: ['hr-1'],
    aiDraftedSubject: 'Highly Matched Candidates for Software Engineer II',
    aiDraftedBody: 'Dear Sarah,\n\nBased on your recent job posting, our LinkSi Match Agent has identified 3 verified students from our computer science department who meet 90%+ of your requirements. Their profiles and cryptographically verified evidence are attached below.\n\nBest,\nPlacement Office',
    status: 'draft'
  }
];

export const syntheticEvents: PlacementEvent[] = [
  {
    id: 'evt-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    title: 'AsterByte Campus Drive 2024',
    eventType: 'campus_drive',
    companyId: 'comp-1',
    startTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
    endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(), // 4 hours later
    location: 'Main Auditorium',
    capacity: 200,
    rsvps: ['u505'],
    status: 'scheduled'
  },
  {
    id: 'evt-2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    title: 'AsterByte Technical Interview Slots',
    eventType: 'interview_slot',
    companyId: 'comp-1',
    startTime: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000 + 1 * 60 * 60 * 1000).toISOString(),
    location: 'Room 304, Block B',
    capacity: 1,
    rsvps: [],
    status: 'scheduled'
  }
];

export const syntheticAgentRuns: AgentRun[] = [
  {
    id: 'run-1',
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 mins ago
    updatedAt: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
    agentType: 'match_agent',
    targetId: 'job-1',
    status: 'running',
    steps: [
      { id: 's1', timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), actionType: 'think', description: 'Initializing match run for job-1 (Software Engineer II)', status: 'success' },
      { id: 's2', timestamp: new Date(Date.now() - 4 * 60 * 1000).toISOString(), actionType: 'api_request', description: 'Fetching student pool with CS background', status: 'success' },
      { id: 's3', timestamp: new Date(Date.now() - 3 * 60 * 1000).toISOString(), actionType: 'verify', description: 'Cryptographically verifying skill claims against credentials', details: 'Checking proof URLs for 45 candidates.', status: 'success' },
      { id: 's4', timestamp: new Date(Date.now() - 1 * 60 * 1000).toISOString(), actionType: 'extract', description: 'Calculating deterministic match scores based on verified skills', status: 'pending' }
    ]
  },
  {
    id: 'run-2',
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(), // 1 hr ago
    updatedAt: new Date(Date.now() - 58 * 60 * 1000).toISOString(),
    agentType: 'resume_parser',
    targetId: 'res-1',
    status: 'completed',
    steps: [
      { id: 's1', timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(), actionType: 'api_request', description: 'Downloading resume PDF', status: 'success' },
      { id: 's2', timestamp: new Date(Date.now() - 59 * 60 * 1000).toISOString(), actionType: 'extract', description: 'Extracting named entities and skills', status: 'success' },
      { id: 's3', timestamp: new Date(Date.now() - 58 * 60 * 1000).toISOString(), actionType: 'think', description: 'Mapping extracted skills to LinkSi taxonomy', status: 'success' }
    ]
  }
];

export const syntheticOffers: JobOffer[] = [
  {
    id: 'off-1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    studentId: 'u505',
    companyId: 'comp-1',
    jobId: 'job-1',
    salaryDetails: '$120,000 Base + $10,000 Sign-on Bonus',
    location: 'San Francisco, CA (Hybrid)',
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'pending'
  }
];

export const syntheticDepartmentStats: DepartmentStats[] = [
  {
    departmentId: 'dept-cs',
    name: 'Computer Science & Engineering',
    activeStudents: 450,
    placementRate: 78.5,
    averageSalary: '$115,000',
    topSkills: [
      { name: 'React', demandTrend: 'up' },
      { name: 'TypeScript', demandTrend: 'up' },
      { name: 'Python', demandTrend: 'flat' },
      { name: 'Java', demandTrend: 'down' }
    ],
    lastUpdated: new Date().toISOString()
  }
];

export const mockApi = {
  getStudentProfile: async (userId: string): Promise<Student | undefined> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticStudents.find(s => s.userId === userId)), 300));
  },
  getCompanies: async (): Promise<Company[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticCompanies), 300));
  },
  getCompanyById: async (id: string): Promise<Company | undefined> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticCompanies.find(c => c.id === id)), 300));
  },
  getAlumniByCompanyId: async (companyId: string): Promise<AlumniRelationship[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticAlumniRelationships.filter(a => a.companyId === companyId)), 300));
  },
  getAllAlumniProfiles: async (): Promise<any[]> => {
    // Join AlumniRelationship with Student and Company to return a flat view for the table
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = syntheticAlumniRelationships.map(rel => {
          const student = syntheticStudents.find(s => s.id === rel.studentId) || { name: 'Unknown Student', rollNumber: 'N/A', graduationYear: 'N/A', email: 'N/A', departmentId: 'Unknown' };
          const company = syntheticCompanies.find(c => c.id === rel.companyId) || { displayName: 'Unknown Company', industry: 'Unknown', locations: [] };
          return {
            id: rel.id,
            name: student.name,
            rollNumber: student.rollNumber,
            batch: student.graduationYear,
            department: student.departmentId,
            company: company.displayName,
            position: rel.roleTitle,
            location: company.locations[0] || 'Unknown',
            email: student.email,
            mentorshipOptIn: rel.mentorshipOptIn,
            referralOptIn: rel.referralOptIn
          };
        });
        resolve(results);
      }, 300);
    });
  },
  getLeads: async (): Promise<Lead[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticLeads), 300));
  },
  getJobs: async (): Promise<JobPosting[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticJobs), 300));
  },
  getApplicationsByJobId: async (jobId: string): Promise<Application[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticApplications.filter(a => a.jobId === jobId)), 300));
  },
  getApplicationsWithProfiles: async (jobId: string): Promise<any[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const apps = syntheticApplications.filter(a => a.jobId === jobId);
        const enriched = apps.map(app => {
          const student = syntheticStudents.find(s => s.id === app.studentId);
          return {
            ...app,
            studentName: student?.name || 'Unknown Student',
            rollNumber: student?.rollNumber || 'N/A',
            department: student?.departmentId || 'N/A',
            cgpa: student?.cgpa || 0,
            skills: student?.skills || []
          };
        });
        resolve(enriched);
      }, 300);
    });
  },
  getMatchRunsByJobId: async (jobId: string): Promise<MatchRun | undefined> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticMatchRuns.find(m => m.jobId === jobId)), 300));
  },
  getResumesByStudent: async (studentId: string): Promise<ResumeVersion[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticResumes.filter(r => r.studentId === studentId)), 300));
  },
  uploadResume: async (data: Partial<ResumeVersion>): Promise<ResumeVersion> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newResume: ResumeVersion = {
          id: `res-${generateId()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          studentId: data.studentId || 'unknown',
          versionName: data.versionName || 'New Upload',
          content: data.content || '',
          isSubmitted: false,
          atsScore: Math.floor(Math.random() * 40) + 50 // Random score between 50-90
        };
        syntheticResumes.push(newResume);
        resolve(newResume);
      }, 500);
    });
  },
  getStudentInbox: async (userId: string): Promise<InboxMessage[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticInboxMessages.filter(m => m.recipientId === userId)), 300));
  },
  submitApplication: async (applicationId: string): Promise<Application> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const app = syntheticApplications.find(a => a.id === applicationId);
        if (app) {
          app.stage = 'Submitted';
          app.updatedAt = new Date().toISOString();
          resolve(app);
        } else {
          reject(new Error('Application not found'));
        }
      }, 800);
    });
  },
  withdrawApplication: async (applicationId: string): Promise<Application> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const app = syntheticApplications.find(a => a.id === applicationId);
        if (app) {
          app.stage = 'Withdrawn';
          app.updatedAt = new Date().toISOString();
          resolve(app);
        } else {
          reject(new Error('Application not found'));
        }
      }, 800);
    });
  },
  getPendingApprovals: async (): Promise<Application[]> => {
    return new Promise((resolve) => setTimeout(() => {
      resolve(syntheticApplications.filter(a => a.stage === 'Submitted' || a.stage === 'Under review'));
    }, 400));
  },
  processApplicationApproval: async (applicationId: string, decision: 'approved' | 'rejected', comments?: string): Promise<Application> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const app = syntheticApplications.find(a => a.id === applicationId);
        if (app) {
          app.stage = decision === 'approved' ? 'Shortlisted' : 'Rejected';
          app.updatedAt = new Date().toISOString();
          resolve(app);
        } else {
          reject(new Error('Application not found'));
        }
      }, 600);
    });
  },
  createOutreachCampaign: async (data: Partial<OutreachCampaign>): Promise<OutreachCampaign> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const campaign: OutreachCampaign = {
          id: `camp-${generateId()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          name: data.name || 'New Campaign',
          targetCompanyId: data.targetCompanyId,
          hrContactIds: data.hrContactIds || [],
          aiDraftedSubject: data.aiDraftedSubject || '',
          aiDraftedBody: data.aiDraftedBody || '',
          status: data.status || 'draft'
        };
        syntheticOutreachCampaigns.push(campaign);
        resolve(campaign);
      }, 600);
    });
  },
  getUpcomingEvents: async (): Promise<PlacementEvent[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticEvents), 300));
  },
  rsvpForEvent: async (eventId: string, studentId: string): Promise<PlacementEvent> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const evt = syntheticEvents.find(e => e.id === eventId);
        if (evt) {
          if (!evt.rsvps.includes(studentId)) {
            evt.rsvps.push(studentId);
          }
          resolve(evt);
        } else {
          reject(new Error('Event not found'));
        }
      }, 500);
    });
  },
  getActiveAgentRuns: async (): Promise<AgentRun[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticAgentRuns), 300));
  },
  pauseAgentRun: async (runId: string): Promise<AgentRun> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const run = syntheticAgentRuns.find(r => r.id === runId);
        if (run) {
          run.status = 'paused';
          run.updatedAt = new Date().toISOString();
          run.steps.push({
            id: `s-pause-${Date.now()}`,
            timestamp: new Date().toISOString(),
            actionType: 'tool_call',
            description: 'Human Intervention: Run manually paused by TPO',
            status: 'success'
          });
          resolve(run);
        } else {
          reject(new Error('Agent run not found'));
        }
      }, 500);
    });
  },
  getStudentOffers: async (studentId: string): Promise<JobOffer[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticOffers.filter(o => o.studentId === studentId)), 300));
  },
  respondToOffer: async (offerId: string, decision: 'accepted' | 'declined'): Promise<JobOffer> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const offer = syntheticOffers.find(o => o.id === offerId);
        if (offer) {
          offer.status = decision;
          offer.updatedAt = new Date().toISOString();
          resolve(offer);
        } else {
          reject(new Error('Offer not found'));
        }
      }, 600);
    });
  },
  getMentorshipSuggestions: async (studentId: string, companyId: string): Promise<AlumniRelationship[]> => {
    // Return all alumni for the given company
    return new Promise((resolve) => setTimeout(() => resolve(syntheticAlumni.filter(a => a.companyId === companyId)), 300));
  },
  getDepartmentStats: async (departmentId: string): Promise<DepartmentStats | undefined> => {
    return new Promise((resolve) => setTimeout(() => resolve(syntheticDepartmentStats.find(d => d.departmentId === departmentId)), 400));
  }
};
