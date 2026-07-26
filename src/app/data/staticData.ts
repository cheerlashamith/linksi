// Linksi Static Prototype Data - HOD / TPO / STUDENT
// All data is local, no API needed

export const studentStatic = {
  profile: {
    name: 'Aarav Sharma',
    roll: 'CS2021001',
    dept: 'Computer Science & Engineering',
    year: 'Final Year 2025',
    cgpa: 8.7,
    avatar: 'https://i.pravatar.cc/150?img=12',
    email: 'aarav.cs21@linksi.edu',
    phone: '+91 98765 43210',
    resumeScore: 82,
    skills: [
      { name: 'React.js', level: 90, verified: true },
      { name: 'Node.js', level: 85, verified: true },
      { name: 'Python', level: 80, verified: false },
      { name: 'SQL', level: 88, verified: true },
      { name: 'AWS', level: 75, verified: false },
      { name: 'TypeScript', level: 86, verified: true },
    ],
   linkedinVerified: true,
    inboxCount: 12,
  },
  stats: {
    applied: 24,
    shortlisted: 8,
    interviews: 5,
    offers: 2,
    profileViews: 156,
  },
  applications: [
    { id: 'app1', company: 'Google', role: 'SDE I', package: '32 LPA', status: 'Interview Scheduled', date: '2025-12-10', logo: 'G', match: 92, location: 'Bangalore', deadline: 'Dec 15' },
    { id: 'app2', company: 'Microsoft', role: 'Product Engineer', package: '28 LPA', status: 'Shortlisted', date: '2025-12-08', logo: 'M', match: 88, location: 'Hyderabad', deadline: 'Dec 18' },
    { id: 'app3', company: 'Goldman Sachs', role: 'Analyst', package: '26 LPA', status: 'Under Review', date: '2025-12-05', logo: 'GS', match: 76, location: 'Mumbai', deadline: 'Dec 20' },
    { id: 'app4', company: 'TCS Digital', role: 'Digital Engineer', package: '7 LPA', status: 'Offer Received', date: '2025-11-20', logo: 'T', match: 95, location: 'Pune', deadline: 'Closed' },
  ],
  jobs: [
    { id: 'j1', company: 'Amazon', role: 'SDE Intern + PPO', ctc: '29 LPA', location: 'Bangalore | Hybrid', type: 'Full-Time', eligible: true, applicants: 142, deadline: '2 days left', skills: ['DSA','System Design','AWS'], posted: '2h ago' },
    { id: 'j2', company: 'Flipkart', role: 'Frontend Engineer', ctc: '18 LPA', location: 'Bangalore', type: 'Full-Time', eligible: true, applicants: 89, deadline: '5 days left', skills: ['React','TypeScript'], posted: '5h ago' },
    { id: 'j3', company: 'Infosys', role: 'Power Programmer', ctc: '9.5 LPA', location: 'Mysore', type: 'Full-Time', eligible: false, reason: 'CGPA cutoff 9.0', applicants: 210, deadline: '1 day left', skills: ['Java','Spring'], posted: '1d ago' },
    { id: 'j4', company: 'Zomato', role: 'Product Analyst', ctc: '14 LPA', location: 'Gurgaon', type: 'Full-Time', eligible: true, applicants: 56, deadline: '7 days left', skills: ['SQL','Product Thinking'], posted: '1d ago' },
  ],
  interviews: [
    { id: 'i1', company: 'Google', round: 'Technical Round 2', date: 'Dec 12, 2025', time: '10:30 AM', mode: 'Virtual', link: 'meet.google.com/xyz', status: 'upcoming' },
    { id: 'i2', company: 'Microsoft', round: 'HR Discussion', date: 'Dec 14, 2025', time: '2:00 PM', mode: 'On-Campus', room: 'Placement Hall A', status: 'upcoming' },
  ],
  timeline: [
    { stage: 'Applied', done: true, date: 'Dec 1' },
    { stage: 'Resume Shortlisted', done: true, date: 'Dec 3' },
    { stage: 'Online Assessment', done: true, date: 'Dec 6' },
    { stage: 'Technical Interview', done: false, date: 'Dec 12' },
    { stage: 'HR Round', done: false, date: 'Dec 14' },
    { stage: 'Offer', done: false, date: '-' },
  ],
  alumni: [
    { name: 'Riya Singh', company: 'Google', role: 'SDE II', year: '2023', mentoring: true, linkedin: 'Connected' },
    { name: 'Kunal Mehta', company: 'Amazon', role: 'SDE I', year: '2024', mentoring: false, linkedin: 'Pending' },
  ],
};

