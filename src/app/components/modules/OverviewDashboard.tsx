import React from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/Card';
import { TrendingUp, TrendingDown, Users, Building2, GraduationCap, Briefcase } from 'lucide-react';
import { CompanyFeed } from './CompanyFeed';
import { useAuth } from '../../contexts/AuthContext';

export function OverviewDashboard() {
  const { user } = useAuth();
  
  const stats = [
    { 
      label: 'Total Alumni', 
      value: '12,847', 
      change: '+12.5%', 
      trend: 'up',
      icon: Users,
      color: 'rgb(var(--color-primary))'
    },
    { 
      label: 'Partner Companies', 
      value: '234', 
      change: '+8.3%', 
      trend: 'up',
      icon: Building2,
      color: 'rgb(var(--color-success))'
    },
    { 
      label: 'Placement Rate', 
      value: '94.2%', 
      change: '+3.1%', 
      trend: 'up',
      icon: TrendingUp,
      color: 'rgb(var(--color-info))'
    },
    { 
      label: 'Active Students', 
      value: '3,456', 
      change: '-2.4%', 
      trend: 'down',
      icon: GraduationCap,
      color: 'rgb(var(--color-warning))'
    },
  ];
  
  const recentPlacements = [
    { student: 'Sarah Johnson', company: 'Microsoft', role: 'Software Engineer', package: '$125,000', date: '2 days ago' },
    { student: 'Michael Chen', company: 'Google', role: 'Product Manager', package: '$145,000', date: '3 days ago' },
    { student: 'Emily Davis', company: 'Amazon', role: 'Data Scientist', package: '$135,000', date: '5 days ago' },
    { student: 'James Wilson', company: 'Meta', role: 'UX Designer', package: '$115,000', date: '1 week ago' },
  ];
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="mb-2">Overview Dashboard</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Real-time insights and key metrics for alumni and placement activities
        </p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-2">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                    {stat.value}
                  </p>
                  <div className="flex items-center gap-1">
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-[rgb(var(--color-success))]" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-[rgb(var(--color-error))]" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' 
                        ? 'text-[rgb(var(--color-success))]' 
                        : 'text-[rgb(var(--color-error))]'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-[rgb(var(--color-text-tertiary))]">
                      vs last month
                    </span>
                  </div>
                </div>
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      
      {/* Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Placements */}
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3>Recent Placements</h3>
            <button className="text-sm text-[rgb(var(--color-primary))] hover:underline">
              View all
            </button>
          </div>
          <div className="space-y-4">
            {recentPlacements.map((placement, index) => (
              <div key={index} className="flex items-start gap-4 pb-4 border-b border-[rgb(var(--color-border))] last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-full bg-[rgb(var(--color-primary-light))] flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[rgb(var(--color-text-primary))] mb-1">
                    {placement.student}
                  </p>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    {placement.role} at {placement.company}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs font-medium text-[rgb(var(--color-success))]">
                      {placement.package}
                    </span>
                    <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                      {placement.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        
        {/* Top Hiring Companies */}
        <Card>
          <div className="mb-4">
            <h3>Top Hiring Companies</h3>
          </div>
          <div className="space-y-4">
            {[
              { company: 'Microsoft', hires: 45, growth: '+12%' },
              { company: 'Google', hires: 38, growth: '+8%' },
              { company: 'Amazon', hires: 34, growth: '+15%' },
              { company: 'Meta', hires: 29, growth: '+5%' },
              { company: 'Apple', hires: 25, growth: '+10%' },
            ].map((company, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[rgb(var(--color-border-subtle))] flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-[rgb(var(--color-text-secondary))]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">
                      {company.company}
                    </p>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                      {company.hires} hires this year
                    </p>
                  </div>
                </div>
                <span className="text-sm font-medium text-[rgb(var(--color-success))]">
                  {company.growth}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Company Feed Section */}
      {user?.role === 'student' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <CompanyFeed onApply={(postId) => console.log('Apply to post:', postId)} />
        </motion.div>
      )}
    </div>
  );
}