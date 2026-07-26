import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Target, 
  Building2, 
  Briefcase,
  Zap,
  Activity,
  Brain,
  Clock,
  BriefcaseIcon,
  Bell,
  Star,
  ChevronRight,
  Globe,
  Newspaper,
  Flame,
  Send,
  FileText,
  Calendar,
  CheckCircle,
  AlertCircle,
  TrendingDown,
  Award,
  Users,
  BarChart3,
  ArrowRight,
  Plus,
  Code
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../ui/Toast';

// Quick Actions Widget - Spacious and Prominent Layout
const QuickActionsWidget = ({ onNavigate }: { onNavigate?: (module: string) => void }) => {
  const toast = useToast();
  
  const actions = [
    { 
      icon: Briefcase, 
      label: 'Apply Jobs', 
      color: 'rgb(var(--color-primary))', 
      bg: 'bg-[#FDF2F4] dark:bg-[#C8102E]/10',
      action: 'jobs'
    },
    { 
      icon: FileText, 
      label: 'Update Resume', 
      color: 'rgb(var(--color-success))', 
      bg: 'bg-green-50 dark:bg-green-950/20',
      action: 'resume-builder'
    },
    { 
      icon: Calendar, 
      label: 'Schedule', 
      color: 'rgb(var(--color-warning))', 
      bg: 'bg-orange-50 dark:bg-orange-950/20',
      action: 'ai-tools'
    },
    { 
      icon: Send, 
      label: 'Message', 
      color: 'rgb(var(--color-tertiary))', 
      bg: 'bg-[#FDF2F4] dark:bg-[#C8102E]/10',
      action: 'notifications'
    },
  ];

  const handleAction = (action: string, label: string) => {
    onNavigate?.(action);
    toast.success(`Navigating to ${label}`, 'Opening in a moment...');
  };

  return (
    <Card className="p-5">
      <h3 className="text-xs font-bold uppercase tracking-tight text-[rgb(var(--color-text-tertiary))] mb-4">
        Quick Actions
      </h3>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <motion.button
            key={index}
            onClick={() => handleAction(action.action, action.label)}
            className={`${action.bg} p-6 rounded-xl hover:scale-105 transition-transform group flex flex-col items-center justify-center min-h-[120px]`}
            whileTap={{ scale: 0.95 }}
          >
            <action.icon 
              className="w-8 h-8 mb-3" 
              style={{ color: action.color }}
            />
            <p className="text-xs font-bold text-[rgb(var(--color-text-primary))] text-center leading-tight">
              {action.label}
            </p>
          </motion.button>
        ))}
      </div>
    </Card>
  );
};

// Progress This Week Widget
const WeeklyProgressWidget = () => {
  const stats = [
    { label: 'Applications', value: 12, change: +3, icon: Send, color: 'text-[#C8102E]' },
    { label: 'Interviews', value: 4, change: +2, icon: Calendar, color: 'text-green-600' },
  ];

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-bold uppercase tracking-tight text-[rgb(var(--color-text-tertiary))]">
          This Week
        </h3>
        <Badge variant="success" className="text-[10px]">+23%</Badge>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, index) => (
          <div key={index} className="p-3 rounded-lg bg-[rgb(var(--color-border-subtle))]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-[rgb(var(--color-surface))] flex items-center justify-center">
                <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} />
              </div>
              <Badge 
                variant={stat.change > 0 ? 'success' : 'destructive'} 
                className="text-[9px] font-bold h-4 px-1.5"
              >
                {stat.change > 0 ? '+' : ''}{stat.change}
              </Badge>
            </div>
            <p className="text-[10px] text-[rgb(var(--color-text-tertiary))] mb-0.5">{stat.label}</p>
            <p className="text-xl font-black text-[rgb(var(--color-text-primary))]">{stat.value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};

