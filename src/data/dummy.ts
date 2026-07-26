// Comprehensive dummy data for LinkSi Skylynx
import { v4 as uuidv4 } from 'crypto';

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  department: 'CSE' | 'ECE' | 'Mech' | 'Civil';
  cgpa: number;
  graduationYear: number;
  avatar?: string;
  profileCompletion: number;
  verifiedSkills: string[];
  unverifiedSkills: string[];
  applications: Application[];
  achievements: string[];
  resumeCount: number;
  placementStatus: 'SEEKING' | 'INTERVIEWING' | 'PLACED' | 'OPTED_OUT';
}

export interface Application {
  jobId: string;
  applicationDate: string;
  status: 'applied' | 'shortlisted' | 'interviewed' | 'offered' | 'rejected';
  score: number;
  interviewScheduled?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyId: string;
  requiredSkills: string[];
  optionalSkills: string[];
  cgpaMinimum: number;
  eligibleDepartments: string[];
  salary: { min: number; max: number };
  deadline: string;
  description: string;
  location: string;
  remote: boolean;
  applications: number;
  shortlisted: number;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  size: 'SMALL' | 'MEDIUM' | 'LARGE' | 'ENTERPRISE';
  location: string;
  website: string;
  alumni: number;
  recentHires: number;
  relationshipScore: number;
  lastContact?: string;
  hrContacts: number;
}

export interface Alumni {
  id: string;
  name: string;
  company: string;
  role: string;
  department: string;
  graduationYear: number;
  bio: string;
  skills: string[];
  isMentoring: boolean;
  rating: number;
  mentees: number;
}

export interface Lead {
  id: string;
  company: string;
  status: 'proposed' | 'contacted' | 'responding' | 'active' | 'dormant';
  alumniCount: number;
  recentHires: number;
  score: number;
  reason: string;
}

