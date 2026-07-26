import React from 'react';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  Users, 
  Building2, 
  TrendingUp, 
  Bell,
  Calendar,
  Target,
  Award,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Mail,
  MessageSquare
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface JobOpportunity {
  id: string;
  company: string;
  role: string;
  package: string;
  eligibleStudents: number;
  deadline: string;
  status: 'active' | 'closing-soon' | 'new';
}

interface AlumniCompany {
  id: string;
  company: string;
  logo: string;
  alumniCount: number;
  recentHires: number;
  industry: string;
}

interface Notification {
  id: string;
  type: 'vacancy' | 'application' | 'deadline' | 'success';
  title: string;
  message: string;
  time: string;
}

// Mock Data
const jobOpportunities: JobOpportunity[] = [
  {
    id: '1',
    company: 'Google',
    role: 'Software Engineer',
    package: '$185K',
    eligibleStudents: 156,
    deadline: '2026-03-15',
    status: 'new'
  },
  {
    id: '2',
    company: 'Microsoft',
    role: 'Product Manager',
    package: '$172K',
    eligibleStudents: 89,
    deadline: '2026-02-28',
    status: 'active'
  },
  {
    id: '3',
    company: 'Amazon',
    role: 'Data Scientist',
    package: '$165K',
    eligibleStudents: 124,
    deadline: '2026-02-20',
    status: 'closing-soon'
  },
  {
    id: '4',
    company: 'Meta',
    role: 'Full Stack Developer',
    package: '$178K',
    eligibleStudents: 142,
    deadline: '2026-03-10',
    status: 'active'
  }
];

const alumniCompanies: AlumniCompany[] = [
  {
    id: '1',
    company: 'Google',
    logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100',
    alumniCount: 45,
    recentHires: 8,
    industry: 'Technology'
  },
  {
    id: '2',
    company: 'Microsoft',
    logo: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=100',
    alumniCount: 38,
    recentHires: 6,
    industry: 'Technology'
  },
  {
    id: '3',
    company: 'Amazon',
    logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100',
    alumniCount: 52,
    recentHires: 10,
    industry: 'E-commerce & Cloud'
  },
  {
    id: '4',
    company: 'Meta',
    logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100',
    alumniCount: 28,
    recentHires: 5,
    industry: 'Social Media'
  },
  {
    id: '5',
    company: 'Apple',
    logo: 'https://images.unsplash.com/photo-1621768216002-5ac171876625?w=100',
    alumniCount: 31,
    recentHires: 7,
    industry: 'Technology'
  }
];

const notifications: Notification[] = [
  {
    id: '1',
    type: 'vacancy',
    title: 'New Job Posted',
    message: 'Google has posted a new Software Engineer position',
    time: '5 min ago'
  },
  {
    id: '2',
    type: 'application',
    title: 'Applications Received',
    message: '24 new applications for Microsoft Product Manager role',
    time: '15 min ago'
  },
  {
    id: '3',
    type: 'deadline',
    title: 'Deadline Approaching',
    message: 'Amazon Data Scientist position closes in 3 days',
    time: '1 hour ago'
  },
  {
    id: '4',
    type: 'success',
    title: 'Placement Success',
    message: '5 students placed at Meta this week',
    time: '2 hours ago'
  },
  {
    id: '5',
    type: 'vacancy',
    title: 'New Vacancy',
    message: 'Apple posted iOS Developer position - 45 eligible students',
    time: '3 hours ago'
  }
];

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'vacancy':
      return <Briefcase className="w-4 h-4" />;
    case 'application':
      return <Mail className="w-4 h-4" />;
    case 'deadline':
      return <Clock className="w-4 h-4" />;
    case 'success':
      return <CheckCircle className="w-4 h-4" />;
    default:
      return <Bell className="w-4 h-4" />;
  }
};

const getNotificationColor = (type: string) => {
  switch (type) {
    case 'vacancy':
      return 'text-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary-light))]';
    case 'application':
      return 'text-[rgb(var(--color-info))] bg-[rgb(var(--color-info-light))]';
    case 'deadline':
      return 'text-[rgb(var(--color-warning))] bg-[rgb(var(--color-warning-light))]';
    case 'success':
      return 'text-[rgb(var(--color-success))] bg-[rgb(var(--color-success-light))]';
    default:
      return 'text-[rgb(var(--color-text-tertiary))] bg-[rgb(var(--color-border-subtle))]';
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'new':
      return <span className="px-2 py-0.5 text-xs rounded-full bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]">New</span>;
    case 'closing-soon':
      return <span className="px-2 py-0.5 text-xs rounded-full bg-[rgb(var(--color-warning-light))] text-[rgb(var(--color-warning))]">Closing Soon</span>;
    case 'active':
      return <span className="px-2 py-0.5 text-xs rounded-full bg-[rgb(var(--color-info-light))] text-[rgb(var(--color-info))]">Active</span>;
    default:
      return null;
  }
};

