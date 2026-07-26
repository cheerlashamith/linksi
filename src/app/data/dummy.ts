// Comprehensive Dummy Data for LinkSi Skylynx Frontend

export interface Student {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
  department: string;
  cgpa: number;
  skills: string[];
  projects: Project[];
  resume?: string;
  applications: number;
  placed: boolean;
}

export interface Project {
  id: string;
  name: string;
  skills: string[];
  description: string;
  link?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  salary: string;
  skills: string[];
  cgpaMin: number;
  departments: string[];
  deadline: string;
  description: string;
  applicants: number;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  alumni: number;
  logo: string;
}

export interface Lead {
  id: string;
  company: string;
  status: 'proposed' | 'contacted' | 'responding' | 'active';
  score: number;
}

export interface Alumni {
  id: string;
  name: string;
  company: string;
  title: string;
  mentoring: boolean;
}

// 20 Students
export const students: Student[] = [
  {
    id: 's1', name: 'Rajesh Kumar', email: 'rajesh@college.edu',
    rollNumber: 'CSE001', department: 'CSE', cgpa: 8.5,
    skills: ['React', 'Node.js', 'Python', 'AWS'], projects: [
      { id: 'p1', name: 'E-commerce Platform', skills: ['React', 'Node.js'], description: 'Full-stack app', link: 'github.com' }
    ],
    applications: 12, placed: false
  },
  {
    id: 's2', name: 'Priya Sharma', email: 'priya@college.edu',
    rollNumber: 'CSE002', department: 'CSE', cgpa: 9.1,
    skills: ['Java', 'Spring Boot', 'MySQL', 'Docker'], projects: [
      { id: 'p2', name: 'Bank Management System', skills: ['Java', 'MySQL'], description: 'Core Java project', link: 'github.com' }
    ],
    applications: 18, placed: true
  },
  {
    id: 's3', name: 'Amit Patel', email: 'amit@college.edu',
    rollNumber: 'ECE001', department: 'ECE', cgpa: 7.9,
    skills: ['C++', 'Python', 'Signal Processing'], projects: [
      { id: 'p3', name: 'Image Processing Tool', skills: ['Python', 'Signal Processing'], description: 'OpenCV project', link: 'github.com' }
    ],
    applications: 8, placed: false
  },
  {
    id: 's4', name: 'Sneha Desai', email: 'sneha@college.edu',
    rollNumber: 'CSE003', department: 'CSE', cgpa: 8.8,
    skills: ['React', 'TypeScript', 'GraphQL', 'PostgreSQL'], projects: [
      { id: 'p4', name: 'Social Media App', skills: ['React', 'GraphQL'], description: 'Real-time updates', link: 'github.com' }
    ],
    applications: 15, placed: false
  },
  {
    id: 's5', name: 'Vikram Singh', email: 'vikram@college.edu',
    rollNumber: 'MECH001', department: 'Mechanical', cgpa: 7.5,
    skills: ['CAD', 'MATLAB', 'Python'], projects: [
      { id: 'p5', name: 'Thermal Analysis', skills: ['MATLAB', 'CAD'], description: 'CFD simulation', link: 'github.com' }
    ],
    applications: 5, placed: false
  },
  {
    id: 's6', name: 'Akshara Nair', email: 'akshara@college.edu',
    rollNumber: 'CSE004', department: 'CSE', cgpa: 9.3,
    skills: ['Python', 'TensorFlow', 'Pandas', 'PyTorch'], projects: [
      { id: 'p6', name: 'ML Model for Prediction', skills: ['Python', 'TensorFlow'], description: 'Deep learning', link: 'github.com' }
    ],
    applications: 20, placed: true
  },
  {
    id: 's7', name: 'Rohan Gupta', email: 'rohan@college.edu',
    rollNumber: 'CSE005', department: 'CSE', cgpa: 8.2,
    skills: ['JavaScript', 'Vue.js', 'Node.js', 'MongoDB'], projects: [
      { id: 'p7', name: 'Task Management App', skills: ['Vue.js', 'Node.js'], description: 'MEVN stack', link: 'github.com' }
    ],
    applications: 11, placed: false
  },
  {
    id: 's8', name: 'Divya Menon', email: 'divya@college.edu',
    rollNumber: 'ECE002', department: 'ECE', cgpa: 8.1,
    skills: ['C', 'Embedded Systems', 'VHDL', 'Arduino'], projects: [
      { id: 'p8', name: 'IoT Weather Station', skills: ['Arduino', 'Embedded Systems'], description: 'Sensor integration', link: 'github.com' }
    ],
    applications: 9, placed: false
  },
  {
    id: 's9', name: 'Karan Malhotra', email: 'karan@college.edu',
    rollNumber: 'CSE006', department: 'CSE', cgpa: 8.6,
    skills: ['Go', 'Kubernetes', 'Docker', 'AWS'], projects: [
      { id: 'p9', name: 'Microservices Architecture', skills: ['Go', 'Kubernetes'], description: 'Cloud-native', link: 'github.com' }
    ],
    applications: 14, placed: false
  },
  {
    id: 's10', name: 'Neha Kapoor', email: 'neha@college.edu',
    rollNumber: 'CSE007', department: 'CSE', cgpa: 8.9,
    skills: ['React', 'Node.js', 'MongoDB', 'AWS'], projects: [
      { id: 'p10', name: 'Collaborative Editor', skills: ['React', 'Node.js'], description: 'Real-time collab', link: 'github.com' }
    ],
    applications: 19, placed: true
  },
  {
    id: 's11', name: 'Sanjay Verma', email: 'sanjay@college.edu',
    rollNumber: 'CSE008', department: 'CSE', cgpa: 7.8,
    skills: ['Java', 'Spring Cloud', 'Kafka'], projects: [
      { id: 'p11', name: 'Event Streaming Platform', skills: ['Java', 'Kafka'], description: 'Message queue', link: 'github.com' }
    ],
    applications: 7, placed: false
  },
  {
    id: 's12', name: 'Isha Reddy', email: 'isha@college.edu',
    rollNumber: 'CSE009', department: 'CSE', cgpa: 9.0,
    skills: ['Python', 'Django', 'PostgreSQL', 'Redis'], projects: [
      { id: 'p12', name: 'Content Management System', skills: ['Django', 'PostgreSQL'], description: 'Web framework', link: 'github.com' }
    ],
    applications: 17, placed: true
  },
  {
    id: 's13', name: 'Arjun Chauhan', email: 'arjun@college.edu',
    rollNumber: 'MECH002', department: 'Mechanical', cgpa: 8.0,
    skills: ['CATIA', 'FEA', 'MATLAB'], projects: [
      { id: 'p13', name: 'Structural Analysis', skills: ['FEA', 'MATLAB'], description: 'FEA simulation', link: 'github.com' }
    ],
    applications: 6, placed: false
  },
  {
    id: 's14', name: 'Pooja Singh', email: 'pooja@college.edu',
    rollNumber: 'CSE010', department: 'CSE', cgpa: 8.7,
    skills: ['React Native', 'Firebase', 'JavaScript'], projects: [
      { id: 'p14', name: 'Mobile Chat App', skills: ['React Native', 'Firebase'], description: 'Cross-platform', link: 'github.com' }
    ],
    applications: 13, placed: false
  },
  {
    id: 's15', name: 'Varun Tiwari', email: 'varun@college.edu',
    rollNumber: 'ECE003', department: 'ECE', cgpa: 7.7,
    skills: ['VHDL', 'Verilog', 'SystemVerilog'], projects: [
      { id: 'p15', name: 'FPGA Design', skills: ['VHDL', 'Verilog'], description: 'Digital logic', link: 'github.com' }
    ],
    applications: 4, placed: false
  },
  {
    id: 's16', name: 'Megha Saxena', email: 'megha@college.edu',
    rollNumber: 'CSE011', department: 'CSE', cgpa: 8.4,
    skills: ['Angular', 'TypeScript', 'C#', '.NET'], projects: [
      { id: 'p16', name: 'Enterprise Portal', skills: ['Angular', '.NET'], description: 'ASP.NET Core', link: 'github.com' }
    ],
    applications: 10, placed: false
  },
  {
    id: 's17', name: 'Nikhil Pandey', email: 'nikhil@college.edu',
    rollNumber: 'CSE012', department: 'CSE', cgpa: 8.3,
    skills: ['Python', 'Scikit-learn', 'Jupyter', 'SQL'], projects: [
      { id: 'p17', name: 'Data Analytics Dashboard', skills: ['Python', 'SQL'], description: 'Analytics', link: 'github.com' }
    ],
    applications: 16, placed: false
  },
  {
    id: 's18', name: 'Ananya Bhatt', email: 'ananya@college.edu',
    rollNumber: 'CSE013', department: 'CSE', cgpa: 8.5,
    skills: ['Svelte', 'Node.js', 'WebSockets'], projects: [
      { id: 'p18', name: 'Real-time Dashboard', skills: ['Svelte', 'WebSockets'], description: 'Reactive UI', link: 'github.com' }
    ],
    applications: 12, placed: false
  },
  {
    id: 's19', name: 'Harsh Jain', email: 'harsh@college.edu',
    rollNumber: 'MECH003', department: 'Mechanical', cgpa: 7.9,
    skills: ['ANSYS', 'Solidworks', 'Python'], projects: [
      { id: 'p19', name: 'Aerodynamic Simulation', skills: ['ANSYS', 'Python'], description: 'CFD analysis', link: 'github.com' }
    ],
    applications: 5, placed: false
  },
  {
    id: 's20', name: 'Riya Chopra', email: 'riya@college.edu',
    rollNumber: 'CSE014', department: 'CSE', cgpa: 9.2,
    skills: ['React', 'Node.js', 'AWS', 'MongoDB'], projects: [
      { id: 'p20', name: 'Serverless Application', skills: ['React', 'AWS'], description: 'Serverless arch', link: 'github.com' }
    ],
    applications: 21, placed: true
  }
];

