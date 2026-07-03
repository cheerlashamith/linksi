import React from 'react';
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
  Flame
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';

// Scoring Summary Component (Compact Preview)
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

// Analytics Summary Component (Compact Preview)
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

// Job Notifications Component (Side Panel)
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
    // Mark as read
    setNotifications(prev => 
      prev.map(n => n.id === notification.id ? { ...n, read: true } : n)
    );

    // Navigate based on notification type
    if (notification.action === 'jobs') {
      onNavigate?.('jobs');
    } else if (notification.action === 'applications') {
      onNavigate?.('applications');
    } else {
      // For other actions, go to notifications
      onNavigate?.('notifications');
    }
  };

  return (
    <Card className="h-full border-[rgb(var(--color-border))] flex flex-col">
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

// Hot Topics / Updates Feed Component (LinkedIn-style, Read-only)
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
    <div className="space-y-4">
      <div className="flex items-center gap-2 px-1">
        <Flame className="w-4 h-4 text-orange-500" />
        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[rgb(var(--color-text-tertiary))]">Hot Topics & Updates</h4>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {updates.map((update) => {
          const Icon = update.icon;
          return (
            <Card key={update.id} className="group hover:border-[rgb(var(--color-primary)/0.3)] transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-[rgb(var(--color-border-subtle))]">
                    <Icon className="w-3.5 h-3.5 text-[rgb(var(--color-text-secondary))]" />
                  </div>
                  <span className="text-[10px] font-bold text-[rgb(var(--color-text-tertiary))]">{update.source}</span>
                </div>
                <Badge variant="outline" className="text-[9px] h-4 px-1.5 border-[rgb(var(--color-border))]">{update.category}</Badge>
              </div>
              <h5 className="text-sm font-bold text-[rgb(var(--color-text-primary))] mb-2 group-hover:text-[rgb(var(--color-primary))] transition-colors line-clamp-1">
                {update.title}
              </h5>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] leading-relaxed mb-4 line-clamp-2">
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

export const DashboardView = ({ onNavigate }: { onNavigate?: (module: string) => void }) => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-2">Dashboard</h1>
        <p className="text-[rgb(var(--color-text-secondary))]">Track your placement journey and career insights</p>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-9 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ScoringSummary />
            <AnalyticsSummary />
          </div>

          {/* Quick Action / Status */}
          <Card className="bg-gradient-to-r from-[rgb(var(--color-primary))] to-[#9B0020] border-none p-6 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Target className="w-32 h-32" />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2 text-white">Ready for your next move?</h3>
              <p className="text-white/90 text-sm mb-6 max-w-md">
                We've identified 14 new opportunities that match your technical power and market standing.
              </p>
              <Button 
                onClick={() => onNavigate?.('jobs')}
                className="bg-white !text-black font-bold hover:bg-white/90 px-6"
              >
                Explore Jobs <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        </div>

        {/* Side Panel (Notifications) */}
        <div className="lg:col-span-3">
          <JobNotificationsPanel onNavigate={onNavigate} />
        </div>
      </div>

      {/* Hot Topics Section (Bottom) */}
      <HotTopicsFeed />
    </div>
  );
};