export const tpoStatic = {
  overview: {
    totalStudents: 420,
    placed: 312,
    placementRate: 74.2,
    avgPackage: '9.2 LPA',
    highestPackage: '32 LPA',
    activeCompanies: 56,
    pendingApprovals: 18,
    upcomingDrives: 7,
  },
  drives: [
    { id: 'd1', company: 'Google', role: 'SDE', ctc: '32 LPA', date: 'Dec 12', eligible: 86, applied: 72, shortlisted: 18, status: 'Ongoing', type: 'Dream' },
    { id: 'd2', company: 'TCS', role: 'Ninja & Digital', ctc: '3.6-7 LPA', date: 'Dec 15', eligible: 340, applied: 298, shortlisted: 0, status: 'Applications Open', type: 'Mass' },
    { id: 'd3', company: 'Infosys', role: 'SP & DSE', ctc: '5-9.5 LPA', date: 'Dec 18', eligible: 280, applied: 120, shortlisted: 0, status: 'Scheduled', type: 'Regular' },
    { id: 'd4', company: 'Goldman Sachs', role: 'Analyst', ctc: '26 LPA', date: 'Dec 10', eligible: 45, applied: 42, shortlisted: 12, status: 'Interview', type: 'Dream' },
  ],
  students: [
    { id: 's1', name: 'Aarav Sharma', roll: 'CS2021001', cgpa: 8.7, branch: 'CSE', status: '2 Offers', offers: 2, skills: 'React, Node' },
    { id: 's2', name: 'Priya Nair', roll: 'CS2021034', cgpa: 9.2, branch: 'CSE', status: 'Placed - Google', offers: 1, skills: 'DSA, ML' },
    { id: 's3', name: 'Rohit Kumar', roll: 'EC2021012', cgpa: 7.8, branch: 'ECE', status: 'Not Placed', offers: 0, skills: 'Embedded' },
    { id: 's4', name: 'Ananya Patel', roll: 'EC2021008', cgpa: 9.1, branch: 'ECE', status: '1 Offer', offers: 1, skills: 'IoT' },
  ],
  companies: [
    { id: 'c1', name: 'Google', industry: 'Tech', tier: 'Dream', visits: 3, hires: 8, status: 'Active', logo: 'G' },
    { id: 'c2', name: 'Microsoft', industry: 'Tech', tier: 'Dream', visits: 2, hires: 12, status: 'Active', logo: 'M' },
    { id: 'c3', name: 'TCS', industry: 'IT Services', tier: 'Mass', visits: 5, hires: 120, status: 'Scheduled', logo: 'T' },
    { id: 'c4', name: 'Infosys', industry: 'IT Services', tier: 'Regular', visits: 4, hires: 85, status: 'Pending Approval', logo: 'I' },
  ],
  approvals: [
    { id: 'ap1', student: 'Aarav S', company: 'Google', role: 'SDE I', type: 'Offer Acceptance', date: 'Dec 9', priority: 'High' },
    { id: 'ap2', student: 'Rohit K', company: 'TCS', role: 'Ninja', type: 'Resume Verification', date: 'Dec 8', priority: 'Medium' },
    { id: 'ap3', company: 'StartupXYZ', role: 'Intern', type: 'Company Registration', date: 'Dec 7', priority: 'Low' },
  ],
  analytics: {
    branchWise: [
      { branch: 'CSE', rate: 89, avg: '12.4 LPA' },
      { branch: 'ECE', rate: 76, avg: '8.1 LPA' },
      { branch: 'Mechanical', rate: 62, avg: '6.2 LPA' },
      { branch: 'Civil', rate: 54, avg: '5.4 LPA' },
    ],
    monthlyPlacements: [
      { month: 'Aug', placed: 45 },
      { month: 'Sep', placed: 78 },
      { month: 'Oct', placed: 112 },
      { month: 'Nov', placed: 156 },
      { month: 'Dec', placed: 212 },
    ],
  },
  inbox: [
    { id: 'm1', from: 'Google Recruiter', subject: 'Interview slots for Dec 12 drive', time: '2h ago', unread: true },
    { id: 'm2', from: 'Dr. Kavya Reddy (HOD)', subject: 'CSE Dept placement report approval', time: '5h ago', unread: true },
    { id: 'm3', from: 'TCS Campus Team', subject: 'Pre-placement talk confirmation', time: '1d ago', unread: false },
  ],
};

