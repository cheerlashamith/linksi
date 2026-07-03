import React, { useState } from 'react';
import { 
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TrendingUp, Download, Calendar } from 'lucide-react';
import { Button } from '../ui/Button';

// Sample data
const placementTrendData = [
  { month: 'Jan', placed: 45, applied: 120, offers: 52 },
  { month: 'Feb', placed: 52, applied: 135, offers: 61 },
  { month: 'Mar', placed: 78, applied: 180, offers: 89 },
  { month: 'Apr', placed: 95, applied: 210, offers: 108 },
  { month: 'May', placed: 112, applied: 245, offers: 125 },
  { month: 'Jun', placed: 145, applied: 280, offers: 162 },
  { month: 'Jul', placed: 168, applied: 315, offers: 185 },
  { month: 'Aug', placed: 192, applied: 340, offers: 215 },
];

const departmentData = [
  { name: 'CSE', placed: 245, total: 260, percentage: 94.2 },
  { name: 'ECE', placed: 198, total: 220, percentage: 90.0 },
  { name: 'ME', placed: 156, total: 180, percentage: 86.7 },
  { name: 'EEE', placed: 142, total: 165, percentage: 86.1 },
  { name: 'Civil', placed: 98, total: 120, percentage: 81.7 },
];

const salaryDistribution = [
  { range: '0-50K', count: 145, color: '#C8102E' },
  { range: '50-100K', count: 412, color: '#9B0020' },
  { range: '100-150K', count: 856, color: '#E8C0C8' },
  { range: '150-200K', count: 624, color: '#10b981' },
  { range: '200K+', count: 310, color: '#f59e0b' },
];

const jobCategoryData = [
  { name: 'Software Development', value: 45, color: '#C8102E' },
  { name: 'Data Science', value: 25, color: '#9B0020' },
  { name: 'Product Management', value: 12, color: '#E8C0C8' },
  { name: 'Consulting', value: 8, color: '#10b981' },
  { name: 'Others', value: 10, color: '#f59e0b' },
];