export const TPODashboard = ({ onNavigate }: { onNavigate?: (module: string) => void }) => {
  const totalJobOpportunities = jobOpportunities.length;
  const totalAlumniCompanies = alumniCompanies.reduce((sum, company) => sum + company.alumniCount, 0);
  const totalEligibleStudents = jobOpportunities.reduce((sum, job) => sum + job.eligibleStudents, 0);
  const newVacanciesThisWeek = jobOpportunities.filter(job => job.status === 'new').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">
          TPO Dashboard
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Training & Placement Officer - Manage placements, track opportunities, and monitor student success
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="glossy-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Eligible Students</p>
                <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{totalEligibleStudents}</h3>
                <div className="flex items-center gap-1 mt-2">
                  <Target className="w-3 h-3 text-[rgb(var(--color-success))]" />
                  <span className="text-xs text-[rgb(var(--color-text-secondary))]">for current vacancies</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[rgb(var(--color-success-light))]">
                <Award className="w-6 h-6 text-[rgb(var(--color-success))]" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="glossy-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Active Job Opportunities</p>
                <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{totalJobOpportunities}</h3>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUpRight className="w-3 h-3 text-[rgb(var(--color-success))]" />
                  <span className="text-xs text-[rgb(var(--color-success))]">+{newVacanciesThisWeek} new this week</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[rgb(var(--color-primary-light))]">
                <Briefcase className="w-6 h-6 text-[rgb(var(--color-primary))]" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="glossy-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Alumni in Companies</p>
                <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{totalAlumniCompanies}</h3>
                <div className="flex items-center gap-1 mt-2">
                  <Building2 className="w-3 h-3 text-[rgb(var(--color-info))]" />
                  <span className="text-xs text-[rgb(var(--color-text-secondary))]">{alumniCompanies.length} companies</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[rgb(var(--color-info-light))]">
                <Users className="w-6 h-6 text-[rgb(var(--color-info))]" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="glossy-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Placement Rate</p>
                <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">87%</h3>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUpRight className="w-3 h-3 text-[rgb(var(--color-success))]" />
                  <span className="text-xs text-[rgb(var(--color-success))]">+5% from last year</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[rgb(var(--color-warning-light))]">
                <TrendingUp className="w-6 h-6 text-[rgb(var(--color-warning))]" />
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Job Opportunities & Alumni */}
        <div className="lg:col-span-8 space-y-6">
          {/* New Features Quick Links */}
          <Card className="p-4 bg-gradient-to-r from-[rgb(var(--color-primary)/0.05)] to-transparent">
            <h3 className="text-xs font-bold uppercase tracking-tight text-[rgb(var(--color-text-primary))] mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[rgb(var(--color-primary))]" />
              New Features (Release 0-2)
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <Button variant="outline" className="justify-start text-xs h-9" onClick={() => onNavigate?.('tpo-offers')}>
                <FileText className="w-3.5 h-3.5 mr-2" /> Offer Validation
              </Button>
              <Button variant="outline" className="justify-start text-xs h-9" onClick={() => onNavigate?.('tpo-schedule')}>
                <Calendar className="w-3.5 h-3.5 mr-2" /> Schedule Drives
              </Button>
              <Button variant="outline" className="justify-start text-xs h-9" onClick={() => onNavigate?.('campaigns')}>
                <MessageSquare className="w-3.5 h-3.5 mr-2" /> Campaigns
              </Button>
              <Button variant="outline" className="justify-start text-xs h-9" onClick={() => onNavigate?.('alumni')}>
                <Users className="w-3.5 h-3.5 mr-2" /> Alumni Tracking
              </Button>
            </div>
          </Card>

          {/* Active Job Opportunities */}
          <Card className="glossy-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[rgb(var(--color-text-primary))]">Active Job Opportunities</h2>
                <p className="text-sm text-[rgb(var(--color-text-tertiary))]">Current openings and vacancies</p>
              </div>
              <Button size="sm" variant="secondary">
                View All
              </Button>
            </div>

            <div className="space-y-3">
              {jobOpportunities.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] transition-all hover:shadow-lg bg-[rgb(var(--color-surface))]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">{job.role}</h3>
                        {getStatusBadge(job.status)}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-[rgb(var(--color-text-secondary))]">
                        <div className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          <span>{job.company}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{job.eligibleStudents} eligible</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[rgb(var(--color-primary))]">{job.package}</p>
                      <Button size="sm" variant="ghost" className="mt-2">
                        Manage
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* Alumni Working in Companies */}
          <Card className="glossy-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[rgb(var(--color-text-primary))]">Alumni in Top Companies</h2>
                <p className="text-sm text-[rgb(var(--color-text-tertiary))]">Alumni distribution across industries</p>
              </div>
              <Button size="sm" variant="secondary">
                View All
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {alumniCompanies.map((company, index) => (
                <motion.div
                  key={company.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] transition-all hover:shadow-lg bg-[rgb(var(--color-surface))]"
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={company.logo} 
                      alt={company.company}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">{company.company}</h3>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">{company.industry}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-[rgb(var(--color-primary))]">{company.alumniCount}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">alumni</p>
                      {company.recentHires > 0 && (
                        <div className="flex items-center gap-1 mt-1">
                          <Sparkles className="w-3 h-3 text-[rgb(var(--color-success))]" />
                          <span className="text-xs text-[rgb(var(--color-success))]">+{company.recentHires} new</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column - Notifications */}
        <div className="lg:col-span-4">
          <Card className="glossy-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              <h2 className="text-lg font-bold text-[rgb(var(--color-text-primary))]">Recent Activity</h2>
            </div>
            <p className="text-sm text-[rgb(var(--color-text-tertiary))] mb-4">
              New vacancies and important updates
            </p>

            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {notifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 rounded-xl border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] transition-all bg-[rgb(var(--color-surface))] cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${getNotificationColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-1">
                        {notification.title}
                      </h4>
                      <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-2">
                        {notification.message}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-[rgb(var(--color-text-tertiary))]">
                        <Clock className="w-3 h-3" />
                        <span>{notification.time}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <Button 
              variant="ghost" 
              className="w-full mt-4"
            >
              View All Notifications
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};