// 30 Job Postings
export const jobs: Job[] = [
  { id: 'j1', title: 'Frontend Engineer', company: 'Google', salary: '15-25 LPA', skills: ['React', 'JavaScript'], cgpaMin: 8.0, departments: ['CSE'], deadline: '2026-03-20', description: 'Build user interfaces', applicants: 45 },
  { id: 'j2', title: 'Backend Engineer', company: 'Microsoft', salary: '16-26 LPA', skills: ['Java', 'Spring Boot'], cgpaMin: 8.2, departments: ['CSE'], deadline: '2026-03-25', description: 'Backend development', applicants: 38 },
  { id: 'j3', title: 'Full Stack Developer', company: 'Amazon', salary: '17-27 LPA', skills: ['React', 'Node.js'], cgpaMin: 8.1, departments: ['CSE'], deadline: '2026-03-22', description: 'Full-stack projects', applicants: 52 },
  { id: 'j4', title: 'Data Scientist', company: 'Meta', salary: '18-28 LPA', skills: ['Python', 'TensorFlow'], cgpaMin: 8.3, departments: ['CSE'], deadline: '2026-03-15', description: 'ML and AI', applicants: 28 },
  { id: 'j5', title: 'DevOps Engineer', company: 'Apple', salary: '17-26 LPA', skills: ['Docker', 'Kubernetes'], cgpaMin: 8.0, departments: ['CSE'], deadline: '2026-03-28', description: 'Cloud infrastructure', applicants: 22 },
  { id: 'j6', title: 'Database Administrator', company: 'Oracle', salary: '15-24 LPA', skills: ['SQL', 'PostgreSQL'], cgpaMin: 7.8, departments: ['CSE'], deadline: '2026-03-30', description: 'Database management', applicants: 15 },
  { id: 'j7', title: 'QA Engineer', company: 'Tesla', salary: '14-23 LPA', skills: ['Selenium', 'Python'], cgpaMin: 7.5, departments: ['CSE'], deadline: '2026-04-05', description: 'Quality assurance', applicants: 18 },
  { id: 'j8', title: 'Product Manager', company: 'Netflix', salary: '16-28 LPA', skills: ['Analytics', 'SQL'], cgpaMin: 8.2, departments: ['CSE'], deadline: '2026-03-20', description: 'Product development', applicants: 35 },
  { id: 'j9', title: 'Mobile App Developer', company: 'Uber', salary: '15-25 LPA', skills: ['React Native', 'JavaScript'], cgpaMin: 8.0, departments: ['CSE'], deadline: '2026-03-25', description: 'Mobile development', applicants: 41 },
  { id: 'j10', title: 'Security Engineer', company: 'IBM', salary: '18-27 LPA', skills: ['Cybersecurity', 'C++'], cgpaMin: 8.4, departments: ['CSE'], deadline: '2026-04-01', description: 'Security solutions', applicants: 12 },
  { id: 'j11', title: 'Systems Engineer', company: 'Intel', salary: '16-26 LPA', skills: ['C++', 'System Design'], cgpaMin: 8.1, departments: ['CSE', 'ECE'], deadline: '2026-03-22', description: 'Systems programming', applicants: 26 },
  { id: 'j12', title: 'Solutions Architect', company: 'Salesforce', salary: '17-29 LPA', skills: ['Java', 'Cloud'], cgpaMin: 8.3, departments: ['CSE'], deadline: '2026-03-18', description: 'Solution design', applicants: 32 },
  { id: 'j13', title: 'Research Engineer', company: 'DeepMind', salary: '20-30 LPA', skills: ['Python', 'PyTorch'], cgpaMin: 8.5, departments: ['CSE'], deadline: '2026-03-15', description: 'AI research', applicants: 22 },
  { id: 'j14', title: 'Network Engineer', company: 'Cisco', salary: '15-24 LPA', skills: ['Networking', 'Linux'], cgpaMin: 7.8, departments: ['ECE', 'CSE'], deadline: '2026-04-02', description: 'Network infrastructure', applicants: 16 },
  { id: 'j15', title: 'Embedded Systems Engineer', company: 'ARM', salary: '16-25 LPA', skills: ['C', 'Embedded'], cgpaMin: 8.0, departments: ['ECE'], deadline: '2026-03-28', description: 'Embedded design', applicants: 19 },
  { id: 'j16', title: 'Graphics Engineer', company: 'NVIDIA', salary: '17-27 LPA', skills: ['C++', 'GPU'], cgpaMin: 8.2, departments: ['CSE', 'ECE'], deadline: '2026-03-25', description: 'Graphics programming', applicants: 25 },
  { id: 'j17', title: 'Mechanical Design Engineer', company: 'Tesla', salary: '14-22 LPA', skills: ['CAD', 'MATLAB'], cgpaMin: 7.5, departments: ['Mechanical'], deadline: '2026-04-03', description: 'Mechanical design', applicants: 8 },
  { id: 'j18', title: 'Controls Engineer', company: 'Bosch', salary: '14-23 LPA', skills: ['MATLAB', 'Control Systems'], cgpaMin: 7.8, departments: ['Mechanical', 'ECE'], deadline: '2026-04-01', description: 'Control systems', applicants: 11 },
  { id: 'j19', title: 'Thermal Engineer', company: 'GE', salary: '15-24 LPA', skills: ['ANSYS', 'CFD'], cgpaMin: 8.0, departments: ['Mechanical'], deadline: '2026-03-30', description: 'Thermal analysis', applicants: 7 },
  { id: 'j20', title: 'Production Engineer', company: 'Hyundai', salary: '13-21 LPA', skills: ['Process Optimization', 'Six Sigma'], cgpaMin: 7.5, departments: ['Mechanical'], deadline: '2026-04-05', description: 'Production planning', applicants: 5 }
];