// Upcoming Deadlines Widget
const UpcomingDeadlinesWidget = ({ onNavigate }: { onNavigate?: (module: string) => void }) => {
  const deadlines = [
    { 
      title: 'Google SDE Application', 
      time: '2 days left', 
      type: 'application', 
      urgent: true 
    },
    { 
      title: 'Microsoft Interview', 
      time: 'Tomorrow 10:00 AM', 
      type: 'interview', 
      urgent: true 
    },
    { 
      title: 'Amazon Resume Submission', 
      time: '5 days left', 
      type: 'document', 
      urgent: false 
    },
    { 
      title: 'Profile Update Required', 
      time: '1 week left', 
      type: 'task', 
      urgent: false 
    },
  ];

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase tracking-tight text-[rgb(var(--color-text-tertiary))] flex items-center gap-2">
          <Clock className="w-4 h-4 text-red-500" />
          Upcoming Deadlines
        </h3>
        <Badge variant="destructive" className="text-[10px]">2 Urgent</Badge>
      </div>
      <div className="space-y-2">
        {deadlines.map((deadline, index) => (
          <motion.div
            key={index}
            className={`p-3 rounded-lg border transition-all cursor-pointer hover:border-[rgb(var(--color-primary))] ${
              deadline.urgent 
                ? 'border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/10' 
                : 'border-[rgb(var(--color-border))] hover:bg-[rgb(var(--color-border-subtle))]'
            }`}
            whileHover={{ scale: 1.02 }}
            onClick={() => onNavigate?.('jobs')}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-[rgb(var(--color-text-primary))] truncate">
                  {deadline.title}
                </p>
                <p className="text-[10px] text-[rgb(var(--color-text-tertiary))] mt-0.5">
                  {deadline.time}
                </p>
              </div>
              {deadline.urgent && (
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 ml-2" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
      <Button 
        variant="ghost" 
        className="w-full mt-3 text-xs"
        onClick={() => onNavigate?.('calendar')}
      >
        View All Deadlines
      </Button>
    </Card>
  );
};

import { mockApi } from '../../data/syntheticData';
import { JobPosting, Student } from '../../types/domain';

// Recommended Jobs Widget
const RecommendedJobsWidget = ({ onNavigate }: { onNavigate?: (module: string) => void }) => {
  const toast = useToast();
  const { user } = useAuth();
  const [jobs, setJobs] = React.useState<any[]>([]);

  React.useEffect(() => {
    const fetchRecommendations = async () => {
      const allJobs = await mockApi.getJobs();
      const allCompanies = await mockApi.getCompanies();
      const student = await mockApi.getStudentProfile(user?.id || 'u505');

      const studentSkillNames = (student?.skills || []).map(s => s.skillName.toLowerCase());

      const enriched = allJobs.map(job => {
        const company = allCompanies.find(c => c.id === job.companyId);
        let matchScore = 60; // Base score

        // Simple skill matching logic
        if (studentSkillNames.length > 0 && job.requirements) {
          const reqSkills = job.requirements.filter(r => r.type === 'skill').map(r => r.value.toLowerCase());
          if (reqSkills.length > 0) {
            const matches = reqSkills.filter(r => studentSkillNames.includes(r)).length;
            matchScore = 60 + Math.round((matches / reqSkills.length) * 40);
          }
        }

        return {
          title: job.title,
          company: company?.displayName || 'Unknown',
          match: matchScore,
          salary: job.packageFloor ? `₹${(job.packageFloor/100000).toFixed(1)}L+` : 'Not disclosed',
          logo: company?.displayName.charAt(0) || 'C'
        };
      }).sort((a, b) => b.match - a.match).slice(0, 3);

      setJobs(enriched);
    };
    fetchRecommendations();
  }, [user]);

  const handleApply = (jobTitle: string, company: string) => {
    toast.success('Application Started', `Applying for ${jobTitle} at ${company}`);
    setTimeout(() => onNavigate?.('jobs'), 500);
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase tracking-tight text-[rgb(var(--color-text-tertiary))] flex items-center gap-2">
          <Target className="w-4 h-4 text-[rgb(var(--color-primary))]" />
          Recommended for You
        </h3>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate?.('jobs')}
        >
          View All
        </Button>
      </div>
      <div className="space-y-3">
        {jobs.map((job, index) => (
          <div
            key={index}
            className="p-3 rounded-lg border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] transition-all group"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white font-bold flex-shrink-0">
                {job.logo}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[rgb(var(--color-text-primary))] truncate">
                      {job.title}
                    </p>
                    <p className="text-[10px] text-[rgb(var(--color-text-tertiary))]">
                      {job.company} • {job.salary}
                    </p>
                  </div>
                  <Badge variant="success" className="text-[9px] font-bold">
                    {job.match}% Match
                  </Badge>
                </div>
                <Button 
                  variant="primary" 
                  size="sm" 
                  className="w-full mt-2 h-7 text-[10px]"
                  onClick={() => handleApply(job.title, job.company)}
                >
                  Quick Apply
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

// Profile Completion Widget
const ProfileCompletionWidget = ({ onNavigate }: { onNavigate?: (module: string) => void }) => {
  const completion = 75;
  const tasks = [
    { label: 'Upload Profile Picture', done: true },
    { label: 'Add Work Experience', done: true },
    { label: 'Update Skills', done: true },
    { label: 'Add Portfolio Projects', done: false },
    { label: 'Get Endorsements', done: false },
  ];

  const completedTasks = tasks.filter(t => t.done).length;

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase tracking-tight text-[rgb(var(--color-text-tertiary))]">
          Profile Completion
        </h3>
        <span className="text-sm font-black text-[rgb(var(--color-primary))]">
          {completion}%
        </span>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden mb-4">
        <motion.div
          className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))]"
          initial={{ width: 0 }}
          animate={{ width: `${completion}%` }}
          transition={{ duration: 1, delay: 0.2 }}
        />
      </div>

      {/* Tasks */}
      <div className="space-y-2 mb-4">
        {tasks.map((task, index) => (
          <div key={index} className="flex items-center gap-2">
            {task.done ? (
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
            ) : (
              <div className="w-4 h-4 rounded-full border-2 border-[rgb(var(--color-border))] flex-shrink-0" />
            )}
            <span className={`text-xs ${task.done ? 'text-[rgb(var(--color-text-tertiary))] line-through' : 'text-[rgb(var(--color-text-primary))] font-semibold'}`}>
              {task.label}
            </span>
          </div>
        ))}
      </div>

      <Button 
        variant="primary" 
        className="w-full text-xs"
        onClick={() => onNavigate?.('profile')}
      >
        Complete Profile
      </Button>
    </Card>
  );
};

// Existing Components (Scoring, Analytics, Notifications, Hot Topics)
const ScoringSummary = () => {
  const { user } = useAuth();
  const performanceScore = 84;
  
  return (
    <Card className="h-full border-[rgb(var(--color-border))]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase tracking-tight text-[rgb(var(--color-text-tertiary))]">Scoring Summary</h3>
        <Badge variant="success" className="text-[10px]">Top 8%</Badge>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative w-24 h-24">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="48" cy="48" r="42" stroke="rgb(var(--color-border))" strokeWidth="6" fill="none" />
            <motion.circle
              cx="48" cy="48" r="42"
              stroke="rgb(var(--color-primary))"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              initial={{ strokeDashoffset: 264 }}
              animate={{ strokeDashoffset: 264 - (264 * performanceScore) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{ strokeDasharray: 264 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-black text-[rgb(var(--color-primary))]">{performanceScore}</span>
          </div>
        </div>
        
        <div className="flex-1 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-[#C8102E]" />
              <span className="text-xs font-semibold text-[rgb(var(--color-text-secondary))]">Skills</span>
            </div>
            <span className="text-xs font-bold">88/100</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-green-500" />
              <span className="text-xs font-semibold text-[rgb(var(--color-text-secondary))]">Engagement</span>
            </div>
            <span className="text-xs font-bold">92/100</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-3.5 h-3.5 text-[#C8102E]" />
              <span className="text-xs font-semibold text-[rgb(var(--color-text-secondary))]">Academic</span>
            </div>
            <span className="text-xs font-bold">85/100</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

const AnalyticsSummary = () => {
  const marketStats = [
    { label: 'Placement', value: '94.2%', icon: TrendingUp, color: 'rgb(var(--color-success))' },
    { label: 'Avg Package', value: '$128K', icon: Star, color: 'rgb(var(--color-primary))' },
    { label: 'Recruiters', value: '234+', icon: Building2, color: 'rgb(var(--color-info))' },
    { label: 'Openings', value: '1,156', icon: Briefcase, color: 'rgb(var(--color-warning))' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {marketStats.map((stat, i) => (
        <Card key={i} className="p-4 border-[rgb(var(--color-border))]">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[10px] font-bold text-[rgb(var(--color-text-tertiary))] uppercase tracking-wider">{stat.label}</p>
            <stat.icon className="w-3.5 h-3.5" style={{ color: stat.color }} />
          </div>
          <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{stat.value}</p>
        </Card>
      ))}
    </div>
  );
};

const JobNotificationsPanel = ({ onNavigate }: { onNavigate?: (module: string) => void }) => {
  const [notifications, setNotifications] = React.useState([
    {
      id: '1',
      type: 'placement',
      title: 'New Job Opening',
      message: 'TechCorp Solutions is hiring Software Engineers.',
      time: '30m ago',
      color: 'rgb(var(--color-primary))',
      read: false,
      action: 'jobs'
    },
    {
      id: '2',
      type: 'interview',
      title: 'Interview Scheduled',
      message: 'Microsoft interview scheduled for tomorrow.',
      time: '2h ago',
      color: 'rgb(var(--color-warning))',
      read: false,
      action: 'calendar'
    },
    {
      id: '3',
      type: 'application',
      title: 'Status Update',
      message: 'Shortlisted for Google SDE role.',
      time: '5h ago',
      color: 'rgb(var(--color-secondary))',
      read: false,
      action: 'applications'
    },
    {
      id: '4',
      type: 'event',
      title: 'Placement Drive',
      message: 'Amazon drive on campus next week.',
      time: '1d ago',
      color: 'rgb(var(--color-tertiary))',
      read: false,
      action: 'events'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationClick = (notification: typeof notifications[0]) => {
    setNotifications(prev => 
      prev.map(n => n.id === notification.id ? { ...n, read: true } : n)
    );

    if (notification.action === 'jobs') {
      onNavigate?.('jobs');
    } else if (notification.action === 'applications') {
      onNavigate?.('applications');
    } else {
      onNavigate?.('notifications');
    }
  };

  return (
    <Card className="h-[400px] border-[rgb(var(--color-border))] flex flex-col">
      <div className="p-4 border-b border-[rgb(var(--color-border))] flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
          <Bell className="w-4 h-4 text-[rgb(var(--color-primary))]" />
          Job Notifications
        </h3>
        {unreadCount > 0 && (
          <Badge variant="primary" className="text-[10px] h-5 px-2">
            {unreadCount} New
          </Badge>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {notifications.map((n) => (
          <motion.div 
            key={n.id} 
            className={`
              p-3 rounded-lg transition-all cursor-pointer group relative
              ${n.read 
                ? 'hover:bg-[rgb(var(--color-border-subtle))] opacity-75' 
                : 'hover:bg-[rgb(var(--color-border-subtle))] bg-[rgb(var(--color-primary)/0.05)]'
              }
            `}
            onClick={() => handleNotificationClick(n)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {!n.read && (
              <div className="absolute top-3 left-1 w-2 h-2 bg-[rgb(var(--color-primary))] rounded-full animate-pulse" />
            )}
            <div className="flex gap-3">
              <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center bg-[rgb(var(--color-background))] border border-[rgb(var(--color-border))] group-hover:border-[rgb(var(--color-primary))] transition-colors">
                <BriefcaseIcon className="w-4 h-4" style={{ color: n.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <p className={`text-xs truncate ${n.read ? 'font-semibold text-[rgb(var(--color-text-secondary))]' : 'font-bold text-[rgb(var(--color-text-primary))]'}`}>
                    {n.title}
                  </p>
                  <span className="text-[9px] text-[rgb(var(--color-text-tertiary))] flex items-center gap-1 ml-2">
                    <Clock className="w-2.5 h-2.5" />
                    {n.time}
                  </span>
                </div>
                <p className={`text-[10px] leading-relaxed line-clamp-2 ${n.read ? 'text-[rgb(var(--color-text-tertiary))]' : 'text-[rgb(var(--color-text-secondary))]'}`}>
                  {n.message}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="p-3 border-t border-[rgb(var(--color-border))]">
        <Button 
          variant="ghost" 
          className="w-full h-8 text-[10px] font-bold text-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary)/0.1)]"
          onClick={() => onNavigate?.('notifications')}
        >
          View All Notifications
        </Button>
      </div>
    </Card>
  );
};

const HotTopicsFeed = () => {
  const updates = [
    {
      id: '1',
      source: 'Linksi Intelligence',
      title: 'Platform Reaches 15k Alumni Milestone',
      content: 'Our network continues to grow rapidly, providing unparalleled professional connections for our student community.',
      time: '2h ago',
      category: 'Community',
      icon: Globe
    },
    {
      id: '2',
      source: 'TechCorp Solutions',
      title: 'New AI Initiative for 2026 Announced',
      content: 'TechCorp has unveiled its roadmap for generative AI integration across all enterprise services, opening 500+ specialized roles.',
      time: '5h ago',
      category: 'Industry',
      icon: Newspaper
    },
    {
      id: '3',
      source: 'Career Trends',
      title: 'Python and Cloud Skills in Peak Demand',
      content: 'Recent market analysis shows a 35% increase in job postings requiring combined proficiency in Python and AWS/Azure architectures.',
      time: '8h ago',
      category: 'Trending',
      icon: Flame
    }
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-1">
        <Flame className="w-4 h-4 text-orange-500" />
        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[rgb(var(--color-text-tertiary))]">Hot Topics & Updates</h4>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {updates.map((update) => {
          const Icon = update.icon;
          return (
            <Card key={update.id} className="p-3 group hover:border-[rgb(var(--color-primary)/0.3)] transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-[rgb(var(--color-border-subtle))]">
                    <Icon className="w-3.5 h-3.5 text-[rgb(var(--color-text-secondary))]" />
                  </div>
                  <span className="text-[10px] font-bold text-[rgb(var(--color-text-tertiary))]">{update.source}</span>
                </div>
                <Badge variant="outline" className="text-[9px] h-4 px-1.5 border-[rgb(var(--color-border))]">{update.category}</Badge>
              </div>
              <h5 className="text-sm font-bold text-[rgb(var(--color-text-primary))] mb-1.5 group-hover:text-[rgb(var(--color-primary))] transition-colors line-clamp-1">
                {update.title}
              </h5>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] leading-relaxed mb-3 line-clamp-2">
                {update.content}
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-[rgb(var(--color-text-tertiary))]">
                <Clock className="w-3 h-3" />
                {update.time}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// Career Pathway Discovery Widget
const CareerPathwayWidget = ({ onNavigate }: { onNavigate?: (module: string) => void }) => {
  const pathways = [
    {
      id: 'path-1',
      title: 'Full Stack Engineering',
      progress: 65,
      skillsToLearn: ['GraphQL', 'System Design'],
      icon: Code,
      color: 'text-blue-500'
    },
    {
      id: 'path-2',
      title: 'Data Science',
      progress: 30,
      skillsToLearn: ['Python', 'Machine Learning'],
      icon: Activity,
      color: 'text-green-500'
    }
  ];

  return (
    <Card className="p-4 border-[rgb(var(--color-border))]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold uppercase tracking-tight text-[rgb(var(--color-text-tertiary))] flex items-center gap-2">
          <Award className="w-4 h-4 text-[rgb(var(--color-primary))]" />
          Career Pathways
        </h3>
      </div>
      <div className="space-y-4">
        {pathways.map((path) => (
          <div key={path.id} className="p-3 bg-[rgb(var(--color-background))]/50 rounded-xl border border-[rgb(var(--color-border))]">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-sm text-[rgb(var(--color-text-primary))] flex items-center gap-2">
                 <path.icon className={`w-4 h-4 ${path.color}`} />
                 {path.title}
              </h4>
              <span className="text-xs font-bold text-[rgb(var(--color-text-secondary))]">{path.progress}% Match</span>
            </div>
            
            <div className="w-full h-1.5 bg-[rgb(var(--color-border))] rounded-full overflow-hidden mb-3">
              <div className="h-full bg-[rgb(var(--color-primary))]" style={{ width: `${path.progress}%` }} />
            </div>

            <div>
              <p className="text-[10px] text-[rgb(var(--color-text-tertiary))] uppercase font-bold tracking-wider mb-1.5">Missing Skills</p>
              <div className="flex flex-wrap gap-1">
                {path.skillsToLearn.map(skill => (
                  <Badge key={skill} variant="secondary" className="text-[10px] py-0">{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export const DashboardViewEnhanced = ({ onNavigate }: { onNavigate?: (module: string) => void }) => {
  return (
    <div className="space-y-3">
      {/* Header - Compact */}
      <div className="mb-2">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">Dashboard</h1>
        <p className="text-[rgb(var(--color-text-secondary))]">Track your placement journey and career insights</p>
      </div>

      {/* Top Row - Scoring & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <ScoringSummary />
        <AnalyticsSummary />
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-8 space-y-3">
          {/* Quick Actions + Weekly Progress */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <QuickActionsWidget onNavigate={onNavigate} />
            <WeeklyProgressWidget />
          </div>

          {/* CTA Banner - Ultra Slim */}
          <div className="bg-gradient-to-r from-[rgb(var(--color-primary))] to-[#9B0020] border border-[rgb(var(--color-border))] rounded-xl p-2.5 text-white relative overflow-hidden group">
            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 flex-shrink-0" />
                <div>
                  <h3 className="text-xs font-bold text-white leading-none">Ready for your next move?</h3>
                </div>
              </div>
              <Button 
                onClick={() => onNavigate?.('jobs')}
                className="bg-white !text-black font-bold hover:bg-white/90 px-2.5 py-1 text-[9px] whitespace-nowrap h-6 flex items-center gap-1"
              >
                Explore Jobs <ChevronRight className="w-2.5 h-2.5" />
              </Button>
            </div>
          </div>

          {/* Recommended Jobs & Career Pathways Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <RecommendedJobsWidget onNavigate={onNavigate} />
            <CareerPathwayWidget onNavigate={onNavigate} />
          </div>

          {/* New Features Quick Links */}
          <Card className="p-4 bg-gradient-to-r from-[rgb(var(--color-primary)/0.05)] to-transparent">
            <h3 className="text-xs font-bold uppercase tracking-tight text-[rgb(var(--color-text-primary))] mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[rgb(var(--color-primary))]" />
              New Features (Release 0-2)
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <Button variant="outline" className="justify-start text-xs h-9" onClick={() => onNavigate?.('student-offers')}>
                <Briefcase className="w-3.5 h-3.5 mr-2" /> Offer Center
              </Button>
              <Button variant="outline" className="justify-start text-xs h-9" onClick={() => onNavigate?.('resume')}>
                <Lightbulb className="w-3.5 h-3.5 mr-2" /> AI Profile
              </Button>
              <Button variant="outline" className="justify-start text-xs h-9" onClick={() => onNavigate?.('resume-score')}>
                <FileText className="w-3.5 h-3.5 mr-2" /> Resume Score
              </Button>
              <Button variant="outline" className="justify-start text-xs h-9" onClick={() => onNavigate?.('networking')}>
                <Users className="w-3.5 h-3.5 mr-2" /> Networking
              </Button>
            </div>
          </Card>
          
          {/* Hot Topics Section - Moved here to fill left column */}
          <HotTopicsFeed />
        </div>

        {/* Right Column - Sidebar Widgets */}
        <div className="lg:col-span-4 space-y-3">
          <ProfileCompletionWidget onNavigate={onNavigate} />
          <UpcomingDeadlinesWidget onNavigate={onNavigate} />
          <JobNotificationsPanel onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
};