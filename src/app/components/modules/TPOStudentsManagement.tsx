import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Search,
  Filter,
  Download,
  Star,
  TrendingUp,
  Award,
  Briefcase,
  FileText,
  Target,
  CheckCircle,
  Clock,
  AlertCircle,
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Calendar,
  GraduationCap,
  BarChart3,
  Activity,
  Zap,
  Eye,
  Send,
  BookOpen,
  Code,
  Gauge
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface Student {
  id: string;
  name: string;
  avatar: string;
  rollNumber: string;
  department: string;
  batch: string;
  cgpa: number;
  email: string;
  phone: string;
  linkedin: string;
  location: string;
  skills: string[];
  
  // Placement Analytics
  applicationsSubmitted: number;
  interviewsAttended: number;
  offersReceived: number;
  resumeScore: number;
  profileCompleteness: number;
  placementStatus: 'placed' | 'in-progress' | 'not-started' | 'on-hold';
  
  // Activity Metrics
  lastActive: string;
  skillsAssessmentScore: number;
  companiesAppliedTo: string[];
  preferredRoles: string[];
  expectedPackage: string;
  
  // Performance
  interviewSuccessRate: number;
  responseTime: string;
  participationScore: number;
}

// Mock Student Data
const studentsData: Student[] = [
  {
    id: '1',
    name: 'Rahul Verma',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    rollNumber: 'CS2024001',
    department: 'Computer Science',
    batch: '2024',
    cgpa: 8.9,
    email: 'rahul.verma@university.edu',
    phone: '+91 98765 00001',
    linkedin: 'linkedin.com/in/rahulverma',
    location: 'Bangalore, India',
    skills: ['React', 'Node.js', 'Python', 'MongoDB', 'AWS'],
    applicationsSubmitted: 15,
    interviewsAttended: 8,
    offersReceived: 2,
    resumeScore: 92,
    profileCompleteness: 100,
    placementStatus: 'placed',
    lastActive: '2 hours ago',
    skillsAssessmentScore: 88,
    companiesAppliedTo: ['Google', 'Microsoft', 'Amazon', 'Meta'],
    preferredRoles: ['Full Stack Developer', 'Software Engineer'],
    expectedPackage: '₹18-22 LPA',
    interviewSuccessRate: 75,
    responseTime: 'Fast',
    participationScore: 95
  },
  {
    id: '2',
    name: 'Priya Singh',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    rollNumber: 'CS2024002',
    department: 'Computer Science',
    batch: '2024',
    cgpa: 9.2,
    email: 'priya.singh@university.edu',
    phone: '+91 98765 00002',
    linkedin: 'linkedin.com/in/priyasingh',
    location: 'Mumbai, India',
    skills: ['Machine Learning', 'Python', 'TensorFlow', 'Data Analysis'],
    applicationsSubmitted: 12,
    interviewsAttended: 10,
    offersReceived: 3,
    resumeScore: 95,
    profileCompleteness: 100,
    placementStatus: 'placed',
    lastActive: '1 hour ago',
    skillsAssessmentScore: 94,
    companiesAppliedTo: ['Google', 'Amazon', 'Microsoft'],
    preferredRoles: ['Data Scientist', 'ML Engineer'],
    expectedPackage: '₹20-25 LPA',
    interviewSuccessRate: 83,
    responseTime: 'Fast',
    participationScore: 98
  },
  {
    id: '3',
    name: 'Arjun Patel',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    rollNumber: 'CS2024003',
    department: 'Computer Science',
    batch: '2024',
    cgpa: 8.5,
    email: 'arjun.patel@university.edu',
    phone: '+91 98765 00003',
    linkedin: 'linkedin.com/in/arjunpatel',
    location: 'Pune, India',
    skills: ['Java', 'Spring Boot', 'Microservices', 'Docker'],
    applicationsSubmitted: 18,
    interviewsAttended: 6,
    offersReceived: 1,
    resumeScore: 85,
    profileCompleteness: 95,
    placementStatus: 'in-progress',
    lastActive: '5 hours ago',
    skillsAssessmentScore: 82,
    companiesAppliedTo: ['Amazon', 'Flipkart', 'Walmart', 'Oracle'],
    preferredRoles: ['Backend Developer', 'Java Developer'],
    expectedPackage: '₹15-18 LPA',
    interviewSuccessRate: 67,
    responseTime: 'Moderate',
    participationScore: 88
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150',
    rollNumber: 'CS2024004',
    department: 'Computer Science',
    batch: '2024',
    cgpa: 8.7,
    email: 'sneha.reddy@university.edu',
    phone: '+91 98765 00004',
    linkedin: 'linkedin.com/in/snehareddy',
    location: 'Hyderabad, India',
    skills: ['React', 'TypeScript', 'CSS', 'UI/UX'],
    applicationsSubmitted: 10,
    interviewsAttended: 7,
    offersReceived: 1,
    resumeScore: 88,
    profileCompleteness: 98,
    placementStatus: 'in-progress',
    lastActive: '3 hours ago',
    skillsAssessmentScore: 86,
    companiesAppliedTo: ['Meta', 'Adobe', 'Atlassian'],
    preferredRoles: ['Frontend Developer', 'UI Engineer'],
    expectedPackage: '₹16-20 LPA',
    interviewSuccessRate: 71,
    responseTime: 'Fast',
    participationScore: 91
  },
  {
    id: '5',
    name: 'Vikram Kumar',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150',
    rollNumber: 'CS2024005',
    department: 'Computer Science',
    batch: '2024',
    cgpa: 7.8,
    email: 'vikram.kumar@university.edu',
    phone: '+91 98765 00005',
    linkedin: 'linkedin.com/in/vikramkumar',
    location: 'Delhi, India',
    skills: ['JavaScript', 'React', 'Node.js'],
    applicationsSubmitted: 8,
    interviewsAttended: 4,
    offersReceived: 0,
    resumeScore: 75,
    profileCompleteness: 85,
    placementStatus: 'in-progress',
    lastActive: '1 day ago',
    skillsAssessmentScore: 76,
    companiesAppliedTo: ['TCS', 'Infosys', 'Wipro'],
    preferredRoles: ['Software Developer', 'Web Developer'],
    expectedPackage: '₹10-14 LPA',
    interviewSuccessRate: 50,
    responseTime: 'Slow',
    participationScore: 72
  },
  {
    id: '6',
    name: 'Ananya Iyer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    rollNumber: 'CS2024006',
    department: 'Computer Science',
    batch: '2024',
    cgpa: 9.0,
    email: 'ananya.iyer@university.edu',
    phone: '+91 98765 00006',
    linkedin: 'linkedin.com/in/ananyaiyer',
    location: 'Chennai, India',
    skills: ['iOS', 'Swift', 'React Native', 'Flutter'],
    applicationsSubmitted: 14,
    interviewsAttended: 9,
    offersReceived: 2,
    resumeScore: 90,
    profileCompleteness: 100,
    placementStatus: 'placed',
    lastActive: '4 hours ago',
    skillsAssessmentScore: 89,
    companiesAppliedTo: ['Apple', 'Google', 'Microsoft'],
    preferredRoles: ['iOS Developer', 'Mobile Developer'],
    expectedPackage: '₹18-22 LPA',
    interviewSuccessRate: 78,
    responseTime: 'Fast',
    participationScore: 93
  },
  {
    id: '7',
    name: 'Karthik Menon',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    rollNumber: 'CS2024007',
    department: 'Computer Science',
    batch: '2024',
    cgpa: 8.3,
    email: 'karthik.menon@university.edu',
    phone: '+91 98765 00007',
    linkedin: 'linkedin.com/in/karthikmenon',
    location: 'Bangalore, India',
    skills: ['DevOps', 'Kubernetes', 'Docker', 'AWS', 'CI/CD'],
    applicationsSubmitted: 11,
    interviewsAttended: 5,
    offersReceived: 1,
    resumeScore: 84,
    profileCompleteness: 92,
    placementStatus: 'in-progress',
    lastActive: '6 hours ago',
    skillsAssessmentScore: 81,
    companiesAppliedTo: ['Amazon', 'Microsoft', 'Adobe'],
    preferredRoles: ['DevOps Engineer', 'Cloud Engineer'],
    expectedPackage: '₹14-18 LPA',
    interviewSuccessRate: 64,
    responseTime: 'Moderate',
    participationScore: 85
  },
  {
    id: '8',
    name: 'Divya Nair',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    rollNumber: 'CS2024008',
    department: 'Computer Science',
    batch: '2024',
    cgpa: 7.5,
    email: 'divya.nair@university.edu',
    phone: '+91 98765 00008',
    linkedin: 'linkedin.com/in/divyanair',
    location: 'Kochi, India',
    skills: ['Python', 'Django', 'PostgreSQL'],
    applicationsSubmitted: 6,
    interviewsAttended: 3,
    offersReceived: 0,
    resumeScore: 70,
    profileCompleteness: 78,
    placementStatus: 'not-started',
    lastActive: '3 days ago',
    skillsAssessmentScore: 68,
    companiesAppliedTo: ['Zoho', 'Freshworks'],
    preferredRoles: ['Backend Developer', 'Python Developer'],
    expectedPackage: '₹8-12 LPA',
    interviewSuccessRate: 33,
    responseTime: 'Slow',
    participationScore: 58
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'placed':
      return 'bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]';
    case 'in-progress':
      return 'bg-[rgb(var(--color-info-light))] text-[rgb(var(--color-info))]';
    case 'not-started':
      return 'bg-[rgb(var(--color-warning-light))] text-[rgb(var(--color-warning))]';
    case 'on-hold':
      return 'bg-[rgb(var(--color-border-subtle))] text-[rgb(var(--color-text-tertiary))]';
    default:
      return 'bg-[rgb(var(--color-border-subtle))] text-[rgb(var(--color-text-tertiary))]';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'placed':
      return 'Placed';
    case 'in-progress':
      return 'In Progress';
    case 'not-started':
      return 'Not Started';
    case 'on-hold':
      return 'On Hold';
    default:
      return status;
  }
};

