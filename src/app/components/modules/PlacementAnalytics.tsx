import React from 'react';
import { Card } from '../ui/Card';
import { Tabs } from '../ui/Tabs';
import { TrendingUp, DollarSign, Users, Award } from 'lucide-react';

export function PlacementAnalytics() {
  const packageRanges = [
    { range: '$150K+', count: 234, percentage: 23 },
    { range: '$120K - $150K', count: 456, percentage: 45 },
    { range: '$90K - $120K', count: 289, percentage: 28 },
    { range: '$60K - $90K', count: 78, percentage: 8 },
    { range: 'Below $60K', count: 23, percentage: 2 },
  ];
  
  const topRoles = [
    { role: 'Software Engineer', count: 345, avgPackage: '$135K' },
    { role: 'Data Scientist', count: 189, avgPackage: '$142K' },
    { role: 'Product Manager', count: 167, avgPackage: '$148K' },
    { role: 'Business Analyst', count: 134, avgPackage: '$98K' },
    { role: 'UX Designer', count: 98, avgPackage: '$105K' },
  ];
  
  const yearlyTrends = [
    { year: '2020', placements: 856, rate: '89.2%' },
    { year: '2021', placements: 923, rate: '91.5%' },
    { year: '2022', placements: 1012, rate: '92.8%' },
    { year: '2023', placements: 1089, rate: '93.4%' },
    { year: '2024', placements: 1156, rate: '94.2%' },
  ];
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="mb-2">Placement Analytics</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Comprehensive insights into placement trends, packages, and outcomes
        </p>
      </div>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { 
            label: 'Placement Rate', 
            value: '94.2%', 
            icon: TrendingUp,
            color: 'rgb(var(--color-success))'
          },
          { 
            label: 'Average Package', 
            value: '$128K', 
            icon: DollarSign,
            color: 'rgb(var(--color-primary))'
          },
          { 
            label: 'Students Placed', 
            value: '1,156', 
            icon: Users,
            color: 'rgb(var(--color-info))'
          },
          { 
            label: 'Top Offers', 
            value: '234', 
            icon: Award,
            color: 'rgb(var(--color-warning))'
          },
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
              <div className="flex items-start justify-between mb-3">
                <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                  {metric.label}
                </p>
                <div 
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${metric.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: metric.color }} />
                </div>
              </div>
              <p className="text-2xl font-semibold text-[rgb(var(--color-text-primary))]">
                {metric.value}
              </p>
            </Card>
          );
        })}
      </div>
      
      {/* Analytics Tabs */}
      <Tabs
        tabs={[
          {
            id: 'packages',
            label: 'Package Distribution',
            content: (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <h3 className="mb-6">Salary Range Distribution</h3>
                  <div className="space-y-4">
                    {packageRanges.map((range, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-[rgb(var(--color-text-primary))]">
                            {range.range}
                          </span>
                          <span className="text-sm text-[rgb(var(--color-text-secondary))]">
                            {range.count} students ({range.percentage}%)
                          </span>
                        </div>
                        <div className="h-2 bg-[rgb(var(--color-border-subtle))] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[rgb(var(--color-primary))] rounded-full transition-all duration-500"
                            style={{ width: `${range.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
                
                <Card>
                  <h3 className="mb-6">Top Paying Roles</h3>
                  <div className="space-y-4">
                    {topRoles.map((role, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-[rgb(var(--color-border-subtle))] rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-[rgb(var(--color-text-primary))] mb-1">
                            {role.role}
                          </p>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                            {role.count} placements
                          </p>
                        </div>
                        <span className="text-base font-semibold text-[rgb(var(--color-success))]">
                          {role.avgPackage}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            ),
          },
          {
            id: 'trends',
            label: 'Yearly Trends',
            content: (
              <Card>
                <h3 className="mb-6">Placement Trends (2020-2024)</h3>
                <div className="space-y-6">
                  {yearlyTrends.map((year, index) => (
                    <div key={index}>
                      <div className="flex items-end justify-between mb-3">
                        <div>
                          <p className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">
                            {year.year}
                          </p>
                          <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                            {year.placements} students placed
                          </p>
                        </div>
                        <span className="text-2xl font-semibold text-[rgb(var(--color-success))]">
                          {year.rate}
                        </span>
                      </div>
                      <div className="h-12 bg-[rgb(var(--color-border-subtle))] rounded-lg overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-info))] rounded-lg transition-all duration-700"
                          style={{ width: year.rate }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ),
          },
          {
            id: 'industries',
            label: 'Industry Breakdown',
            content: (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { industry: 'Technology', placements: 456, growth: '+15%' },
                  { industry: 'Finance', placements: 234, growth: '+12%' },
                  { industry: 'Consulting', placements: 189, growth: '+8%' },
                  { industry: 'Healthcare', placements: 134, growth: '+18%' },
                  { industry: 'Manufacturing', placements: 98, growth: '+5%' },
                  { industry: 'Retail', placements: 67, growth: '+10%' },
                ].map((industry, index) => (
                  <Card key={index}>
                    <h4 className="mb-3">{industry.industry}</h4>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-2xl font-semibold text-[rgb(var(--color-text-primary))]">
                          {industry.placements}
                        </p>
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                          placements
                        </p>
                      </div>
                      <span className="text-sm font-medium text-[rgb(var(--color-success))]">
                        {industry.growth}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