// ============ STUDENTS DATA ============
export const studentsData: Student[] = [
  {
    id: 's1',
    name: 'Aarav Sharma',
    rollNumber: 'CSE21001',
    email: 'aarav.sharma@student.edu',
    department: 'CSE',
    cgpa: 8.7,
    graduationYear: 2024,
    profileCompletion: 92,
    verifiedSkills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    unverifiedSkills: ['Python', 'Machine Learning', 'AWS'],
    applications: [
      { jobId: 'j1', applicationDate: '2024-01-15', status: 'offered', score: 92, interviewScheduled: '2024-02-01' },
      { jobId: 'j2', applicationDate: '2024-01-16', status: 'shortlisted', score: 87 },
      { jobId: 'j3', applicationDate: '2024-01-18', status: 'applied', score: 78 },
      { jobId: 'j5', applicationDate: '2024-01-20', status: 'interviewed', score: 85, interviewScheduled: '2024-02-05' },
    ],
    achievements: ['First Application', '100% Profile', 'Skill Champion: JavaScript'],
    resumeCount: 3,
    placementStatus: 'PLACED',
  },
  {
    id: 's2',
    name: 'Priya Patel',
    rollNumber: 'CSE21002',
    email: 'priya.patel@student.edu',
    department: 'CSE',
    cgpa: 8.9,
    graduationYear: 2024,
    profileCompletion: 88,
    verifiedSkills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
    unverifiedSkills: ['Kubernetes', 'TensorFlow', 'GCP'],
    applications: [
      { jobId: 'j1', applicationDate: '2024-01-10', status: 'shortlisted', score: 94 },
      { jobId: 'j4', applicationDate: '2024-01-12', status: 'interviewed', score: 89, interviewScheduled: '2024-02-03' },
      { jobId: 'j6', applicationDate: '2024-01-19', status: 'applied', score: 82 },
    ],
    achievements: ['100% Profile'],
    resumeCount: 2,
    placementStatus: 'INTERVIEWING',
  },
  {
    id: 's3',
    name: 'Rajesh Kumar',
    rollNumber: 'CSE21003',
    email: 'rajesh.kumar@student.edu',
    department: 'CSE',
    cgpa: 7.8,
    graduationYear: 2024,
    profileCompletion: 75,
    verifiedSkills: ['Java', 'Spring Boot', 'MySQL'],
    unverifiedSkills: ['Microservices', 'Kafka', 'AWS'],
    applications: [
      { jobId: 'j2', applicationDate: '2024-01-14', status: 'applied', score: 81 },
      { jobId: 'j7', applicationDate: '2024-01-21', status: 'applied', score: 76 },
    ],
    achievements: [],
    resumeCount: 1,
    placementStatus: 'SEEKING',
  },
  {
    id: 's4',
    name: 'Neha Singh',
    rollNumber: 'CSE21004',
    email: 'neha.singh@student.edu',
    department: 'CSE',
    cgpa: 9.1,
    graduationYear: 2024,
    profileCompletion: 95,
    verifiedSkills: ['C++', 'Data Structures', 'Algorithms', 'Competitive Programming'],
    unverifiedSkills: ['Machine Learning', 'PyTorch', 'Cloud'],
    applications: [
      { jobId: 'j1', applicationDate: '2024-01-11', status: 'offered', score: 96, interviewScheduled: '2024-02-02' },
      { jobId: 'j3', applicationDate: '2024-01-17', status: 'shortlisted', score: 91 },
      { jobId: 'j4', applicationDate: '2024-01-19', status: 'shortlisted', score: 88 },
    ],
    achievements: ['100% Profile', 'Skill Champion: Algorithms', 'First Offer'],
    resumeCount: 4,
    placementStatus: 'PLACED',
  },
  {
    id: 's5',
    name: 'Arjun Verma',
    rollNumber: 'ECE21001',
    email: 'arjun.verma@student.edu',
    department: 'ECE',
    cgpa: 8.2,
    graduationYear: 2024,
    profileCompletion: 82,
    verifiedSkills: ['Embedded Systems', 'C', 'FPGA', 'ARM'],
    unverifiedSkills: ['IoT', 'Real-time OS', 'Signal Processing'],
    applications: [
      { jobId: 'j8', applicationDate: '2024-01-13', status: 'applied', score: 84 },
      { jobId: 'j9', applicationDate: '2024-01-20', status: 'applied', score: 79 },
    ],
    achievements: [],
    resumeCount: 2,
    placementStatus: 'SEEKING',
  },
  {
    id: 's6',
    name: 'Divya Nair',
    rollNumber: 'CSE21005',
    email: 'divya.nair@student.edu',
    department: 'CSE',
    cgpa: 8.5,
    graduationYear: 2024,
    profileCompletion: 90,
    verifiedSkills: ['JavaScript', 'React', 'CSS', 'Figma'],
    unverifiedSkills: ['Vue.js', 'Tailwind', 'Next.js'],
    applications: [
      { jobId: 'j2', applicationDate: '2024-01-15', status: 'shortlisted', score: 86 },
      { jobId: 'j5', applicationDate: '2024-01-18', status: 'interviewed', score: 83, interviewScheduled: '2024-02-04' },
      { jobId: 'j10', applicationDate: '2024-01-22', status: 'applied', score: 80 },
    ],
    achievements: [],
    resumeCount: 3,
    placementStatus: 'INTERVIEWING',
  },
];