const applicationProgressData = [
  { week: 'Week 1', applied: 35, screening: 12, interview: 5, offer: 2 },
  { week: 'Week 2', applied: 48, screening: 22, interview: 10, offer: 4 },
  { week: 'Week 3', applied: 62, screening: 35, interview: 18, offer: 8 },
  { week: 'Week 4', applied: 78, screening: 45, interview: 25, offer: 12 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg p-3 shadow-xl">
        <p className="text-xs font-bold text-[rgb(var(--color-text-primary))] mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            <span className="font-semibold">{entry.name}:</span> {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const PlacementTrendChart: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'6m' | '1y' | 'all'>('6m');

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-1">
            Placement Trends
          </h3>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
            Applications vs Placements over time
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-[rgb(var(--color-border-subtle))] rounded-lg p-1">
            <button
              onClick={() => setTimeRange('6m')}
              className={`px-3 py-1 text-xs font-bold rounded transition-colors ${
                timeRange === '6m'
                  ? 'bg-[rgb(var(--color-primary))] text-white'
                  : 'text-[rgb(var(--color-text-secondary))]'
              }`}
            >
              6M
            </button>
            <button
              onClick={() => setTimeRange('1y')}
              className={`px-3 py-1 text-xs font-bold rounded transition-colors ${
                timeRange === '1y'
                  ? 'bg-[rgb(var(--color-primary))] text-white'
                  : 'text-[rgb(var(--color-text-secondary))]'
              }`}
            >
              1Y
            </button>
            <button
              onClick={() => setTimeRange('all')}
              className={`px-3 py-1 text-xs font-bold rounded transition-colors ${
                timeRange === 'all'
                  ? 'bg-[rgb(var(--color-primary))] text-white'
                  : 'text-[rgb(var(--color-text-secondary))]'
              }`}
            >
              All
            </button>
          </div>
          <Button variant="ghost" size="sm">
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={placementTrendData}>
          <defs>
            <linearGradient id="colorPlaced" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C8102E" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#C8102E" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorApplied" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#9B0020" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#9B0020" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
          <XAxis 
            dataKey="month" 
            stroke="rgb(var(--color-text-tertiary))"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="rgb(var(--color-text-tertiary))"
            style={{ fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ fontSize: '12px' }}
            iconType="circle"
          />
          <Area 
            type="monotone" 
            dataKey="applied" 
            stroke="#9B0020" 
            fillOpacity={1}
            fill="url(#colorApplied)"
            name="Applied"
          />
          <Area 
            type="monotone" 
            dataKey="placed" 
            stroke="#C8102E" 
            fillOpacity={1}
            fill="url(#colorPlaced)"
            name="Placed"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
};

export const DepartmentComparisonChart: React.FC = () => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-1">
            Department Comparison
          </h3>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
            Placement rates by department
          </p>
        </div>
        <Badge variant="success" className="text-xs">
          <TrendingUp className="w-3 h-3 mr-1" />
          +8.5%
        </Badge>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={departmentData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
          <XAxis 
            dataKey="name" 
            stroke="rgb(var(--color-text-tertiary))"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="rgb(var(--color-text-tertiary))"
            style={{ fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ fontSize: '12px' }}
            iconType="square"
          />
          <Bar dataKey="placed" fill="#C8102E" name="Placed" radius={[8, 8, 0, 0]} />
          <Bar dataKey="total" fill="#e5e7eb" name="Total Students" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export const SalaryDistributionChart: React.FC = () => {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-1">
          Salary Distribution
        </h3>
        <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
          Package ranges across all placements
        </p>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={salaryDistribution} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
          <XAxis 
            type="number"
            stroke="rgb(var(--color-text-tertiary))"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            type="category"
            dataKey="range"
            stroke="rgb(var(--color-text-tertiary))"
            style={{ fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" name="Students" radius={[0, 8, 8, 0]}>
            {salaryDistribution.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export const JobCategoryPieChart: React.FC = () => {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-1">
          Job Categories
        </h3>
        <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
          Distribution by role type
        </p>
      </div>
      
      <div className="flex items-center gap-6">
        <ResponsiveContainer width="60%" height={250}>
          <PieChart>
            <Pie
              data={jobCategoryData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              label={({ name, value }) => `${value}%`}
              labelLine={false}
            >
              {jobCategoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        
        <div className="flex-1 space-y-2">
          {jobCategoryData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-[rgb(var(--color-text-secondary))]">
                  {item.name}
                </span>
              </div>
              <span className="text-xs font-bold text-[rgb(var(--color-text-primary))]">
                {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export const ApplicationFunnelChart: React.FC = () => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-1">
            Application Progress
          </h3>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
            Weekly funnel tracking
          </p>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={applicationProgressData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
          <XAxis 
            dataKey="week" 
            stroke="rgb(var(--color-text-tertiary))"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="rgb(var(--color-text-tertiary))"
            style={{ fontSize: '12px' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            wrapperStyle={{ fontSize: '12px' }}
            iconType="line"
          />
          <Line 
            type="monotone" 
            dataKey="applied" 
            stroke="#C8102E" 
            strokeWidth={2}
            dot={{ r: 4 }}
            name="Applied"
          />
          <Line 
            type="monotone" 
            dataKey="screening" 
            stroke="#9B0020" 
            strokeWidth={2}
            dot={{ r: 4 }}
            name="Screening"
          />
          <Line 
            type="monotone" 
            dataKey="interview" 
            stroke="#06b6d4" 
            strokeWidth={2}
            dot={{ r: 4 }}
            name="Interview"
          />
          <Line 
            type="monotone" 
            dataKey="offer" 
            stroke="#10b981" 
            strokeWidth={2}
            dot={{ r: 4 }}
            name="Offer"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};