const getScoreColor = (score: number) => {
  if (score >= 90) return 'text-[rgb(var(--color-success))]';
  if (score >= 75) return 'text-[rgb(var(--color-info))]';
  if (score >= 60) return 'text-[rgb(var(--color-warning))]';
  return 'text-[rgb(var(--color-error))]';
};

export const TPOStudentsManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filteredStudents = studentsData.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || student.placementStatus === selectedStatus;
    const matchesDepartment = selectedDepartment === 'all' || student.department === selectedDepartment;
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  // Calculate stats
  const totalStudents = studentsData.length;
  const placedStudents = studentsData.filter(s => s.placementStatus === 'placed').length;
  const activeStudents = studentsData.filter(s => s.placementStatus === 'in-progress').length;
  const avgResumeScore = Math.round(studentsData.reduce((sum, s) => sum + s.resumeScore, 0) / totalStudents);
  const avgParticipation = Math.round(studentsData.reduce((sum, s) => sum + s.participationScore, 0) / totalStudents);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">
          Students Management
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Track student participation, analytics, and placement progress
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Students</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">1,247</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Enrolled in college</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-primary-light))]">
              <Users className="w-6 h-6 text-[rgb(var(--color-primary))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Platform Registered</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{totalStudents}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Active on Linksi</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-info-light))]">
              <Activity className="w-6 h-6 text-[rgb(var(--color-info))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Placed Students</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{placedStudents}</h3>
              <p className="text-xs text-[rgb(var(--color-success))] mt-1">{Math.round((placedStudents/totalStudents)*100)}% of registered</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-success-light))]">
              <CheckCircle className="w-6 h-6 text-[rgb(var(--color-success))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Avg. Participation</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{avgParticipation}%</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Overall engagement</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-warning-light))]">
              <TrendingUp className="w-6 h-6 text-[rgb(var(--color-warning))]" />
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="glossy-card p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
          <div className="flex-1 w-full">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
              <Input
                type="text"
                placeholder="Search students by name, roll number, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="glossy-input px-3 py-2 text-sm rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))]"
            >
              <option value="all">All Status</option>
              <option value="placed">Placed</option>
              <option value="in-progress">In Progress</option>
              <option value="not-started">Not Started</option>
            </select>
            
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="glossy-input px-3 py-2 text-sm rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))]"
            >
              <option value="all">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
            </select>

            <Button size="sm" variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Students List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">
              {filteredStudents.length} Students Found
            </h3>
          </div>

          {/* Students Grid - Compact Card Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredStudents.map((student, index) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedStudent(student)}
                className="group cursor-pointer"
              >
                <Card className="glossy-card p-4 h-full hover:border-[rgb(var(--color-primary))] transition-all hover:shadow-lg">
                  {/* Avatar & Status */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="relative flex-shrink-0">
                      <img 
                        src={student.avatar} 
                        alt={student.name}
                        className="w-14 h-14 rounded-xl object-cover ring-2 ring-[rgb(var(--color-border))] group-hover:ring-[rgb(var(--color-primary))] transition-all"
                      />
                      <div className="absolute -bottom-1 -right-1">
                        {student.placementStatus === 'placed' ? (
                          <div className="w-5 h-5 rounded-full bg-[rgb(var(--color-success))] flex items-center justify-center ring-2 ring-[rgb(var(--color-surface))]">
                            <CheckCircle className="w-3 h-3 text-white" />
                          </div>
                        ) : student.placementStatus === 'in-progress' ? (
                          <div className="w-5 h-5 rounded-full bg-[rgb(var(--color-info))] flex items-center justify-center ring-2 ring-[rgb(var(--color-surface))]">
                            <Clock className="w-3 h-3 text-white" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-[rgb(var(--color-warning))] flex items-center justify-center ring-2 ring-[rgb(var(--color-surface))]">
                            <AlertCircle className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-[rgb(var(--color-text-primary))] mb-0.5 truncate">
                        {student.name}
                      </h3>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-2 truncate">
                        {student.rollNumber}
                      </p>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${getStatusColor(student.placementStatus)}`}>
                        {getStatusLabel(student.placementStatus)}
                      </span>
                    </div>
                  </div>

                  {/* Key Info */}
                  <div className="space-y-1.5 mb-3 pb-3 border-b border-[rgb(var(--color-border))]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[rgb(var(--color-text-tertiary))]">Department</span>
                      <span className="font-semibold text-[rgb(var(--color-text-primary))] truncate ml-2">{student.department}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[rgb(var(--color-text-tertiary))]">CGPA</span>
                      <span className="font-semibold text-[rgb(var(--color-text-primary))]">{student.cgpa}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[rgb(var(--color-text-tertiary))]">Batch</span>
                      <span className="font-semibold text-[rgb(var(--color-text-primary))]">{student.batch}</span>
                    </div>
                  </div>

                  {/* Stats Grid - Compact */}
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    <div className="text-center">
                      <div className="w-8 h-8 mx-auto mb-1 rounded-lg bg-[rgb(var(--color-primary-light))] flex items-center justify-center">
                        <Send className="w-3 h-3 text-[rgb(var(--color-primary))]" />
                      </div>
                      <p className="text-xs font-bold text-[rgb(var(--color-text-primary))]">{student.applicationsSubmitted}</p>
                      <p className="text-[9px] text-[rgb(var(--color-text-tertiary))]">Apps</p>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 mx-auto mb-1 rounded-lg bg-[rgb(var(--color-info-light))] flex items-center justify-center">
                        <Users className="w-3 h-3 text-[rgb(var(--color-info))]" />
                      </div>
                      <p className="text-xs font-bold text-[rgb(var(--color-text-primary))]">{student.interviewsAttended}</p>
                      <p className="text-[9px] text-[rgb(var(--color-text-tertiary))]">Interviews</p>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 mx-auto mb-1 rounded-lg bg-[rgb(var(--color-success-light))] flex items-center justify-center">
                        <Award className="w-3 h-3 text-[rgb(var(--color-success))]" />
                      </div>
                      <p className="text-xs font-bold text-[rgb(var(--color-text-primary))]">{student.offersReceived}</p>
                      <p className="text-[9px] text-[rgb(var(--color-text-tertiary))]">Offers</p>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 mx-auto mb-1 rounded-lg bg-[rgb(var(--color-warning-light))] flex items-center justify-center">
                        <Star className="w-3 h-3 text-[rgb(var(--color-warning))]" />
                      </div>
                      <p className={`text-xs font-bold ${getScoreColor(student.resumeScore)}`}>{student.resumeScore}</p>
                      <p className="text-[9px] text-[rgb(var(--color-text-tertiary))]">Score</p>
                    </div>
                  </div>

                  {/* Progress Bar - Single */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Participation</span>
                      <span className="text-xs font-semibold text-[rgb(var(--color-text-primary))]">{student.participationScore}%</span>
                    </div>
                    <div className="h-1.5 bg-[rgb(var(--color-border-subtle))] rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all ${
                          student.participationScore >= 90 ? 'bg-[rgb(var(--color-success))]' :
                          student.participationScore >= 75 ? 'bg-[rgb(var(--color-info))]' :
                          'bg-[rgb(var(--color-warning))]'
                        }`}
                        style={{ width: `${student.participationScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-3 gap-1.5">
                    <button 
                      className="p-2 rounded-lg bg-[rgb(var(--color-border-subtle))] hover:bg-[rgb(var(--color-primary-light))] transition-colors group/btn"
                      title="View Details"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedStudent(student);
                      }}
                    >
                      <Eye className="w-3.5 h-3.5 text-[rgb(var(--color-text-secondary))] group-hover/btn:text-[rgb(var(--color-primary))] mx-auto" />
                    </button>
                    <button 
                      className="p-2 rounded-lg bg-[rgb(var(--color-border-subtle))] hover:bg-[rgb(var(--color-info-light))] transition-colors group/btn"
                      title="Send Email"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Mail className="w-3.5 h-3.5 text-[rgb(var(--color-text-secondary))] group-hover/btn:text-[rgb(var(--color-info))] mx-auto" />
                    </button>
                    <button 
                      className="p-2 rounded-lg bg-[rgb(var(--color-border-subtle))] hover:bg-[rgb(var(--color-success-light))] transition-colors group/btn"
                      title="View Analytics"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <BarChart3 className="w-3.5 h-3.5 text-[rgb(var(--color-text-secondary))] group-hover/btn:text-[rgb(var(--color-success))] mx-auto" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Card>

      {/* Student Detail Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setSelectedStudent(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl z-50 px-4 max-h-[90vh] overflow-y-auto"
            >
              <Card className="glossy-card p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <img 
                      src={selectedStudent.avatar} 
                      alt={selectedStudent.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div>
                      <h2 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{selectedStudent.name}</h2>
                      <p className="text-[rgb(var(--color-text-secondary))]">{selectedStudent.rollNumber} • {selectedStudent.department}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(selectedStudent.placementStatus)}`}>
                          {getStatusLabel(selectedStudent.placementStatus)}
                        </span>
                        <span className="text-sm text-[rgb(var(--color-text-tertiary))]">Last active: {selectedStudent.lastActive}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedStudent(null)}
                    className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                  >
                    ✕
                  </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-primary-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Send className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      <span className="text-xs text-[rgb(var(--color-primary))]">Applications</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-primary))]">{selectedStudent.applicationsSubmitted}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-info-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-[rgb(var(--color-info))]" />
                      <span className="text-xs text-[rgb(var(--color-info))]">Interviews</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-info))]">{selectedStudent.interviewsAttended}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-success-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4 text-[rgb(var(--color-success))]" />
                      <span className="text-xs text-[rgb(var(--color-success))]">Offers</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-success))]">{selectedStudent.offersReceived}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-warning-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Gauge className="w-4 h-4 text-[rgb(var(--color-warning))]" />
                      <span className="text-xs text-[rgb(var(--color-warning))]">Success Rate</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-warning))]">{selectedStudent.interviewSuccessRate}%</p>
                  </div>
                </div>

                {/* Personal Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-[rgb(var(--color-text-primary))] mb-3">Personal Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                        <span className="text-[rgb(var(--color-text-secondary))]">{selectedStudent.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                        <span className="text-[rgb(var(--color-text-secondary))]">{selectedStudent.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                        <span className="text-[rgb(var(--color-text-secondary))]">{selectedStudent.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <GraduationCap className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                        <span className="text-[rgb(var(--color-text-secondary))]">CGPA: {selectedStudent.cgpa}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[rgb(var(--color-text-primary))] mb-3">Placement Preferences</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Expected Package</p>
                        <p className="text-sm font-semibold text-[rgb(var(--color-text-primary))]">{selectedStudent.expectedPackage}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Preferred Roles</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedStudent.preferredRoles.map(role => (
                            <span key={role} className="px-2 py-0.5 text-xs rounded-full bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary))]">
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h3 className="font-semibold text-[rgb(var(--color-text-primary))] mb-3">Skills & Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudent.skills.map(skill => (
                      <span 
                        key={skill}
                        className="px-3 py-1.5 text-sm rounded-full bg-[rgb(var(--color-info-light))] text-[rgb(var(--color-info))]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Companies Applied To */}
                <div className="mb-6">
                  <h3 className="font-semibold text-[rgb(var(--color-text-primary))] mb-3">Companies Applied To</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudent.companiesAppliedTo.map(company => (
                      <span 
                        key={company}
                        className="px-3 py-1.5 text-sm rounded-full bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]"
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button variant="primary" className="flex-1">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="secondary" className="flex-1">
                    <FileText className="w-4 h-4 mr-2" />
                    View Resume
                  </Button>
                  <Button variant="secondary">
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </Button>
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};