// ============ JOBS DATA ============
export const jobsData: Job[] = [
  {
    id: 'j1',
    title: 'Senior Frontend Engineer',
    company: 'Google',
    companyId: 'c1',
    requiredSkills: ['React', 'TypeScript', 'CSS', 'Web Performance'],
    optionalSkills: ['Next.js', 'GraphQL', 'Testing'],
    cgpaMinimum: 7.5,
    eligibleDepartments: ['CSE'],
    salary: { min: 25, max: 45 },
    deadline: '2024-02-15',
    description: 'Join our team to build world-class web experiences. We are looking for experienced engineers with strong fundamentals.',
    location: 'Bangalore, India',
    remote: true,
    applications: 142,
    shortlisted: 18,
  },
  {
    id: 'j2',
    title: 'Full Stack Developer',
    company: 'Amazon',
    companyId: 'c2',
    requiredSkills: ['Node.js', 'React', 'AWS', 'MySQL'],
    optionalSkills: ['Docker', 'Kubernetes', 'GraphQL'],
    cgpaMinimum: 7.0,
    eligibleDepartments: ['CSE'],
    salary: { min: 20, max: 35 },
    deadline: '2024-02-20',
    description: 'Build scalable systems that serve millions. Work with cutting-edge technologies in a fast-paced environment.',
    location: 'Bangalore, India',
    remote: false,
    applications: 196,
    shortlisted: 24,
  },
  {
    id: 'j3',
    title: 'Data Science Engineer',
    company: 'Microsoft',
    companyId: 'c3',
    requiredSkills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
    optionalSkills: ['TensorFlow', 'PyTorch', 'Spark'],
    cgpaMinimum: 7.8,
    eligibleDepartments: ['CSE'],
    salary: { min: 22, max: 40 },
    deadline: '2024-02-25',
    description: 'Leverage data to drive business decisions. Work on real-world ML problems at scale.',
    location: 'Hyderabad, India',
    remote: false,
    applications: 87,
    shortlisted: 12,
  },
  {
    id: 'j4',
    title: 'Backend Engineer (Java)',
    company: 'Flipkart',
    companyId: 'c4',
    requiredSkills: ['Java', 'Spring Boot', 'Microservices', 'MySQL'],
    optionalSkills: ['Kafka', 'Redis', 'Docker'],
    cgpaMinimum: 7.2,
    eligibleDepartments: ['CSE'],
    salary: { min: 18, max: 32 },
    deadline: '2024-02-18',
    description: 'Build reliable, scalable backend systems for India\'s largest e-commerce platform.',
    location: 'Bangalore, India',
    remote: true,
    applications: 123,
    shortlisted: 16,
  },
  {
    id: 'j5',
    title: 'DevOps Engineer',
    company: 'Accenture',
    companyId: 'c5',
    requiredSkills: ['Docker', 'Kubernetes', 'CI/CD', 'Linux'],
    optionalSkills: ['Terraform', 'Ansible', 'Jenkins'],
    cgpaMinimum: 7.0,
    eligibleDepartments: ['CSE'],
    salary: { min: 15, max: 28 },
    deadline: '2024-02-22',
    description: 'Ensure our infrastructure is robust and scalable. Lead DevOps initiatives.',
    location: 'Multiple locations',
    remote: true,
    applications: 98,
    shortlisted: 14,
  },
  {
    id: 'j6',
    title: 'QA Automation Engineer',
    company: 'TCS',
    companyId: 'c6',
    requiredSkills: ['Selenium', 'Python', 'Testing Frameworks', 'CI/CD'],
    optionalSkills: ['Appium', 'Cucumber', 'Jenkins'],
    cgpaMinimum: 6.8,
    eligibleDepartments: ['CSE'],
    salary: { min: 12, max: 24 },
    deadline: '2024-02-28',
    description: 'Ensure quality at scale. Work on automation testing for global clients.',
    location: 'Pune, India',
    remote: false,
    applications: 154,
    shortlisted: 22,
  },
  {
    id: 'j7',
    title: 'Junior Software Developer',
    company: 'Cognizant',
    companyId: 'c7',
    requiredSkills: ['Java', 'OOP', 'SQL'],
    optionalSkills: ['Spring', 'Angular', 'Agile'],
    cgpaMinimum: 6.5,
    eligibleDepartments: ['CSE'],
    salary: { min: 10, max: 18 },
    deadline: '2024-03-05',
    description: 'Start your career with a global IT leader. Learn, grow, and build solutions.',
    location: 'Hyderabad, India',
    remote: false,
    applications: 287,
    shortlisted: 35,
  },
  {
    id: 'j8',
    title: 'Embedded Systems Engineer',
    company: 'STMicroelectronics',
    companyId: 'c8',
    requiredSkills: ['C', 'Embedded Systems', 'FPGA', 'ARM'],
    optionalSkills: ['Real-time OS', 'Assembly', 'Signal Processing'],
    cgpaMinimum: 7.5,
    eligibleDepartments: ['ECE', 'Mech'],
    salary: { min: 18, max: 32 },
    deadline: '2024-02-20',
    description: 'Design next-gen embedded solutions. Work with cutting-edge hardware technologies.',
    location: 'Bangalore, India',
    remote: false,
    applications: 45,
    shortlisted: 8,
  },
  {
    id: 'j9',
    title: 'IoT Developer',
    company: 'HARMAN',
    companyId: 'c9',
    requiredSkills: ['IoT', 'Embedded C', 'MQTT', 'Sensors'],
    optionalSkills: ['TinyML', 'BLE', 'Edge Computing'],
    cgpaMinimum: 7.0,
    eligibleDepartments: ['ECE'],
    salary: { min: 16, max: 28 },
    deadline: '2024-02-25',
    description: 'Build intelligent IoT devices. Connect the world through smart solutions.',
    location: 'Bangalore, India',
    remote: true,
    applications: 38,
    shortlisted: 6,
  },
  {
    id: 'j10',
    title: 'UI/UX Designer (Frontend)',
    company: 'Zoho',
    companyId: 'c10',
    requiredSkills: ['React', 'CSS', 'Design Patterns', 'User Research'],
    optionalSkills: ['Figma', 'Animation', 'Accessibility'],
    cgpaMinimum: 6.8,
    eligibleDepartments: ['CSE'],
    salary: { min: 14, max: 26 },
    deadline: '2024-02-20',
    description: 'Create beautiful, intuitive user experiences for millions of users worldwide.',
    location: 'Chennai, India',
    remote: true,
    applications: 112,
    shortlisted: 18,
  },
];

