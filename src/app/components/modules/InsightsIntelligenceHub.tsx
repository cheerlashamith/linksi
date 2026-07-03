import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  Target, 
  Users, 
  Award, 
  Sparkles, 
  Building2, 
  Briefcase,
  ChevronRight,
  PieChart,
  LineChart,
  Activity,
  ArrowUpRight,
  Zap,
  Star,
  Brain,
  CheckCircle as CheckCircleIcon
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';

function CheckCircle(props: any) { return <CheckCircleIcon {...props} />; }

export function PersonalPerformance() {
  const { user } = useAuth();
  const performanceScore = 84;
  const linkedInData = {
    connections: 342,
    endorsements: 87,
    recommendations: 12,
  };

  const performanceMetrics = [
    { label: 'Skills Profile', value: '88/100', icon: Zap, color: 'blue' },
    { label: 'Engagement', value: '92/100', icon: Activity, color: 'green' },
    { label: 'Academic Fit', value: '85/100', icon: Brain, color: 'purple' },
    { label: 'Market Readiness', value: '78/100', icon: Target, color: 'orange' },
  ];

  return (
    <motion.div
      key="performance"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="space-y-8"
    >
      {/* Performance Overview Card */}
      <Card className="bg-gradient-to-br from-[#C8102E]/5 via-[#9B0020]/5 to-[#C8102E]/5 border-[#C8102E]/10">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="relative w-40 h-40 mb-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="rgb(var(--color-border))" strokeWidth="8" fill="none" />
                <motion.circle
                  cx="80" cy="80" r="70"
                  stroke="rgb(var(--color-primary))"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 440 }}
                  animate={{ strokeDashoffset: 440 - (440 * performanceScore) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  style={{ strokeDasharray: 440 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-[rgb(var(--color-primary))]">{performanceScore}</span>
                <span className="text-xs font-bold text-[rgb(var(--color-text-tertiary))]">RATING</span>
              </div>
            </div>
            <Badge variant="success" className="mb-2">Top 8% in {user?.department || 'Engineering'}</Badge>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="mb-2">Performance Intelligence</h3>
              <p className="text-[rgb(var(--color-text-secondary))] text-sm">
                Your score is calculated based on skill depth, profile completeness, LinkedIn engagement, and academic performance. You've improved by <span className="text-green-500 font-bold">+5.2%</span> since last month.
              </p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {performanceMetrics.map((metric, i) => {
                const Icon = metric.icon;
                return (
                  <div key={i} className="bg-[rgb(var(--color-surface))] p-4 rounded-xl border border-[rgb(var(--color-border))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className={`w-4 h-4 text-${metric.color}-500`} />
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">{metric.label}</span>
                    </div>
                    <span className="text-lg font-bold">{metric.value}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Skill Analysis */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h4 className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-[#C8102E]" />
              Skill Gap Analysis
            </h4>
            <Button variant="outline" size="sm">Update Profile</Button>
          </div>
          <div className="space-y-6">
            {[
              { skill: 'React / Frontend', score: 92, status: 'Mastered' },
              { skill: 'Node.js / Backend', score: 85, status: 'Proficient' },
              { skill: 'Cloud Architecture', score: 45, status: 'Learning' },
              { skill: 'System Design', score: 68, status: 'Intermediate' },
            ].map((s, i) => (
              <div key={i}>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <span className="text-sm font-semibold">{s.skill}</span>
                    <span className="ml-2 text-xs text-[rgb(var(--color-text-tertiary))]">{s.status}</span>
                  </div>
                  <span className="text-xs font-bold">{s.score}%</span>
                </div>
                <div className="h-1.5 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-${s.score > 80 ? 'green' : s.score > 60 ? 'blue' : 'orange'}-500`}
                    initial={{ width: 0 }}
                    animate={{ width: `${s.score}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* LinkedIn Stats */}
        <Card>
          <h4 className="flex items-center gap-2 mb-6">
            <Star className="w-5 h-5 text-yellow-500" />
            Social Influence
          </h4>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#0077B5]/5 border border-[#0077B5]/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#0077B5] flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold">LinkedIn Network</p>
                  <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Last synced: 2h ago</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-black">{linkedInData.connections}</p>
                  <p className="text-[10px] text-[rgb(var(--color-text-tertiary))] uppercase">Connections</p>
                </div>
                <div>
                  <p className="text-2xl font-black">{linkedInData.endorsements}</p>
                  <p className="text-[10px] text-[rgb(var(--color-text-tertiary))] uppercase">Endorsements</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[rgb(var(--color-text-tertiary))] uppercase">Recent Achievements</p>
              {[
                'Added 12 new endorsements',
                'Completed "Advanced React" certification',
                'Ranked in top 5% for Python skills',
              ].map((a, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}

export function MarketAnalytics() {
  const marketStats = [
    { label: 'Placement Rate', value: '94.2%', icon: TrendingUp, color: 'rgb(var(--color-success))' },
    { label: 'Avg. Package', value: '$128K', icon: Sparkles, color: 'rgb(var(--color-primary))' },
    { label: 'Top Recruiters', value: '234+', icon: Building2, color: 'rgb(var(--color-info))' },
    { label: 'Active Openings', value: '1,156', icon: Briefcase, color: 'rgb(var(--color-warning))' },
  ];

  const packageRanges = [
    { range: '$150K+', count: 234, percentage: 23 },
    { range: '$120K - $150K', count: 456, percentage: 45 },
    { range: '$90K - $120K', count: 289, percentage: 28 },
    { range: '$60K - $90K', count: 78, percentage: 8 },
  ];

  return (
    <motion.div
      key="career"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8"
    >
      {/* Market Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {marketStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold text-[rgb(var(--color-text-tertiary))] mb-1 uppercase">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${stat.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Package Distribution */}
        <Card>
          <div className="flex items-center justify-between mb-8">
            <h4 className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Salary Distribution (2025)
            </h4>
            <Badge variant="secondary">Global Data</Badge>
          </div>
          <div className="space-y-6">
            {packageRanges.map((range, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{range.range}</span>
                  <span className="text-xs text-[rgb(var(--color-text-tertiary))]">{range.count} students ({range.percentage}%)</span>
                </div>
                <div className="h-2 bg-[rgb(var(--color-border-subtle))] rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[rgb(var(--color-primary))]"
                    initial={{ width: 0 }}
                    animate={{ width: `${range.percentage}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Industry Trends */}
        <Card>
          <div className="flex items-center justify-between mb-8">
            <h4 className="flex items-center gap-2">
              <LineChart className="w-5 h-5 text-green-500" />
              Hiring Growth by Sector
            </h4>
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Projected 2026</span>
          </div>
          <div className="space-y-4">
            {[
              { sector: 'Artificial Intelligence', growth: '+28%', color: 'purple' },
              { sector: 'Cybersecurity', growth: '+22%', color: 'red' },
              { sector: 'Cloud Services', growth: '+15%', color: 'blue' },
              { sector: 'Sustainability Tech', growth: '+12%', color: 'emerald' },
              { sector: 'FinTech', growth: '+9%', color: 'orange' },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-[rgb(var(--color-border-subtle))] border border-[rgb(var(--color-border))]">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full bg-${s.color}-500`} />
                  <span className="text-sm font-medium">{s.sector}</span>
                </div>
                <div className="flex items-center gap-1 text-[rgb(var(--color-success))] font-bold text-sm">
                  <ArrowUpRight className="w-4 h-4" />
                  {s.growth}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      
      {/* Opportunities Banner */}
      <Card className="bg-gradient-to-r from-[rgb(var(--color-primary))] to-[#9B0020] text-white border-none p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
            <h3 className="text-white mb-2">Ready to explore active openings?</h3>
            <p className="text-white/80 text-sm max-w-lg">
              Based on these insights, there are <span className="text-white font-bold">142 jobs</span> currently active that match your high-growth skill areas.
            </p>
          </div>
          <Button className="bg-white text-[rgb(var(--color-primary))] hover:bg-white/90">
            Browse Opportunities
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

export function InsightsIntelligenceHub() {
  const [activeView, setActiveView] = useState<'performance' | 'career'>('performance');

  return (
    <div className="space-y-8">
      {/* Unified Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="mb-2">Insight & Intelligence Hub</h2>
          <p className="text-[rgb(var(--color-text-secondary))]">
            A comprehensive view of your personal performance and the current career landscape
          </p>
        </div>
        
        <div className="flex p-1 bg-[rgb(var(--color-border)/0.3)] rounded-xl w-fit">
          <button
            onClick={() => setActiveView('performance')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeView === 'performance' 
                ? 'bg-[rgb(var(--color-surface))] text-[rgb(var(--color-primary))] shadow-sm' 
                : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
            }`}
          >
            My Performance
          </button>
          <button
            onClick={() => setActiveView('career')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeView === 'career' 
                ? 'bg-[rgb(var(--color-surface))] text-[rgb(var(--color-primary))] shadow-sm' 
                : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
            }`}
          >
            Career Insights
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeView === 'performance' ? <PersonalPerformance /> : <MarketAnalytics />}
      </AnimatePresence>
    </div>
  );
}