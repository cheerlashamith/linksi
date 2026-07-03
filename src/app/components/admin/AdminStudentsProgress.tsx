import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, TrendingUp, Award, Target, Search, Filter, Download, 
  Calendar, Briefcase, GraduationCap, Activity, CheckCircle2,
  Clock, AlertCircle, Star, BookOpen, FileText, ExternalLink,
  BarChart3, ArrowUpRight, ArrowDownRight, ChevronDown
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';

interface Student {
  id: string;
  name: string;
  email: string;
  department: string;
  year: string;
  cgpa: number;
  avatar: string;
  appliedJobs: number;
  interviewsScheduled: number;
  offersReceived: number;
  skillsCompleted: number;
  status: 'Active' | 'Placed' | 'Inactive';
  lastActive: string;
  placement?: {
    company: string;
    package: number;
    role: string;
  };
}

export function AdminStudentsProgress() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const stats = {
    totalStudents: 1248,
    activeStudents: 892,
    placedStudents: 356,
    avgApplications: 12.4,
    placementRate: 71.5,
    avgPackage: 8.5
  };

  const students: Student[] = [
    {
      id: '1',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@university.edu',
      department: 'Computer Science',
      year: 'Final Year',
      cgpa: 9.2,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      appliedJobs: 15,
      interviewsScheduled: 8,
      offersReceived: 3,
      skillsCompleted: 24,
      status: 'Placed',
      lastActive: '2 hours ago',
      placement: {
        company: 'Google',
        package: 28.0,
        role: 'Software Engineer'
      }
    },
    {
      id: '2',
      name: 'Priya Patel',
      email: 'priya.patel@university.edu',
      department: 'MBA',
      year: 'Final Year',
      cgpa: 8.9,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      appliedJobs: 12,
      interviewsScheduled: 6,
      offersReceived: 2,
      skillsCompleted: 18,
      status: 'Active',
      lastActive: '1 hour ago'
    },
    {
      id: '3',
      name: 'Amit Kumar',
      email: 'amit.kumar@university.edu',
      department: 'Data Science',
      year: 'Final Year',
      cgpa: 9.5,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      appliedJobs: 18,
      interviewsScheduled: 10,
      offersReceived: 4,
      skillsCompleted: 32,
      status: 'Placed',
      lastActive: '30 minutes ago',
      placement: {
        company: 'Amazon',
        package: 22.0,
        role: 'Data Scientist'
      }
    },
    {
      id: '4',
      name: 'Sneha Reddy',
      email: 'sneha.reddy@university.edu',
      department: 'Computer Science',
      year: 'Final Year',
      cgpa: 8.7,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      appliedJobs: 10,
      interviewsScheduled: 5,
      offersReceived: 1,
      skillsCompleted: 20,
      status: 'Active',
      lastActive: '3 hours ago'
    },
    {
      id: '5',
      name: 'Vikram Singh',
      email: 'vikram.singh@university.edu',
      department: 'Commerce',
      year: 'Final Year',
      cgpa: 8.2,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      appliedJobs: 8,
      interviewsScheduled: 3,
      offersReceived: 1,
      skillsCompleted: 15,
      status: 'Active',
      lastActive: '5 hours ago'
    },
    {
      id: '6',
      name: 'Ananya Desai',
      email: 'ananya.desai@university.edu',
      department: 'MBA',
      year: 'Final Year',
      cgpa: 9.0,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      appliedJobs: 14,
      interviewsScheduled: 7,
      offersReceived: 2,
      skillsCompleted: 22,
      status: 'Active',
      lastActive: '1 day ago'
    }
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = filterDepartment === 'all' || student.department === filterDepartment;
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Placed': return 'success';
      case 'Active': return 'primary';
      case 'Inactive': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">Student Progress</h1>
          <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
            Track student placement journey and performance
          </p>
        </div>
        <Button variant="primary" size="md">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Students</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.totalStudents}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +12.5% from last month
              </p>
            </div>
            <div className="p-2 rounded-lg bg-[rgb(var(--color-primary-light))]">
              <Users className="w-5 h-5 text-[rgb(var(--color-primary))]" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Active Students</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.activeStudents}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +8.2% activity
              </p>
            </div>
            <div className="p-2 rounded-lg bg-[rgb(var(--color-success-light))]">
              <Activity className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Placed Students</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.placedStudents}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +15.3% placements
              </p>
            </div>
            <div className="p-2 rounded-lg bg-green-500/10">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Avg Applications</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.avgApplications}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">per student</p>
            </div>
            <div className="p-2 rounded-lg bg-[#C8102E]/10">
              <Briefcase className="w-5 h-5 text-[#C8102E]" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Placement Rate</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.placementRate}%</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +5.2% improvement
              </p>
            </div>
            <div className="p-2 rounded-lg bg-[#C8102E]/10">
              <TrendingUp className="w-5 h-5 text-[#C8102E]" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Avg Package</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">₹{stats.avgPackage}L</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +18.5% increase
              </p>
            </div>
            <div className="p-2 rounded-lg bg-orange-500/10">
              <Award className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
              <input
                type="text"
                placeholder="Search students by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
              />
            </div>
          </div>
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            className="px-4 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
          >
            <option value="all">All Departments</option>
            <option value="Computer Science">Computer Science</option>
            <option value="MBA">MBA</option>
            <option value="Data Science">Data Science</option>
            <option value="Commerce">Commerce</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Placed">Placed</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </Card>

      {/* Students List */}
      <div className="space-y-4">
        {filteredStudents.map((student) => (
          <motion.div
            key={student.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="p-4 hover:border-[rgb(var(--color-primary))] transition-all cursor-pointer">
              <div className="flex items-start gap-4">
                <Avatar src={student.avatar} alt={student.name} size="lg" />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">{student.name}</h3>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">{student.email}</p>
                    </div>
                    <Badge variant={getStatusColor(student.status) as any}>{student.status}</Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Department</p>
                      <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{student.department}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Year</p>
                      <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{student.year}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">CGPA</p>
                      <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{student.cgpa}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Last Active</p>
                      <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{student.lastActive}</p>
                    </div>
                  </div>

                  {student.placement && (
                    <div className="mb-3 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                      <p className="text-sm font-medium text-green-600 mb-1">
                        <CheckCircle2 className="w-4 h-4 inline mr-1" />
                        Placed at {student.placement.company}
                      </p>
                      <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                        {student.placement.role} • ₹{student.placement.package}L
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-4 gap-4">
                    <div className="text-center p-2 rounded-lg bg-[rgb(var(--color-surface-raised))]">
                      <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{student.appliedJobs}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Applied</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-[rgb(var(--color-surface-raised))]">
                      <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{student.interviewsScheduled}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Interviews</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-[rgb(var(--color-surface-raised))]">
                      <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{student.offersReceived}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Offers</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-[rgb(var(--color-surface-raised))]">
                      <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{student.skillsCompleted}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Skills</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}