// ============ COMPANIES DATA ============
export const companiesData: Company[] = [
  {
    id: 'c1',
    name: 'Google',
    industry: 'Technology',
    size: 'ENTERPRISE',
    location: 'Bangalore',
    website: 'google.com',
    alumni: 28,
    recentHires: 6,
    relationshipScore: 95,
    lastContact: '2024-01-20',
    hrContacts: 3,
  },
  {
    id: 'c2',
    name: 'Amazon',
    industry: 'Technology/E-commerce',
    size: 'ENTERPRISE',
    location: 'Bangalore',
    website: 'amazon.in',
    alumni: 35,
    recentHires: 8,
    relationshipScore: 92,
    lastContact: '2024-01-18',
    hrContacts: 4,
  },
  {
    id: 'c3',
    name: 'Microsoft',
    industry: 'Technology',
    size: 'ENTERPRISE',
    location: 'Hyderabad',
    website: 'microsoft.com',
    alumni: 22,
    recentHires: 5,
    relationshipScore: 88,
    lastContact: '2024-01-15',
    hrContacts: 2,
  },
  {
    id: 'c4',
    name: 'Flipkart',
    industry: 'E-commerce',
    size: 'LARGE',
    location: 'Bangalore',
    website: 'flipkart.com',
    alumni: 18,
    recentHires: 12,
    relationshipScore: 90,
    lastContact: '2024-01-22',
    hrContacts: 3,
  },
  {
    id: 'c5',
    name: 'Accenture',
    industry: 'IT Consulting',
    size: 'ENTERPRISE',
    location: 'Mumbai',
    website: 'accenture.com',
    alumni: 42,
    recentHires: 15,
    relationshipScore: 85,
    lastContact: '2024-01-10',
    hrContacts: 5,
  },
  {
    id: 'c6',
    name: 'TCS',
    industry: 'IT Services',
    size: 'ENTERPRISE',
    location: 'Pune',
    website: 'tcs.com',
    alumni: 56,
    recentHires: 20,
    relationshipScore: 82,
    lastContact: '2024-01-16',
    hrContacts: 6,
  },
  {
    id: 'c7',
    name: 'Cognizant',
    industry: 'IT Consulting',
    size: 'ENTERPRISE',
    location: 'Hyderabad',
    website: 'cognizant.com',
    alumni: 38,
    recentHires: 18,
    relationshipScore: 80,
    lastContact: '2024-01-12',
    hrContacts: 4,
  },
  {
    id: 'c8',
    name: 'STMicroelectronics',
    industry: 'Semiconductors',
    size: 'LARGE',
    location: 'Bangalore',
    website: 'st.com',
    alumni: 12,
    recentHires: 3,
    relationshipScore: 75,
    lastContact: '2024-01-08',
    hrContacts: 2,
  },
  {
    id: 'c9',
    name: 'HARMAN',
    industry: 'Audio/IoT',
    size: 'MEDIUM',
    location: 'Bangalore',
    website: 'harman.com',
    alumni: 8,
    recentHires: 2,
    relationshipScore: 70,
    hrContacts: 1,
  },
  {
    id: 'c10',
    name: 'Zoho',
    industry: 'SaaS',
    size: 'LARGE',
    location: 'Chennai',
    website: 'zoho.com',
    alumni: 15,
    recentHires: 4,
    relationshipScore: 78,
    lastContact: '2024-01-19',
    hrContacts: 2,
  },
];

