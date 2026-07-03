import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, Briefcase, TrendingUp, Building2, Calendar, 
  Award, GraduationCap, Target, Clock, CheckCircle2,
  ArrowUpRight, ArrowDownRight, Activity, Zap, Star,
  MapPin, Mail, Phone, ExternalLink
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';

export function AdminDashboard() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Mock data - In production, this would come from API
  const stats = {
    totalStudents: 1248,
    placedStudents: 892,
    activeJobPostings: 47,
    totalCompanies: 156,
    avgPackage: 8.5,
    highestPackage: 28.0,
    placementRate: 71.5,
    activeRecruiters: 23
  };

  const recentPlacements = [
    {
      id: 1,
      studentName: 'Rahul Sharma',
      company: 'Google',
      package: 28.0,
      role: 'Software Engineer',
      department: 'Computer Science',
      placedDate: '2 hours ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      companyLogo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150'
    },
    {
      id: 2,
      studentName: 'Priya Patel',
      company: 'Microsoft',
      package: 24.5,
      role: 'Product Manager',
      department: 'MBA',
      placedDate: '5 hours ago',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      companyLogo: 'https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=150'
    },
    {
      id: 3,
      studentName: 'Amit Kumar',
      company: 'Amazon',
      package: 22.0,
      role: 'Data Scientist',
      department: 'Data Science',
      placedDate: '1 day ago',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      companyLogo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=150'
    },
    {
      id: 4,
      studentName: 'Sneha Reddy',
      company: 'Flipkart',
      package: 18.5,
      role: 'Frontend Developer',
      department: 'Computer Science',
      placedDate: '2 days ago',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      companyLogo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=150'
    },
    {
      id: 5,
      studentName: 'Vikram Singh',
      company: 'Deloitte',
      package: 12.5,
      role: 'Business Analyst',
      department: 'Commerce',
      placedDate: '3 days ago',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150'
    }
  ];

  const topPerformers = [
    {
      id: 1,
      name: 'Rahul Sharma',
      department: 'Computer Science',
      cgpa: 9.8,
      skills: ['React', 'Node.js', 'Python', 'AWS'],
      offers: 3,
      bestOffer: 28.0,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    },
    {
      id: 2,
      name: 'Priya Patel',
      department: 'MBA',
      cgpa: 9.5,
      skills: ['Product Management', 'Analytics', 'Strategy'],
      offers: 4,
      bestOffer: 24.5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      department: 'Data Science',
      cgpa: 9.6,
      skills: ['Python', 'ML', 'TensorFlow', 'SQL'],
      offers: 2,
      bestOffer: 22.0,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
    },
    {
      id: 4,
      name: 'Anjali Verma',
      department: 'Computer Science',
      cgpa: 9.4,
      skills: ['Java', 'Spring Boot', 'Microservices'],
      offers: 3,
      bestOffer: 20.0,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
    }
  ];

  const departmentStats = [
    { department: 'Computer Science', total: 320, placed: 285, percentage: 89, avgPackage: 12.5 },
    { department: 'Data Science', total: 180, placed: 152, percentage: 84, avgPackage: 11.8 },
    { department: 'MBA', total: 240, placed: 198, percentage: 82, avgPackage: 10.2 },
    { department: 'Electronics', total: 200, placed: 148, percentage: 74, avgPackage: 8.5 },
    { department: 'Mechanical', total: 180, placed: 126, percentage: 70, avgPackage: 7.8 },
    { department: 'Commerce', total: 128, placed: 83, percentage: 65, avgPackage: 6.5 }
  ];

  const activeRecruiters = [
    {
      id: 1,
      name: 'Google India',
      positions: 12,
      package: '18-28 LPA',
      location: 'Bangalore',
      status: 'Hiring',
      logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150'
    },
    {
      id: 2,
      name: 'Microsoft',
      positions: 8,
      package: '15-25 LPA',
      location: 'Hyderabad',
      status: 'Shortlisting',
      logo: 'https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=150'
    },
    {
      id: 3,
      name: 'Amazon',
      positions: 15,
      package: '12-22 LPA',
      location: 'Mumbai',
      status: 'Hiring',
      logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=150'
    },
    {
      id: 4,
      name: 'Flipkart',
      positions: 10,
      package: '10-18 LPA',
      location: 'Bangalore',
      status: 'Interviews',
      logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=150'
    }
  ];

  const upcomingInterviews = [
    {
      id: 1,
      company: 'Google India',
      role: 'Software Engineer',
      date: '2025-02-20',
      time: '10:00 AM',
      students: 24,
      type: 'Technical Round',
      mode: 'Virtual'
    },
    {
      id: 2,
      company: 'Microsoft',
      role: 'Cloud Engineer',
      date: '2025-02-22',
      time: '2:00 PM',
      students: 18,
      type: 'HR Round',
      mode: 'On-Campus'
    },
    {
      id: 3,
      company: 'Amazon',
      role: 'Data Engineer',
      date: '2025-02-25',
      time: '11:00 AM',
      students: 32,
      type: 'Coding Round',
      mode: 'Virtual'
    },
    {
      id: 4,
      company: 'Deloitte',
      role: 'Business Analyst',
      date: '2025-02-28',
      time: '3:00 PM',
      students: 15,
      type: 'Final Round',
      mode: 'On-Campus'
    }
  ];

  const StatCard = ({ icon: Icon, label, value, change, trend, color, subtitle }: any) => (
    <Card className="hover-lift h-full">
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
          <Icon className="w-7 h-7 text-[rgb(var(--color-primary))]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-[rgb(var(--color-text-tertiary))] mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-[rgb(var(--color-text-primary))] mb-1">
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs text-[rgb(var(--color-text-tertiary))] leading-relaxed">
              {subtitle}
            </p>
          )}
          {change && (
            <div className="flex items-center gap-1 mt-1">
              {trend === 'up' ? (
                <ArrowUpRight className="w-3.5 h-3.5 text-[rgb(var(--color-success))]" />
              ) : trend === 'down' ? (
                <ArrowDownRight className="w-3.5 h-3.5 text-[rgb(var(--color-error))]" />
              ) : null}
              <span className="text-xs text-[rgb(var(--color-text-secondary))]">
                {change}
              </span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Admin Dashboard</h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Welcome back! Here's what's happening with your placements today.
          </p>
        </div>
        
        <div className="flex gap-2">
          {['week', 'month', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range as any)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all min-w-[80px] ${
                timeRange === range
                  ? 'bg-[rgb(var(--color-primary))] text-white shadow-lg shadow-[rgb(var(--color-primary))]/30'
                  : 'bg-[rgb(var(--color-surface-raised))] text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))]'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatCard
          icon={Award}
          label="Eligible Students"
          value="511"
          subtitle="for current vacancies"
          color="bg-[#FDF2F4]"
        />
        <StatCard
          icon={Building2}
          label="Partner Companies"
          value="156"
          subtitle="actively recruiting"
          color="bg-[#FDF2F4]"
        />
        <StatCard
          icon={Users}
          label="Alumni in Companies"
          value="194"
          subtitle="across 5 companies"
          color="bg-[#FDF2F4]"
        />
        <StatCard
          icon={TrendingUp}
          label="Placement Rate"
          value="87%"
          subtitle="+5% from last year"
          trend="up"
          color="bg-[#FDF2F4]"
        />
      </motion.div>

      {/* Additional Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-[rgb(var(--color-text-tertiary))]">Placement Rate</p>
              <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.placementRate}%</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#9B0020]">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-[rgb(var(--color-text-tertiary))]">Avg Package</p>
              <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">₹{stats.avgPackage} LPA</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-[rgb(var(--color-text-tertiary))]">Highest Package</p>
              <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">₹{stats.highestPackage} LPA</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-[rgb(var(--color-text-tertiary))]">Total Companies</p>
              <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.totalCompanies}</p>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Placements */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">Recent Placements</h2>
              <Badge variant="success">{recentPlacements.length} New</Badge>
            </div>
            
            <div className="space-y-4">
              {recentPlacements.map((placement) => (
                <div key={placement.id} className="flex items-start gap-3 p-3 rounded-xl bg-[rgb(var(--color-surface-raised))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
                  <Avatar src={placement.avatar} alt={placement.studentName} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[rgb(var(--color-text-primary))] truncate">
                          {placement.studentName}
                        </h4>
                        <p className="text-sm text-[rgb(var(--color-text-secondary))] flex items-center gap-1 truncate">
                          <Briefcase className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{placement.role} at {placement.company}</span>
                        </p>
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))] flex items-center gap-1 mt-1">
                          <GraduationCap className="w-3 h-3 flex-shrink-0" />
                          {placement.department}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <Badge variant="success" size="sm">₹{placement.package} LPA</Badge>
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">{placement.placedDate}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Top Performing Students */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">Top Performers</h2>
              <Star className="w-5 h-5 text-yellow-500" />
            </div>
            
            <div className="space-y-4">
              {topPerformers.map((student, index) => (
                <div key={student.id} className="flex items-start gap-3 p-3 rounded-xl bg-[rgb(var(--color-surface-raised))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
                  <div className="relative flex-shrink-0">
                    <Avatar src={student.avatar} alt={student.name} size="md" />
                    <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center text-white text-xs font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[rgb(var(--color-text-primary))] truncate">{student.name}</h4>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))] truncate">{student.department}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <Badge variant="info" size="sm">CGPA: {student.cgpa}</Badge>
                      <Badge variant="primary" size="sm">{student.offers} Offers</Badge>
                      <Badge variant="success" size="sm">₹{student.bestOffer} LPA</Badge>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {student.skills.slice(0, 3).map((skill, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 rounded-md bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary))]">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Department-wise Placements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))] mb-4">Department-wise Placements</h2>
          
          <div className="space-y-4">
            {departmentStats.map((dept) => (
              <div key={dept.department} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <GraduationCap className="w-5 h-5 text-[rgb(var(--color-primary))] flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-[rgb(var(--color-text-primary))] truncate">{dept.department}</h4>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                        {dept.placed} / {dept.total} students placed
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{dept.percentage}%</p>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Avg: ₹{dept.avgPackage} LPA</p>
                  </div>
                </div>
                <div className="relative h-2 bg-[rgb(var(--color-border-subtle))] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${dept.percentage}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="absolute left-0 top-0 h-full bg-gradient-primary rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Recruiters */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">Active Recruiters</h2>
              <Badge variant="primary">{activeRecruiters.length} Active</Badge>
            </div>
            
            <div className="space-y-3">
              {activeRecruiters.map((recruiter) => (
                <div key={recruiter.id} className="flex items-center gap-3 p-3 rounded-xl bg-[rgb(var(--color-surface-raised))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer">
                  <img src={recruiter.logo} alt={recruiter.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[rgb(var(--color-text-primary))] truncate">{recruiter.name}</h4>
                    <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                      <Briefcase className="w-3 h-3 flex-shrink-0" />
                      <span>{recruiter.positions} positions</span>
                      <span>•</span>
                      <span className="truncate">{recruiter.package}</span>
                    </div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{recruiter.location}</span>
                    </p>
                  </div>
                  <Badge 
                    variant={
                      recruiter.status === 'Hiring' ? 'success' : 
                      recruiter.status === 'Interviews' ? 'warning' : 'info'
                    }
                    size="sm"
                    className="flex-shrink-0"
                  >
                    {recruiter.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Upcoming Interviews */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">Upcoming Interviews</h2>
              <Calendar className="w-5 h-5 text-[rgb(var(--color-primary))]" />
            </div>
            
            <div className="space-y-3">
              {upcomingInterviews.map((interview) => (
                <div key={interview.id} className="p-3 rounded-xl bg-[rgb(var(--color-surface-raised))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
                  <div className="flex items-start justify-between mb-2 gap-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-[rgb(var(--color-text-primary))] truncate">{interview.company}</h4>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))] truncate">{interview.role}</p>
                    </div>
                    <Badge variant="info" size="sm" className="flex-shrink-0">{interview.mode}</Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-[rgb(var(--color-text-tertiary))] flex-wrap">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 flex-shrink-0" />
                      {new Date(interview.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 flex-shrink-0" />
                      {interview.time}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3 h-3 flex-shrink-0" />
                      {interview.students} students
                    </div>
                  </div>
                  
                  <div className="mt-2">
                    <Badge variant="secondary" size="sm">{interview.type}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}