import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users, Search, Filter, Download, Eye, Mail, Phone,
  GraduationCap, Trophy, Star, TrendingUp, Building2, Code,
  Target, Award, ChevronDown, X, Briefcase, Activity, ExternalLink
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth } from '../../contexts/AuthContext';

interface StudentData {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
  department: string;
  graduationYear: number;
  cgpa: number;
  phone?: string;
  skills: string[];
  interestedCompanies: string[];
  careerInterests: string[];
  performanceScore: number;
  rank: string;
  linkedInData: {
    connections: number;
    endorsements: number;
    posts: number;
  };
  recentActivity: {
    jobsApplied: number;
    interviewsCompleted: number;
    eventsAttended: number;
  };
}

export const StudentManagement: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedScoreRange, setSelectedScoreRange] = useState('all');
  const [sortBy, setSortBy] = useState<'score' | 'name' | 'cgpa'>('score');
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Mock student data (in real app, fetch from database)
  const mockStudents: StudentData[] = [
    {
      id: '1',
      name: 'Alex Johnson',
      email: 'alex.johnson@university.edu',
      rollNumber: 'CS2021001',
      department: 'Computer Science',
      graduationYear: 2025,
      cgpa: 8.5,
      phone: '+1 234 567 8900',
      skills: ['React', 'Node.js', 'Python', 'Machine Learning', 'SQL', 'MongoDB', 'TypeScript', 'AWS'],
      interestedCompanies: ['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple'],
      careerInterests: ['Full Stack Developer', 'Software Engineer', 'Machine Learning Engineer'],
      performanceScore: 92,
      rank: 'Top 5%',
      linkedInData: {
        connections: 342,
        endorsements: 87,
        posts: 45
      },
      recentActivity: {
        jobsApplied: 12,
        interviewsCompleted: 5,
        eventsAttended: 8
      }
    },
    {
      id: '2',
      name: 'Sarah Williams',
      email: 'sarah.w@university.edu',
      rollNumber: 'CS2021002',
      department: 'Computer Science',
      graduationYear: 2025,
      cgpa: 9.2,
      phone: '+1 234 567 8901',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Data Science', 'SQL', 'R'],
      interestedCompanies: ['Google', 'Amazon', 'Netflix', 'Uber'],
      careerInterests: ['Data Scientist', 'ML Engineer', 'AI Researcher'],
      performanceScore: 95,
      rank: 'Top 5%',
      linkedInData: {
        connections: 456,
        endorsements: 102,
        posts: 58
      },
      recentActivity: {
        jobsApplied: 8,
        interviewsCompleted: 4,
        eventsAttended: 12
      }
    },
    {
      id: '3',
      name: 'Michael Chen',
      email: 'michael.c@university.edu',
      rollNumber: 'IT2021003',
      department: 'Information Technology',
      graduationYear: 2025,
      cgpa: 7.8,
      phone: '+1 234 567 8902',
      skills: ['Java', 'Spring Boot', 'Microservices', 'Kubernetes', 'Docker'],
      interestedCompanies: ['Oracle', 'IBM', 'Cisco', 'VMware'],
      careerInterests: ['Backend Developer', 'DevOps Engineer', 'Cloud Architect'],
      performanceScore: 85,
      rank: 'Top 15%',
      linkedInData: {
        connections: 278,
        endorsements: 65,
        posts: 32
      },
      recentActivity: {
        jobsApplied: 15,
        interviewsCompleted: 3,
        eventsAttended: 6
      }
    },
    {
      id: '4',
      name: 'Emily Rodriguez',
      email: 'emily.r@university.edu',
      rollNumber: 'CS2021004',
      department: 'Computer Science',
      graduationYear: 2025,
      cgpa: 8.9,
      phone: '+1 234 567 8903',
      skills: ['React', 'TypeScript', 'CSS', 'Figma', 'Next.js', 'UI/UX'],
      interestedCompanies: ['Meta', 'Airbnb', 'Stripe', 'Vercel'],
      careerInterests: ['Frontend Developer', 'UI/UX Engineer', 'Full Stack Developer'],
      performanceScore: 88,
      rank: 'Top 10%',
      linkedInData: {
        connections: 389,
        endorsements: 78,
        posts: 41
      },
      recentActivity: {
        jobsApplied: 10,
        interviewsCompleted: 6,
        eventsAttended: 9
      }
    },
    {
      id: '5',
      name: 'David Kumar',
      email: 'david.k@university.edu',
      rollNumber: 'EC2021005',
      department: 'Electronics',
      graduationYear: 2025,
      cgpa: 7.2,
      phone: '+1 234 567 8904',
      skills: ['C++', 'Embedded Systems', 'IoT', 'Arduino', 'MATLAB'],
      interestedCompanies: ['Intel', 'Qualcomm', 'Texas Instruments', 'NVIDIA'],
      careerInterests: ['Embedded Engineer', 'Hardware Engineer', 'IoT Developer'],
      performanceScore: 72,
      rank: 'Top 30%',
      linkedInData: {
        connections: 198,
        endorsements: 45,
        posts: 18
      },
      recentActivity: {
        jobsApplied: 7,
        interviewsCompleted: 2,
        eventsAttended: 4
      }
    },
    {
      id: '6',
      name: 'Jessica Taylor',
      email: 'jessica.t@university.edu',
      rollNumber: 'IT2021006',
      department: 'Information Technology',
      graduationYear: 2025,
      cgpa: 8.1,
      phone: '+1 234 567 8905',
      skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'AWS', 'REST API'],
      interestedCompanies: ['Amazon', 'Shopify', 'Salesforce', 'Adobe'],
      careerInterests: ['Backend Developer', 'API Developer', 'Cloud Engineer'],
      performanceScore: 79,
      rank: 'Top 20%',
      linkedInData: {
        connections: 312,
        endorsements: 59,
        posts: 28
      },
      recentActivity: {
        jobsApplied: 11,
        interviewsCompleted: 4,
        eventsAttended: 7
      }
    }
  ];

  // Filter and sort students
  const filteredAndSortedStudents = useMemo(() => {
    let filtered = mockStudents.filter(student => {
      const matchesSearch = 
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDepartment = 
        selectedDepartment === 'all' || student.department === selectedDepartment;
      
      const matchesScore = (() => {
        if (selectedScoreRange === 'all') return true;
        if (selectedScoreRange === '90+') return student.performanceScore >= 90;
        if (selectedScoreRange === '80-89') return student.performanceScore >= 80 && student.performanceScore < 90;
        if (selectedScoreRange === '70-79') return student.performanceScore >= 70 && student.performanceScore < 80;
        if (selectedScoreRange === '60-69') return student.performanceScore >= 60 && student.performanceScore < 70;
        return true;
      })();
      
      return matchesSearch && matchesDepartment && matchesScore;
    });

    // Sort students
    filtered.sort((a, b) => {
      if (sortBy === 'score') return b.performanceScore - a.performanceScore;
      if (sortBy === 'cgpa') return b.cgpa - a.cgpa;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

    return filtered;
  }, [mockStudents, searchQuery, selectedDepartment, selectedScoreRange, sortBy]);

  const getScoreColor = (score: number): string => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-[#C8102E]';
    if (score >= 70) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getScoreBgColor = (score: number): string => {
    if (score >= 90) return 'bg-green-500/10 border-green-500/20';
    if (score >= 80) return 'bg-[#C8102E]/10 border-[#C8102E]/20';
    if (score >= 70) return 'bg-yellow-500/10 border-yellow-500/20';
    return 'bg-orange-500/10 border-orange-500/20';
  };

  const departments = ['all', 'Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil'];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="mb-2">Student Management</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          View and manage all registered students
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Students', value: mockStudents.length, icon: Users, color: 'text-[#C8102E]', bg: 'bg-[#C8102E]/10' },
          { label: 'Avg. Score', value: Math.round(mockStudents.reduce((sum, s) => sum + s.performanceScore, 0) / mockStudents.length), icon: Trophy, color: 'text-[#C8102E]', bg: 'bg-[#C8102E]/10' },
          { label: 'Top Performers', value: mockStudents.filter(s => s.performanceScore >= 90).length, icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-500/10' },
          { label: 'Active Applicants', value: mockStudents.filter(s => s.recentActivity.jobsApplied > 5).length, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-500/10' }
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={stat.bg}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">{stat.label}</p>
                  <h3 className={stat.color}>{stat.value}</h3>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
            <Input
              type="text"
              placeholder="Search by name, email, or roll number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>

          {/* Filter Button */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            Filters
            {(selectedDepartment !== 'all' || selectedScoreRange !== 'all') && (
              <Badge variant="primary" className="ml-1">Active</Badge>
            )}
          </Button>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
          >
            <option value="score">Sort by Score</option>
            <option value="cgpa">Sort by CGPA</option>
            <option value="name">Sort by Name</option>
          </select>

          {/* Export */}
          <Button variant="primary">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>

        {/* Expandable Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-[rgb(var(--color-border))]">
                {/* Department Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">Department</label>
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  >
                    {departments.map(dept => (
                      <option key={dept} value={dept}>
                        {dept === 'all' ? 'All Departments' : dept}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Score Range Filter */}
                <div>
                  <label className="block text-sm font-medium mb-2">Score Range</label>
                  <select
                    value={selectedScoreRange}
                    onChange={(e) => setSelectedScoreRange(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  >
                    <option value="all">All Scores</option>
                    <option value="90+">90+ (Exceptional)</option>
                    <option value="80-89">80-89 (Excellent)</option>
                    <option value="70-79">70-79 (Very Good)</option>
                    <option value="60-69">60-69 (Good)</option>
                  </select>
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedDepartment !== 'all' || selectedScoreRange !== 'all') && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedDepartment('all');
                    setSelectedScoreRange('all');
                  }}
                  className="mt-4"
                >
                  <X className="w-4 h-4 mr-2" />
                  Clear Filters
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-[rgb(var(--color-text-secondary))]">
          Showing {filteredAndSortedStudents.length} of {mockStudents.length} students
        </p>
      </div>

      {/* Student List */}
      <div className="space-y-4">
        {filteredAndSortedStudents.map((student, index) => (
          <motion.div
            key={student.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card hoverable className={getScoreBgColor(student.performanceScore)}>
              <div className="flex flex-col md:flex-row gap-4">
                {/* Student Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h4>{student.name}</h4>
                        {student.performanceScore >= 90 && (
                          <Badge variant="success" className="flex items-center gap-1">
                            <Trophy className="w-3 h-3" />
                            Top Performer
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                        {student.rollNumber} • {student.department}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className={`text-3xl font-bold ${getScoreColor(student.performanceScore)}`}>
                        {student.performanceScore}
                      </div>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">{student.rank}</p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    <div className="bg-[rgb(var(--color-background))]/50 rounded-lg p-2">
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">CGPA</p>
                      <p className="font-semibold">{student.cgpa}</p>
                    </div>
                    <div className="bg-[rgb(var(--color-background))]/50 rounded-lg p-2">
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Skills</p>
                      <p className="font-semibold">{student.skills.length}</p>
                    </div>
                    <div className="bg-[rgb(var(--color-background))]/50 rounded-lg p-2">
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Applications</p>
                      <p className="font-semibold">{student.recentActivity.jobsApplied}</p>
                    </div>
                    <div className="bg-[rgb(var(--color-background))]/50 rounded-lg p-2">
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Interviews</p>
                      <p className="font-semibold">{student.recentActivity.interviewsCompleted}</p>
                    </div>
                  </div>

                  {/* Skills Preview */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {student.skills.slice(0, 5).map((skill, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {student.skills.length > 5 && (
                      <Badge variant="secondary" className="text-xs">
                        +{student.skills.length - 5} more
                      </Badge>
                    )}
                  </div>

                  {/* Contact */}
                  <div className="flex flex-wrap gap-4 text-sm text-[rgb(var(--color-text-secondary))]">
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      <span>{student.email}</span>
                    </div>
                    {student.phone && (
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        <span>{student.phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 md:w-40">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setSelectedStudent(student)}
                    className="w-full"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Profile
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    <Mail className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Student Detail Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setSelectedStudent(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[85vh] overflow-y-auto bg-[rgb(var(--color-surface))] rounded-2xl shadow-2xl z-50 p-8"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="mb-1">{selectedStudent.name}</h3>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    {selectedStudent.rollNumber} • {selectedStudent.department}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="w-10 h-10 rounded-full bg-[rgb(var(--color-border))] flex items-center justify-center hover:bg-[rgb(var(--color-border))]/80 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Performance Score */}
                <Card className={getScoreBgColor(selectedStudent.performanceScore)}>
                  <div className="text-center">
                    <Trophy className={`w-12 h-12 mx-auto mb-3 ${getScoreColor(selectedStudent.performanceScore)}`} />
                    <div className={`text-4xl font-bold mb-1 ${getScoreColor(selectedStudent.performanceScore)}`}>
                      {selectedStudent.performanceScore}
                    </div>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">Performance Score</p>
                    <Badge variant="primary">{selectedStudent.rank}</Badge>
                  </div>
                </Card>

                {/* Academic Info */}
                <Card>
                  <h4 className="mb-3">Academic Info</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[rgb(var(--color-text-secondary))]">CGPA</span>
                      <span className="font-semibold">{selectedStudent.cgpa}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[rgb(var(--color-text-secondary))]">Graduation</span>
                      <span className="font-semibold">{selectedStudent.graduationYear}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[rgb(var(--color-text-secondary))]">Department</span>
                      <span className="font-semibold">{selectedStudent.department}</span>
                    </div>
                  </div>
                </Card>

                {/* LinkedIn Stats */}
                <Card>
                  <h4 className="mb-3">LinkedIn Activity</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[rgb(var(--color-text-secondary))]">Connections</span>
                      <span className="font-semibold">{selectedStudent.linkedInData.connections}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[rgb(var(--color-text-secondary))]">Endorsements</span>
                      <span className="font-semibold">{selectedStudent.linkedInData.endorsements}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[rgb(var(--color-text-secondary))]">Posts</span>
                      <span className="font-semibold">{selectedStudent.linkedInData.posts}</span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Skills */}
              <Card className="mt-6">
                <h4 className="mb-3 flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Skills ({selectedStudent.skills.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.skills.map((skill, i) => (
                    <Badge key={i} variant="primary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>

              {/* Career Interests & Companies */}
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <Card>
                  <h4 className="mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Career Interests
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudent.careerInterests.map((interest, i) => (
                      <Badge key={i} variant="secondary">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </Card>

                <Card>
                  <h4 className="mb-3 flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    Target Companies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedStudent.interestedCompanies.map((company, i) => (
                      <Badge key={i} variant="secondary">
                        {company}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="mt-6">
                <h4 className="mb-3 flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Recent Activity
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-[rgb(var(--color-background))] rounded-lg">
                    <Briefcase className="w-6 h-6 mx-auto mb-2 text-[#C8102E]" />
                    <p className="text-2xl font-bold">{selectedStudent.recentActivity.jobsApplied}</p>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Jobs Applied</p>
                  </div>
                  <div className="text-center p-3 bg-[rgb(var(--color-background))] rounded-lg">
                    <Users className="w-6 h-6 mx-auto mb-2 text-green-500" />
                    <p className="text-2xl font-bold">{selectedStudent.recentActivity.interviewsCompleted}</p>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Interviews</p>
                  </div>
                  <div className="text-center p-3 bg-[rgb(var(--color-background))] rounded-lg">
                    <Award className="w-6 h-6 mx-auto mb-2 text-[#C8102E]" />
                    <p className="text-2xl font-bold">{selectedStudent.recentActivity.eventsAttended}</p>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Events</p>
                  </div>
                </div>
              </Card>

              {/* Actions */}
              <div className="flex gap-4 mt-6">
                <Button variant="primary" className="flex-1">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </Button>
                <Button variant="outline" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Export Profile
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};