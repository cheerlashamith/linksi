import React from 'react';
import { Card } from '../ui/Card';
import { BarChart3, TrendingUp, Users, Target, Activity } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { motion } from 'motion/react';

export const DataReports = () => {
  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">Data & Reports</h1>
        <p className="text-[rgb(var(--color-text-secondary))]">Deep dive into your performance metrics and application analytics.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glossy-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-black flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Application Success Rate
            </h2>
            <Badge variant="primary">Last 6 Months</Badge>
          </div>
          
          <div className="flex items-end justify-between h-48 px-4 gap-2">
            {[45, 60, 55, 80, 70, 95].map((height, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="w-full bg-gradient-to-t from-[rgb(var(--color-primary))] to-[rgb(var(--color-primary-light))] rounded-t-lg relative"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white text-[10px] py-1 px-2 rounded">
                    {height}%
                  </div>
                </motion.div>
                <span className="text-xs text-[rgb(var(--color-text-tertiary))] font-medium">M{i+1}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="glossy-card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-black flex items-center gap-2">
              <Activity className="w-5 h-5 text-[rgb(var(--color-success))]" />
              Skill Progression
            </h2>
            <Badge variant="success">Top 5 Skills</Badge>
          </div>
          
          <div className="space-y-4">
            {[
              { skill: 'React & Frontend', score: 92, color: 'rgb(var(--color-primary))' },
              { skill: 'Data Structures', score: 85, color: 'rgb(var(--color-success))' },
              { skill: 'System Design', score: 78, color: 'rgb(var(--color-warning))' },
              { skill: 'Communication', score: 88, color: 'rgb(var(--color-info))' },
              { skill: 'Cloud (AWS)', score: 70, color: 'rgb(var(--color-secondary))' },
            ].map((item, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-[rgb(var(--color-text-secondary))]">{item.skill}</span>
                  <span className="font-bold text-[rgb(var(--color-text-primary))]">{item.score}%</span>
                </div>
                <div className="h-2 w-full bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.score}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Profile Views', value: '450', icon: Users, trend: '+12%' },
          { label: 'Match Rate', value: '88%', icon: Target, trend: '+5%' },
          { label: 'Avg Rank', value: 'Top 10%', icon: TrendingUp, trend: 'Stable' },
          { label: 'Mock Score', value: '92/100', icon: Activity, trend: '+3 pts' },
        ].map((stat, i) => (
          <Card key={i} className="glossy-card p-6">
            <div className="flex justify-between items-start mb-2">
              <div className="p-2 rounded-lg bg-[rgb(var(--color-primary)/0.1)]">
                <stat.icon className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              </div>
              <Badge variant="outline" className="text-[10px]">{stat.trend}</Badge>
            </div>
            <h3 className="text-2xl font-black text-[rgb(var(--color-text-primary))] mt-2">{stat.value}</h3>
            <p className="text-sm text-[rgb(var(--color-text-tertiary))] font-medium mt-1">{stat.label}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};
