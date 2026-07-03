import React from 'react';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  Building2, 
  GraduationCap, 
  Network, 
  BookOpen,
  Search,
  TrendingUp,
  Users,
  ArrowRight,
  Sparkles,
  Target,
  Globe
} from 'lucide-react';
import { Card } from '../ui/Card';

interface SearchModule {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
  stats?: {
    label: string;
    value: string;
  };
  action: string;
}

interface SearchDashboardProps {
  onNavigate: (moduleId: string) => void;
  userRole: 'student' | 'company' | 'admin';
}

export const SearchDashboard: React.FC<SearchDashboardProps> = ({ onNavigate, userRole }) => {
  const getSearchModules = (): SearchModule[] => {
    if (userRole === 'student') {
      return [
        {
          id: 'jobs',
          title: 'Job Opportunities',
          description: 'Discover and apply to the latest job openings from top companies worldwide',
          icon: Briefcase,
          color: 'rgb(var(--color-primary))',
          gradient: 'from-[#C8102E]/10 to-[#C8102E]/5',
          stats: {
            label: 'Active Openings',
            value: '1,234'
          },
          action: 'Browse Jobs'
        },
        {
          id: 'companies',
          title: 'Companies',
          description: 'Explore profiles of partner companies and their hiring requirements',
          icon: Building2,
          color: 'rgb(var(--color-success))',
          gradient: 'from-green-500/10 to-green-500/5',
          stats: {
            label: 'Partner Companies',
            value: '234'
          },
          action: 'View Companies'
        },
        {
          id: 'alumni',
          title: 'Alumni Network',
          description: 'Connect with alumni working in your dream companies and get career guidance',
          icon: GraduationCap,
          color: 'rgb(var(--color-info))',
          gradient: 'from-[#C8102E]/10 to-[#C8102E]/5',
          stats: {
            label: 'Alumni Members',
            value: '12,847'
          },
          action: 'Connect with Alumni'
        },
        {
          id: 'networking',
          title: 'Networking',
          description: 'Build professional connections and expand your career network',
          icon: Network,
          color: 'rgb(var(--color-warning))',
          gradient: 'from-orange-500/10 to-orange-500/5',
          stats: {
            label: 'Active Users',
            value: '8,456'
          },
          action: 'Start Networking'
        },
        {
          id: 'skills',
          title: 'Courses & Skills',
          description: 'Upskill with industry-relevant courses and certifications',
          icon: BookOpen,
          color: 'rgb(var(--color-secondary))',
          gradient: 'from-pink-500/10 to-pink-500/5',
          stats: {
            label: 'Available Courses',
            value: '567'
          },
          action: 'Explore Courses'
        }
      ];
    } else if (userRole === 'company') {
      return [
        {
          id: 'students',
          title: 'Find Talent',
          description: 'Search and connect with qualified students for your job openings',
          icon: Users,
          color: 'rgb(var(--color-primary))',
          gradient: 'from-[#C8102E]/10 to-[#C8102E]/5',
          stats: {
            label: 'Active Students',
            value: '3,456'
          },
          action: 'Search Candidates'
        }
      ];
    } else {
      return [
        {
          id: 'students',
          title: 'Students',
          description: 'Manage student profiles, placements, and academic records',
          icon: Users,
          color: 'rgb(var(--color-primary))',
          gradient: 'from-[#C8102E]/10 to-[#C8102E]/5',
          stats: {
            label: 'Total Students',
            value: '3,456'
          },
          action: 'Manage Students'
        },
        {
          id: 'companies',
          title: 'Companies',
          description: 'Oversee partner companies and recruitment activities',
          icon: Building2,
          color: 'rgb(var(--color-success))',
          gradient: 'from-green-500/10 to-green-500/5',
          stats: {
            label: 'Partner Companies',
            value: '234'
          },
          action: 'Manage Companies'
        },
        {
          id: 'alumni',
          title: 'Alumni',
          description: 'Monitor alumni network and engagement metrics',
          icon: GraduationCap,
          color: 'rgb(var(--color-info))',
          gradient: 'from-[#C8102E]/10 to-[#C8102E]/5',
          stats: {
            label: 'Alumni Members',
            value: '12,847'
          },
          action: 'View Alumni'
        }
      ];
    }
  };

  const modules = getSearchModules();

  return (
    <div className="space-y-8">
      {/* Top Dashboard - Quick Navigation Tabs */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-4"
      >
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex items-center gap-2 mr-4">
            <Search className="w-5 h-5 text-[rgb(var(--color-primary))]" />
            <h3 className="font-semibold text-[rgb(var(--color-text-primary))] whitespace-nowrap">
              Quick Access:
            </h3>
          </div>
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <motion.button
                key={module.id}
                onClick={() => onNavigate(module.id)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[rgb(var(--color-background))] border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary)/0.05)] transition-all whitespace-nowrap group"
                style={{ 
                  borderColor: `${module.color}20`
                }}
              >
                <Icon 
                  className="w-4 h-4 transition-colors" 
                  style={{ color: module.color }}
                />
                <span className="text-sm font-medium text-[rgb(var(--color-text-primary))] group-hover:text-[rgb(var(--color-primary))]">
                  {module.title}
                </span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[rgb(var(--color-primary)/0.2)] to-[rgb(var(--color-primary)/0.05)] mb-4">
          <Search className="w-8 h-8 text-[rgb(var(--color-primary))]" />
        </div>
        <h1 className="mb-3">Search & Discover</h1>
        <p className="text-lg text-[rgb(var(--color-text-secondary))]">
          Explore opportunities, connect with professionals, and grow your career
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-3xl mx-auto"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
          <input
            type="text"
            placeholder={
              userRole === 'student' 
                ? "Search for jobs, companies, alumni, courses..." 
                : userRole === 'company'
                ? "Search for candidates..."
                : "Search students, companies, alumni..."
            }
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] focus:outline-none focus:border-[rgb(var(--color-primary))] transition-colors"
          />
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        {[
          { label: 'Total Opportunities', value: '1,234', icon: Target, color: 'text-[#C8102E]' },
          { label: 'Active Recruiters', value: '234', icon: Building2, color: 'text-green-600' },
          { label: 'Success Rate', value: '94.2%', icon: TrendingUp, color: 'text-[#C8102E]' }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            className="bg-[rgb(var(--color-surface))] rounded-xl p-4 border border-[rgb(var(--color-border))]"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-current/10 to-current/5 flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-semibold text-[rgb(var(--color-text-primary))]">
                  {stat.value}
                </div>
                <div className="text-xs text-[rgb(var(--color-text-tertiary))]">
                  {stat.label}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Module Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module, index) => {
          const Icon = module.icon;
          
          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer"
              onClick={() => onNavigate(module.id)}
            >
              <Card className="h-full relative overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${module.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                <div className="relative p-6 flex flex-col h-full">
                  {/* Icon */}
                  <div className="mb-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="inline-flex items-center justify-center w-14 h-14 rounded-xl"
                      style={{ 
                        backgroundColor: `${module.color}15`,
                        color: module.color 
                      }}
                    >
                      <Icon className="w-7 h-7" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <h3 className="mb-2 group-hover:text-[rgb(var(--color-primary))] transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4 flex-1">
                    {module.description}
                  </p>

                  {/* Stats */}
                  {module.stats && (
                    <div className="mb-4 pb-4 border-b border-[rgb(var(--color-border))]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                          {module.stats.label}
                        </span>
                        <span className="text-lg font-semibold" style={{ color: module.color }}>
                          {module.stats.value}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Action Button */}
                  <motion.button
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-[rgb(var(--color-border-subtle))] group-hover:bg-[rgb(var(--color-primary)/0.1)] transition-colors"
                  >
                    <span className="text-sm font-medium text-[rgb(var(--color-text-primary))] group-hover:text-[rgb(var(--color-primary))]">
                      {module.action}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[rgb(var(--color-text-tertiary))] group-hover:text-[rgb(var(--color-primary))]" />
                  </motion.button>
                </div>

                {/* Sparkle Effect on Hover */}
                <motion.div
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <Sparkles className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                </motion.div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Featured Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-[rgb(var(--color-primary)/0.1)] to-[rgb(var(--color-secondary)/0.1)] rounded-2xl p-8 border border-[rgb(var(--color-border))]"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))] flex items-center justify-center">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="mb-1">Expand Your Network</h3>
              <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                Connect with professionals from {modules.length}+ categories worldwide
              </p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-xl bg-[rgb(var(--color-primary))] text-white font-medium hover:bg-[rgb(var(--color-primary-dark))] transition-colors"
          >
            Get Started
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};