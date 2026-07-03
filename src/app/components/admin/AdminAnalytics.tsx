import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp, Users, Briefcase, Building2, Calendar, Target,
  ArrowUpRight, ArrowDownRight, BarChart3, PieChart, Download,
  Filter, Activity, Award, GraduationCap, Clock
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart
} from 'recharts';

export function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');

  const placementTrendData = [
    { month: 'Jan', placements: 25, applications: 320, offers: 45 },
    { month: 'Feb', placements: 32, applications: 380, offers: 52 },
    { month: 'Mar', placements: 28, applications: 350, offers: 48 },
    { month: 'Apr', placements: 45, applications: 420, offers: 68 },
    { month: 'May', placements: 52, applications: 480, offers: 75 },
    { month: 'Jun', placements: 48, applications: 450, offers: 70 },
  ];

  const departmentData = [
    { name: 'Computer Science', students: 450, placed: 340 },
    { name: 'MBA', students: 280, placed: 210 },
    { name: 'Data Science', students: 220, placed: 175 },
    { name: 'Commerce', students: 180, placed: 115 },
    { name: 'Engineering', students: 320, placed: 245 },
  ];

  const packageDistribution = [
    { range: '0-5 LPA', count: 45 },
    { range: '5-10 LPA', count: 120 },
    { range: '10-15 LPA', count: 95 },
    { range: '15-20 LPA', count: 56 },
    { range: '20+ LPA', count: 40 },
  ];

  const companyTypeData = [
    { name: 'MNCs', value: 145, color: '#3b82f6' },
    { name: 'Startups', value: 89, color: '#10b981' },
    { name: 'Product', value: 67, color: '#f59e0b' },
    { name: 'Service', value: 112, color: '#8b5cf6' },
  ];

  const topRecruiters = [
    { company: 'Google', hires: 28, avgPackage: 28.0, growth: 15.5 },
    { company: 'Microsoft', hires: 24, avgPackage: 24.5, growth: 12.3 },
    { company: 'Amazon', hires: 35, avgPackage: 22.0, growth: 18.7 },
    { company: 'Flipkart', hires: 42, avgPackage: 18.5, growth: 22.1 },
    { company: 'Deloitte', hires: 18, avgPackage: 12.5, growth: 8.4 },
  ];

  const stats = {
    totalPlacements: 356,
    placementRate: 71.5,
    avgPackage: 8.5,
    highestPackage: 28.0,
    activeStudents: 892,
    totalCompanies: 156,
    monthlyGrowth: 12.5,
    satisfactionRate: 94.2
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">Analytics Dashboard</h1>
          <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
            Comprehensive placement and recruitment insights
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-4 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
          <Button variant="primary" size="md">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 rounded-lg bg-green-500/10">
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <Badge variant="success">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +{stats.monthlyGrowth}%
            </Badge>
          </div>
          <h3 className="text-3xl font-bold text-[rgb(var(--color-text-primary))] mb-1">{stats.totalPlacements}</h3>
          <p className="text-sm text-[rgb(var(--color-text-secondary))]">Total Placements</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 rounded-lg bg-[#C8102E]/10">
              <TrendingUp className="w-5 h-5 text-[#C8102E]" />
            </div>
            <Badge variant="primary">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +5.2%
            </Badge>
          </div>
          <h3 className="text-3xl font-bold text-[rgb(var(--color-text-primary))] mb-1">{stats.placementRate}%</h3>
          <p className="text-sm text-[rgb(var(--color-text-secondary))]">Placement Rate</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 rounded-lg bg-[#C8102E]/10">
              <Award className="w-5 h-5 text-[#C8102E]" />
            </div>
            <Badge variant="secondary">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +18.5%
            </Badge>
          </div>
          <h3 className="text-3xl font-bold text-[rgb(var(--color-text-primary))] mb-1">₹{stats.avgPackage}L</h3>
          <p className="text-sm text-[rgb(var(--color-text-secondary))]">Average Package</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 rounded-lg bg-orange-500/10">
              <Activity className="w-5 h-5 text-orange-600" />
            </div>
            <Badge variant="warning">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +2.3%
            </Badge>
          </div>
          <h3 className="text-3xl font-bold text-[rgb(var(--color-text-primary))] mb-1">{stats.satisfactionRate}%</h3>
          <p className="text-sm text-[rgb(var(--color-text-secondary))]">Satisfaction Rate</p>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Placement Trends */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">Placement Trends</h3>
            <p className="text-sm text-[rgb(var(--color-text-secondary))]">Monthly placement statistics</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={placementTrendData}>
              <defs>
                <linearGradient id="colorPlacements" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorOffers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(var(--color-border), 0.3)" />
              <XAxis dataKey="month" stroke="rgb(var(--color-text-secondary))" />
              <YAxis stroke="rgb(var(--color-text-secondary))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgb(var(--color-surface))',
                  border: '1px solid rgb(var(--color-border))',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="placements" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPlacements)" />
              <Area type="monotone" dataKey="offers" stroke="#10b981" fillOpacity={1} fill="url(#colorOffers)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Department Performance */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">Department Performance</h3>
            <p className="text-sm text-[rgb(var(--color-text-secondary))]">Student vs placement ratio</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(var(--color-border), 0.3)" />
              <XAxis dataKey="name" stroke="rgb(var(--color-text-secondary))" angle={-15} textAnchor="end" height={80} />
              <YAxis stroke="rgb(var(--color-text-secondary))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgb(var(--color-surface))',
                  border: '1px solid rgb(var(--color-border))',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="students" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="placed" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Package Distribution */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">Package Distribution</h3>
            <p className="text-sm text-[rgb(var(--color-text-secondary))]">Salary range breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={packageDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(var(--color-border), 0.3)" />
              <XAxis type="number" stroke="rgb(var(--color-text-secondary))" />
              <YAxis dataKey="range" type="category" stroke="rgb(var(--color-text-secondary))" width={80} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgb(var(--color-surface))',
                  border: '1px solid rgb(var(--color-border))',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="count" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Company Type Distribution */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">Company Type Distribution</h3>
            <p className="text-sm text-[rgb(var(--color-text-secondary))]">Recruiter categorization</p>
          </div>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <RePieChart>
                <Pie
                  data={companyTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {companyTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgb(var(--color-surface))',
                    border: '1px solid rgb(var(--color-border))',
                    borderRadius: '8px'
                  }}
                />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Top Recruiters */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">Top Recruiters</h3>
          <p className="text-sm text-[rgb(var(--color-text-secondary))]">Companies with highest recruitment activity</p>
        </div>
        <div className="space-y-4">
          {topRecruiters.map((recruiter, index) => (
            <motion.div
              key={recruiter.company}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-xl bg-[rgb(var(--color-surface-raised))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white font-bold">
                  #{index + 1}
                </div>
                <div>
                  <h4 className="font-semibold text-[rgb(var(--color-text-primary))]">{recruiter.company}</h4>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">{recruiter.hires} hires</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm text-[rgb(var(--color-text-tertiary))]">Avg Package</p>
                  <p className="font-semibold text-[rgb(var(--color-text-primary))]">₹{recruiter.avgPackage}L</p>
                </div>
                <Badge variant="success">
                  <ArrowUpRight className="w-3 h-3 mr-1" />
                  +{recruiter.growth}%
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}