// 15 Companies
export const companies: Company[] = [
  { id: 'c1', name: 'Google', industry: 'Technology', alumni: 45, logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100' },
  { id: 'c2', name: 'Microsoft', industry: 'Technology', alumni: 38, logo: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=100' },
  { id: 'c3', name: 'Amazon', industry: 'E-commerce & Cloud', alumni: 52, logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100' },
  { id: 'c4', name: 'Meta', industry: 'Social Media', alumni: 28, logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100' },
  { id: 'c5', name: 'Apple', industry: 'Consumer Electronics', alumni: 31, logo: 'https://images.unsplash.com/photo-1621768216002-5ac171876625?w=100' },
  { id: 'c6', name: 'Netflix', industry: 'Streaming', alumni: 22, logo: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=100' },
  { id: 'c7', name: 'Tesla', industry: 'Automotive & Energy', alumni: 35, logo: 'https://images.unsplash.com/photo-1623365732417-49ae7ddfbf83?w=100' },
  { id: 'c8', name: 'IBM', industry: 'Enterprise IT', alumni: 48, logo: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=100' },
  { id: 'c9', name: 'Uber', industry: 'Ride-sharing & Logistics', alumni: 26, logo: 'https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?w=100' },
  { id: 'c10', name: 'Oracle', industry: 'Database & Enterprise', alumni: 40, logo: 'https://images.unsplash.com/photo-1516534775068-bb6c4e7b66b3?w=100' },
  { id: 'c11', name: 'Intel', industry: 'Semiconductors', alumni: 33, logo: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=100' },
  { id: 'c12', name: 'Cisco', industry: 'Networking', alumni: 29, logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=100' },
  { id: 'c13', name: 'Salesforce', industry: 'CRM & Cloud', alumni: 24, logo: 'https://images.unsplash.com/photo-1516534775068-bb6c4e7b66b3?w=100' },
  { id: 'c14', name: 'Bosch', industry: 'Automotive & Sensors', alumni: 19, logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
  { id: 'c15', name: 'GE', industry: 'Industrial & Energy', alumni: 42, logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=100' }
];

// 12 Leads
export const leads: Lead[] = [
  { id: 'l1', company: 'Google', status: 'active', score: 95 },
  { id: 'l2', company: 'Microsoft', status: 'responding', score: 88 },
  { id: 'l3', company: 'Amazon', status: 'active', score: 92 },
  { id: 'l4', company: 'Meta', status: 'contacted', score: 85 },
  { id: 'l5', company: 'Apple', status: 'active', score: 90 },
  { id: 'l6', company: 'Netflix', status: 'responding', score: 82 },
  { id: 'l7', company: 'Tesla', status: 'proposed', score: 78 },
  { id: 'l8', company: 'IBM', status: 'active', score: 87 },
  { id: 'l9', company: 'Uber', status: 'contacted', score: 81 },
  { id: 'l10', company: 'Oracle', status: 'responding', score: 84 },
  { id: 'l11', company: 'Intel', status: 'active', score: 89 },
  { id: 'l12', company: 'Cisco', status: 'proposed', score: 76 }
];

// 15 Alumni
export const alumni: Alumni[] = [
  { id: 'a1', name: 'Srinivasa Manikanta', company: 'Google', title: 'Senior Software Engineer', mentoring: true },
  { id: 'a2', name: 'Priya Sharma', company: 'Microsoft', title: 'Software Engineer', mentoring: true },
  { id: 'a3', name: 'Rishi Kumar', company: 'Amazon', title: 'Senior Dev Engineer', mentoring: false },
  { id: 'a4', name: 'Anjali Desai', company: 'Meta', title: 'Product Engineer', mentoring: true },
  { id: 'a5', name: 'Vikram Nair', company: 'Apple', title: 'iOS Developer', mentoring: false },
  { id: 'a6', name: 'Neha Kapoor', company: 'Netflix', title: 'Backend Engineer', mentoring: true },
  { id: 'a7', name: 'Arjun Singh', company: 'Tesla', title: 'Software Engineer', mentoring: true },
  { id: 'a8', name: 'Pooja Menon', company: 'IBM', title: 'Senior Analyst', mentoring: false },
  { id: 'a9', name: 'Karan Malhotra', company: 'Uber', title: 'Frontend Engineer', mentoring: true },
  { id: 'a10', name: 'Divya Chopra', company: 'Oracle', title: 'Database Administrator', mentoring: false },
  { id: 'a11', name: 'Sandeep Verma', company: 'Intel', title: 'Systems Engineer', mentoring: true },
  { id: 'a12', name: 'Isha Patel', company: 'Cisco', title: 'Network Engineer', mentoring: true },
  { id: 'a13', name: 'Rohan Gupta', company: 'Salesforce', title: 'Solutions Engineer', mentoring: false },
  { id: 'a14', name: 'Megha Singh', company: 'Bosch', title: 'Design Engineer', mentoring: true },
  { id: 'a15', name: 'Harsh Reddy', company: 'GE', title: 'Process Engineer', mentoring: false }
];

// Mock Interview Questions
export const mockInterviewQuestions = [
  {
    skill: 'React',
    questions: [
      'Explain the component lifecycle in React.',
      'What is the difference between state and props?',
      'How do you optimize React performance?',
      'What are React hooks and why were they introduced?',
      'Explain the Virtual DOM concept.'
    ]
  },
  {
    skill: 'JavaScript',
    questions: [
      'Explain closures in JavaScript.',
      'What is event delegation?',
      'Explain async/await vs Promises.',
      'What is the event loop in JavaScript?',
      'Explain prototypal inheritance.'
    ]
  },
  {
    skill: 'Python',
    questions: [
      'What is a decorator in Python?',
      'Explain list comprehension.',
      'What is the difference between a list and a tuple?',
      'Explain generators in Python.',
      'What are metaclasses?'
    ]
  }
];

// Mock Resume Customization Suggestions
export const resumeSuggestions = [
  {
    jobId: 'j1',
    suggestions: [
      { original: 'Built website', suggested: 'Developed responsive React web application, improving load time by 40%' },
      { original: 'Used JavaScript', suggested: 'Implemented advanced JavaScript ES6+ features, async/await, and optimization techniques' },
      { original: 'Fixed bugs', suggested: 'Debugged and optimized application performance, reducing critical issues by 60%' }
    ]
  },
  {
    jobId: 'j3',
    suggestions: [
      { original: 'Full stack project', suggested: 'Architected full-stack application using React, Node.js, and MongoDB for 10K+ users' },
      { original: 'Database design', suggested: 'Designed and optimized relational database schemas, improving query performance by 50%' },
      { original: 'Deployed app', suggested: 'Deployed application on AWS using Docker and CI/CD pipelines for zero-downtime updates' }
    ]
  }
];

// Mock Approvals
export const pendingApprovals = [
  {
    id: 'app1',
    type: 'EMAIL',
    action: 'Send outreach to Google HR',
    status: 'pending',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    draftContent: 'Dear Google HR Team...'
  },
  {
    id: 'app2',
    type: 'LEAD_MOVE',
    action: 'Move Microsoft to Active Partner',
    status: 'pending',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    expiresAt: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
    draftContent: 'Microsoft lead moving to active status'
  },
  {
    id: 'app3',
    type: 'NOTIFICATION',
    action: 'Send job update to eligible students',
    status: 'pending',
    createdAt: new Date(Date.now() - 30 * 60 * 1000),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    draftContent: 'New job posting from Google...'
  }
];

// Mock Agent Activity
export const agentActivity = [
  {
    id: 'act1',
    type: 'SCORE_COMPUTED',
    agent: 'Match Engine',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    student: 'Rajesh Kumar',
    job: 'Frontend Engineer at Google',
    score: 87,
    reasoning: 'Matched 3/4 required skills. CGPA 8.5 exceeds minimum 8.0. 1 relevant project found.'
  },
  {
    id: 'act2',
    type: 'RESUME_ANALYZED',
    agent: 'Resume Analyzer',
    timestamp: new Date(Date.now() - 20 * 60 * 1000),
    student: 'Priya Sharma',
    job: 'Backend Engineer at Microsoft',
    score: 92,
    reasoning: 'Strong Java and Spring Boot skills. Database experience. Good project portfolio.'
  },
  {
    id: 'act3',
    type: 'LEAD_PROPOSED',
    agent: 'Lead Generator',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    student: null,
    job: null,
    score: 0,
    reasoning: 'Proposed Google as lead. 45 alumni working there. 8 recent hires in last 6 months.'
  }
];