// ============ ALUMNI DATA ============
export const alumniData: Alumni[] = [
  {
    id: 'a1',
    name: 'Vikram Malhotra',
    company: 'Google',
    role: 'Senior Engineer',
    department: 'CSE',
    graduationYear: 2018,
    bio: 'Leading the Mobile Platform team at Google. 6+ years of experience.',
    skills: ['Android', 'Kotlin', 'System Design', 'Leadership'],
    isMentoring: true,
    rating: 4.8,
    mentees: 12,
  },
  {
    id: 'a2',
    name: 'Anjali Gupta',
    company: 'Microsoft',
    role: 'Product Manager',
    department: 'CSE',
    graduationYear: 2019,
    bio: 'Managing cloud infrastructure products. Passionate about career growth.',
    skills: ['Product Strategy', 'Cloud', 'Leadership', 'Data Analysis'],
    isMentoring: true,
    rating: 4.9,
    mentees: 8,
  },
  {
    id: 'a3',
    name: 'Rohan Desai',
    company: 'Amazon',
    role: 'Principal Engineer',
    department: 'CSE',
    graduationYear: 2017,
    bio: 'Working on large-scale distributed systems. Love helping juniors navigate tech.',
    skills: ['Distributed Systems', 'AWS', 'Scalability', 'Java'],
    isMentoring: true,
    rating: 4.7,
    mentees: 15,
  },
  {
    id: 'a4',
    name: 'Priya Sharma',
    company: 'Flipkart',
    role: 'Engineering Lead',
    department: 'CSE',
    graduationYear: 2019,
    bio: 'Leading payments platform team. Interested in startups and tech innovation.',
    skills: ['Backend', 'Payments', 'Team Leadership', 'Python'],
    isMentoring: true,
    rating: 4.6,
    mentees: 10,
  },
  {
    id: 'a5',
    name: 'Aditya Singh',
    company: 'Zoho',
    role: 'Architect',
    department: 'CSE',
    graduationYear: 2018,
    bio: 'Designing next-gen products at Zoho. Always open for mentoring conversations.',
    skills: ['Architecture', 'Full Stack', 'SaaS', 'NodeJS'],
    isMentoring: true,
    rating: 4.5,
    mentees: 6,
  },
  {
    id: 'a6',
    name: 'Deepak Nayar',
    company: 'Google',
    role: 'Software Engineer',
    department: 'CSE',
    graduationYear: 2020,
    bio: 'Recently joined Google. Transitioning into mentoring as I grow.',
    skills: ['Go', 'Python', 'Databases', 'Learning'],
    isMentoring: false,
    rating: 4.3,
    mentees: 0,
  },
];

// ============ LEADS DATA ============
export const leadsData: Lead[] = [
  {
    id: 'lead1',
    company: 'Stripe',
    status: 'proposed',
    alumniCount: 2,
    recentHires: 0,
    score: 78,
    reason: 'Tech talent pool match + 2 strong alumni network',
  },
  {
    id: 'lead2',
    company: 'Netflix',
    status: 'proposed',
    alumniCount: 1,
    recentHires: 0,
    score: 72,
    reason: 'Strong engineering culture match',
  },
  {
    id: 'lead3',
    company: 'Uber',
    status: 'contacted',
    alumniCount: 3,
    recentHires: 1,
    score: 85,
    reason: 'Multiple alumni actively hiring',
  },
  {
    id: 'lead4',
    company: 'Swiggy',
    status: 'responding',
    alumniCount: 8,
    recentHires: 3,
    score: 88,
    reason: 'Strong campus presence + active hiring',
  },
  {
    id: 'lead5',
    company: 'Byju\'s',
    status: 'active',
    alumniCount: 5,
    recentHires: 4,
    score: 82,
    reason: 'Consistent hiring partner',
  },
  {
    id: 'lead6',
    company: 'Razorpay',
    status: 'proposed',
    alumniCount: 1,
    recentHires: 0,
    score: 75,
    reason: 'Fintech talent alignment',
  },
];

// ============ HELPER FUNCTIONS ============
export function getStudentById(id: string): Student | undefined {
  return studentsData.find(s => s.id === id);
}

export function getJobById(id: string): Job | undefined {
  return jobsData.find(j => j.id === id);
}

export function getCompanyById(id: string): Company | undefined {
  return companiesData.find(c => c.id === id);
}

export function calculateMatchScore(student: Student, job: Job): number {
  const skillsMatch = (student.verifiedSkills.filter(s => job.requiredSkills.includes(s)).length / job.requiredSkills.length) * 40;
  const cgpaScore = (student.cgpa >= job.cgpaMinimum ? 25 : Math.max(0, (student.cgpa / job.cgpaMinimum) * 25));
  const deptScore = job.eligibleDepartments.includes(student.department) ? 25 : 10;
  const projectScore = student.resumeCount >= 2 ? 10 : (student.resumeCount * 5);
  
  return Math.min(100, Math.round(skillsMatch + cgpaScore + deptScore + projectScore));
}

export function getMatchScoreColor(score: number): string {
  if (score >= 80) return '#22c55e'; // green
  if (score >= 60) return '#f59e0b'; // amber
  return '#ef4444'; // red
}