export const hodStatic = {
  overview: {
    department: 'Computer Science & Engineering',
    totalStudents: 120,
    placed: 107,
    placementRate: 89.2,
    avgPackage: '12.4 LPA',
    highest: '32 LPA (Google)',
    pendingMentoring: 8,
    lowPerforming: 13,
    facultyAssigned: 12,
  },
  performance: {
    topPerformers: [
      { name: 'Priya Nair', roll: 'CS2021034', cgpa: 9.2, offers: 3, package: '32 LPA', status: 'Dream Placed' },
      { name: 'Aarav Sharma', roll: 'CS2021001', cgpa: 8.7, offers: 2, package: '28 LPA', status: '2 Offers' },
      { name: 'Karan Joshi', roll: 'CS2021022', cgpa: 9.0, offers: 2, package: '26 LPA', status: 'Placed' },
    ],
    atRisk: [
      { name: 'Rohit Kumar', roll: 'CS2021045', cgpa: 6.2, backlogs: 2, gap: 'Weak in DSA', mentor: 'Prof. Anil' },
      { name: 'Sneha Das', roll: 'CS2021056', cgpa: 6.8, backlogs: 1, gap: 'No projects', mentor: 'Prof. Sunita' },
      { name: 'Vikram Singh', roll: 'CS2021078', cgpa: 6.5, backlogs: 0, gap: 'Resume Score Low (42%)', mentor: 'Prof. Anil' },
    ],
    skillsGap: [
      { skill: 'System Design', weakCount: 34, priority: 'High' },
      { skill: 'DSA Advanced', weakCount: 28, priority: 'High' },
      { skill: 'Aptitude', weakCount: 19, priority: 'Medium' },
    ],
  },
  approvals: [
    { id: 'h1', type: 'Internship NOC', student: 'Aarav S', company: 'Amazon', date: 'Dec 9', status: 'Pending' },
    { id: 'h2', type: 'Placement Drive Comp Off', student: 'All CSE', company: 'Google Drive', date: 'Dec 12', status: 'Pending' },
    { id: 'h3', type: 'Backlog Concession', student: 'Rohit K', company: 'N/A', date: 'Dec 8', status: 'Approved' },
  ],
  circulars: [
    { id: 'ci1', title: 'Google Drive - 12 Dec - Mandatory Prep Session', date: 'Dec 9', audience: 'All Final Year CSE', priority: 'High' },
    { id: 'ci2', title: 'Remedial DSA Classes - Starts 10 Dec', date: 'Dec 8', audience: 'At-Risk Students', priority: 'Medium' },
    { id: 'ci3', title: 'Linksi Profile Verification Deadline - 15 Dec', date: 'Dec 7', audience: 'All CSE', priority: 'High' },
  ],
  faculty: [
    { name: 'Prof. Anil Kumar', assigned: 10, placed: 8, pending: 2 },
    { name: 'Prof. Sunita Rao', assigned: 12, placed: 11, pending: 1 },
    { name: 'Prof. David John', assigned: 15, placed: 14, pending: 1 },
  ],
  insights: {
    aiPrediction: 'Based on current trajectory, CSE will achieve 94% placement by Jan 15. Recommend focusing remedial classes on System Design - 28% students showing weakness.',
    deptComparison: [
      { dept: 'CSE', rate: 89.2 },
      { dept: 'ECE', rate: 76.4 },
      { dept: 'ME', rate: 62.1 },
      { dept: 'Civil', rate: 54.3 },
    ],
  },
};
