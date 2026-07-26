import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BarChart3, TrendingUp, Users, Briefcase, Award, Target, Download,
  Filter, Calendar, ArrowUp, ArrowDown, PieChart, LineChart, Eye,
  Share2, Settings, RefreshCw
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { useToast } from '../ui/Toast';

interface DashboardMetric {
  label: string;
  value: number | string;
  change?: number;
  trend?: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
}

export const AnalyticsReportingComplete: React.FC = () => {
  const toast = useToast();
  const [dateRange, setDateRange] = useState<'week' | 'month' | 'year'>('month');
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  // Mock Data
  const placementFunnel = [
    { stage: 'Eligible', count: 450 },
    { stage: 'Applied', count: 280 },
    { stage: 'Shortlisted', count: 145 },
    { stage: 'Interviewed', count: 98 },
    { stage: 'Offered', count: 72 },
    { stage: 'Joined', count: 65 }
  ];

  const metrics: DashboardMetric[] = [
    {
      label: 'Total Placed',
      value: '65 students',
      change: 12,
      trend: 'up',
      icon: <Award className="w-5 h-5" />,
      color: 'text-[rgb(var(--color-success))]'
    },
    {
      label: 'Placement Rate',
      value: '87%',
      change: 5,
      trend: 'up',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'text-[rgb(var(--color-info))]'
    },
    {
      label: 'Avg Package',
      value: '12.5 LPA',
      change: 3,
      trend: 'up',
      icon: <BarChart3 className="w-5 h-5" />,
      color: 'text-[rgb(var(--color-primary))]'
    },
    {
      label: 'Active Companies',
      value: '45',
      change: 8,
      trend: 'up',
      icon: <Briefcase className="w-5 h-5" />,
      color: 'text-[rgb(var(--color-warning))]'
    },
    {
      label: 'Job Postings',
      value: '128',
      change: -2,
      trend: 'down',
      icon: <Target className="w-5 h-5" />,
      color: 'text-[rgb(var(--color-secondary))]'
    },
    {
      label: 'Active Students',
      value: '450',
      change: 15,
      trend: 'up',
      icon: <Users className="w-5 h-5" />,
      color: 'text-[rgb(var(--color-info))]'
    }
  ];

  const departmentStats = [
    { dept: 'CSE', eligible: 150, placed: 145, avgPackage: 15.2, rate: 96.7 },
    { dept: 'ECE', eligible: 120, placed: 98, avgPackage: 11.8, rate: 81.7 },
    { dept: 'Mechanical', eligible: 180, placed: 132, avgPackage: 9.5, rate: 73.3 }
  ];

  const companyStats = [
    { company: 'Google', placements: 8, avgPackage: 18.5, rating: 4.9 },
    { company: 'Microsoft', placements: 6, avgPackage: 17.2, rating: 4.8 },
    { company: 'Amazon', placements: 7, avgPackage: 16.8, rating: 4.7 },
    { company: 'Meta', placements: 5, avgPackage: 17.5, rating: 4.9 },
    { company: 'Apple', placements: 4, avgPackage: 18.0, rating: 4.8 }
  ];

  const sourceOfHire = [
    { source: 'Campus Posting', count: 42, percentage: 64.6 },
    { source: 'Alumni Referral', count: 16, percentage: 24.6 },
    { source: 'Off-Campus', count: 7, percentage: 10.8 }
  ];

  const monthlyTrend = [
    { month: 'Jan', placements: 4, applications: 120 },
    { month: 'Feb', placements: 8, applications: 156 },
    { month: 'Mar', placements: 12, applications: 189 },
    { month: 'Apr', placements: 15, applications: 220 },
    { month: 'May', placements: 18, applications: 235 },
    { month: 'Jun', placements: 8, applications: 245 }
  ];

  const handleExport = (format: 'pdf' | 'excel') => {
    toast.success('Export Started', `Generating ${format.toUpperCase()} report...`);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-1">
          Analytics & Reporting
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Comprehensive placement analytics and insights
        </p>
      </div>

      {/* Controls */}
      <div className="flex gap-2 flex-wrap items-center">
        <div className="flex gap-1 border border-[rgb(var(--color-border))] rounded-lg p-1">
          {['week', 'month', 'year'].map(range => (
            <button
              key={range}
              onClick={() => setDateRange(range as any)}
              className={`px-3 py-1 rounded text-sm font-medium transition-all capitalize ${
                dateRange === range
                  ? 'bg-[rgb(var(--color-primary))] text-white'
                  : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
        <div className="flex gap-2 ml-auto">
          <Button size="sm" variant="outline" onClick={() => handleExport('pdf')}>
            <Download className="w-4 h-4 mr-1" />
            PDF
          </Button>
          <Button size="sm" variant="outline" onClick={() => handleExport('excel')}>
            <Download className="w-4 h-4 mr-1" />
            Excel
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric, idx) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="p-5 cursor-pointer hover:shadow-lg transition-all">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-1">{metric.label}</p>
                  <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{metric.value}</h3>
                  {metric.change && (
                    <div className="flex items-center gap-1 mt-2">
                      {metric.trend === 'up' ? (
                        <ArrowUp className="w-3 h-3 text-[rgb(var(--color-success))]" />
                      ) : (
                        <ArrowDown className="w-3 h-3 text-[rgb(var(--color-error))]" />
                      )}
                      <span className={`text-xs font-medium ${
                        metric.trend === 'up'
                          ? 'text-[rgb(var(--color-success))]'
                          : 'text-[rgb(var(--color-error))]'
                      }`}>
                        {Math.abs(metric.change)}% {metric.trend === 'up' ? 'increase' : 'decrease'}
                      </span>
                    </div>
                  )}
                </div>
                <div className={`p-3 rounded-lg ${metric.color} bg-opacity-10`}>
                  {metric.icon}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Placement Funnel */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card className="p-6">
          <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-4">Placement Funnel</h3>
          <div className="space-y-3">
            {placementFunnel.map((item, idx) => {
              const percentage = (item.count / placementFunnel[0].count) * 100;
              return (
                <div key={item.stage}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{item.stage}</span>
                    <span className="text-sm text-[rgb(var(--color-text-secondary))]">{item.count} ({Math.round(percentage)}%)</span>
                  </div>
                  <div className="w-full bg-[rgb(var(--color-border))] rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))] h-3 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </motion.div>

      {/* Department Comparison */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="p-6">
          <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-4">Department Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgb(var(--color-border))]">
                  <th className="text-left py-2 font-medium text-[rgb(var(--color-text-secondary))]">Department</th>
                  <th className="text-right py-2 font-medium text-[rgb(var(--color-text-secondary))]">Eligible</th>
                  <th className="text-right py-2 font-medium text-[rgb(var(--color-text-secondary))]">Placed</th>
                  <th className="text-right py-2 font-medium text-[rgb(var(--color-text-secondary))]">Rate</th>
                  <th className="text-right py-2 font-medium text-[rgb(var(--color-text-secondary))]">Avg Package</th>
                </tr>
              </thead>
              <tbody>
                {departmentStats.map(stat => (
                  <tr key={stat.dept} className="border-b border-[rgb(var(--color-border))]">
                    <td className="py-3 font-medium text-[rgb(var(--color-text-primary))]">{stat.dept}</td>
                    <td className="text-right text-[rgb(var(--color-text-secondary))]">{stat.eligible}</td>
                    <td className="text-right text-[rgb(var(--color-text-primary))] font-semibold">{stat.placed}</td>
                    <td className="text-right">
                      <Badge className="bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]">
                        {stat.rate}%
                      </Badge>
                    </td>
                    <td className="text-right font-semibold text-[rgb(var(--color-primary))]">{stat.avgPackage} LPA</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      {/* Top Companies */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Card className="p-6">
          <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-4">Top Hiring Companies</h3>
          <div className="space-y-3">
            {companyStats.map(company => (
              <div key={company.company} className="flex items-center justify-between p-3 bg-[rgb(var(--color-background-secondary))] rounded-lg">
                <div className="flex-1">
                  <p className="font-semibold text-[rgb(var(--color-text-primary))]">{company.company}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-[rgb(var(--color-text-secondary))]">{company.placements} placements</span>
                    <span className="text-xs text-[rgb(var(--color-text-secondary))]">•</span>
                    <span className="text-xs text-[rgb(var(--color-text-secondary))]">Avg: {company.avgPackage} LPA</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-lg ${
                          i < Math.floor(company.rating)
                            ? 'text-yellow-500'
                            : 'text-[rgb(var(--color-border))]'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Source of Hire */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <Card className="p-6">
          <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-4">Source of Hire Breakdown</h3>
          <div className="space-y-3">
            {sourceOfHire.map(source => (
              <div key={source.source}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{source.source}</span>
                  <span className="text-sm font-semibold text-[rgb(var(--color-primary))]">{source.count} ({source.percentage}%)</span>
                </div>
                <div className="w-full bg-[rgb(var(--color-border))] rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      source.source === 'Campus Posting'
                        ? 'bg-[rgb(var(--color-success))]'
                        : source.source === 'Alumni Referral'
                        ? 'bg-[rgb(var(--color-primary))]'
                        : 'bg-[rgb(var(--color-info))]'
                    }`}
                    style={{ width: `${source.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Monthly Trend */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
        <Card className="p-6">
          <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-4">Monthly Trend</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[rgb(var(--color-border))]">
                  <th className="text-left py-2 font-medium text-[rgb(var(--color-text-secondary))]">Month</th>
                  <th className="text-right py-2 font-medium text-[rgb(var(--color-text-secondary))]">Placements</th>
                  <th className="text-right py-2 font-medium text-[rgb(var(--color-text-secondary))]">Applications</th>
                  <th className="text-right py-2 font-medium text-[rgb(var(--color-text-secondary))]">Conversion</th>
                </tr>
              </thead>
              <tbody>
                {monthlyTrend.map(month => (
                  <tr key={month.month} className="border-b border-[rgb(var(--color-border))]">
                    <td className="py-3 font-medium text-[rgb(var(--color-text-primary))]">{month.month}</td>
                    <td className="text-right text-[rgb(var(--color-text-primary))] font-semibold">{month.placements}</td>
                    <td className="text-right text-[rgb(var(--color-text-secondary))]">{month.applications}</td>
                    <td className="text-right">
                      <span className="font-semibold text-[rgb(var(--color-success))]">
                        {Math.round((month.placements / month.applications) * 100)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
