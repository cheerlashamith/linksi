import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Download, 
  Calendar, 
  Filter,
  BarChart3,
  PieChart,
  Activity,
  Target
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { 
  PlacementTrendChart, 
  DepartmentComparisonChart, 
  SalaryDistributionChart,
  JobCategoryPieChart,
  ApplicationFunnelChart
} from '../charts/PlacementCharts';

export const AdvancedAnalytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  const metrics = [
    {
      label: 'Application Success Rate',
      value: '68%',
      change: '+5.2%',
      trend: 'up',
      icon: Target,
      color: 'text-[#C8102E]'
    },
    {
      label: 'Interview Conversion',
      value: '42%',
      change: '+3.1%',
      trend: 'up',
      icon: Activity,
      color: 'text-[#C8102E]'
    },
    {
      label: 'Avg Response Time',
      value: '4.2 days',
      change: '-0.8 days',
      trend: 'up',
      icon: Calendar,
      color: 'text-[#C8102E]'
    },
    {
      label: 'Market Value Index',
      value: '8.5/10',
      change: '+0.3',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-orange-600'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-2 flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-[rgb(var(--color-primary))]" />
            Advanced Analytics
          </h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Deep insights into your placement journey
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-[rgb(var(--color-border-subtle))] rounded-lg p-1">
            {['7d', '30d', '90d', '1y'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range as any)}
                className={`px-3 py-1.5 text-xs font-bold rounded transition-colors ${
                  timeRange === range
                    ? 'bg-[rgb(var(--color-primary))] text-white'
                    : 'text-[rgb(var(--color-text-secondary))]'
                }`}
              >
                {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : range === '90d' ? '90 Days' : '1 Year'}
              </button>
            ))}
          </div>
          <Button variant="secondary" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="secondary" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg bg-${metric.color.split('-')[1]}-50 dark:bg-${metric.color.split('-')[1]}-950/20 flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${metric.color}`} />
                </div>
                <Badge variant={metric.trend === 'up' ? 'success' : 'destructive'} className="text-[10px]">
                  {metric.change}
                </Badge>
              </div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] uppercase tracking-wide mb-2">
                {metric.label}
              </p>
              <p className="text-3xl font-black text-[rgb(var(--color-text-primary))]">
                {metric.value}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PlacementTrendChart />
        <DepartmentComparisonChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalaryDistributionChart />
        <JobCategoryPieChart />
      </div>

      <ApplicationFunnelChart />

      {/* Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-4">
            Skills Gap Analysis
          </h3>
          <div className="space-y-3">
            {[
              { skill: 'System Design', gap: 35, color: 'bg-red-500' },
              { skill: 'Cloud (AWS/Azure)', gap: 28, color: 'bg-orange-500' },
              { skill: 'Kubernetes', gap: 42, color: 'bg-yellow-500' },
              { skill: 'GraphQL', gap: 18, color: 'bg-green-500' },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-[rgb(var(--color-text-primary))]">{item.skill}</span>
                  <span className="text-[rgb(var(--color-text-tertiary))]">{item.gap}% gap</span>
                </div>
                <div className="w-full h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.color}`}
                    style={{ width: `${100 - item.gap}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-4">
            Best Time to Apply
          </h3>
          <div className="space-y-3">
            {[
              { day: 'Monday', success: 72, applications: 45 },
              { day: 'Tuesday', success: 68, applications: 52 },
              { day: 'Wednesday', success: 75, applications: 48 },
              { day: 'Thursday', success: 71, applications: 41 },
              { day: 'Friday', success: 58, applications: 38 },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-[rgb(var(--color-text-primary))]">{item.day}</span>
                    <span className="text-green-600">{item.success}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-600"
                      style={{ width: `${item.success}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-4">
            Market Insights
          </h3>
          <div className="space-y-4">
            <div className="p-3 bg-[#FDF2F4] dark:bg-[#C8102E]/10 rounded-lg">
              <p className="text-xs font-bold text-[#C8102E] dark:text-[#C8102E]/80 mb-1">
                🔥 High Demand
              </p>
              <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                ML Engineers seeing 45% more job postings this month
              </p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <p className="text-xs font-bold text-green-700 dark:text-green-300 mb-1">
                💰 Salary Trend
              </p>
              <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                Average packages up 12% compared to last year
              </p>
            </div>
            <div className="p-3 bg-[#FDF2F4] dark:bg-[#C8102E]/10 rounded-lg">
              <p className="text-xs font-bold text-[#C8102E] dark:text-[#C8102E]/80 mb-1">
                📈 Growth Area
              </p>
              <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                Remote positions increased by 35% this quarter
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Comparison Section */}
      <Card className="p-6">
        <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-6">
          Your Performance vs Department Average
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { metric: 'Applications Sent', you: 24, avg: 18, percentile: 75 },
            { metric: 'Interview Rate', you: 42, avg: 35, percentile: 68 },
            { metric: 'Offer Conversion', you: 8, avg: 12, percentile: 45 },
          ].map((item, index) => (
            <div key={index} className="text-center">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] uppercase tracking-wide mb-3">
                {item.metric}
              </p>
              <div className="flex items-end justify-center gap-4 mb-3">
                <div>
                  <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">You</p>
                  <p className="text-3xl font-black text-[rgb(var(--color-primary))]">{item.you}</p>
                </div>
                <div className="pb-1">
                  <p className="text-lg font-semibold text-[rgb(var(--color-text-tertiary))]">vs</p>
                </div>
                <div>
                  <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Avg</p>
                  <p className="text-3xl font-black text-[rgb(var(--color-text-secondary))]">{item.avg}</p>
                </div>
              </div>
              <Badge 
                variant={item.percentile >= 50 ? 'success' : 'destructive'} 
                className="text-[10px]"
              >
                {item.percentile}th Percentile
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};