import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Plus, 
  Check, 
  DollarSign, 
  MapPin, 
  Users, 
  TrendingUp,
  Award,
  Heart,
  Zap,
  Shield,
  Star,
  Building2
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  salary: { min: number; max: number };
  location: string;
  remote: boolean;
  culture: number; // 1-10
  growth: number; // 1-10
  workLife: number; // 1-10
  benefits: string[];
  teamSize: string;
  funding: string;
  reviews: number;
  match: number;
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'Google',
    logo: 'G',
    salary: { min: 185, max: 225 },
    location: 'Mountain View, CA',
    remote: true,
    culture: 9,
    growth: 10,
    workLife: 7,
    benefits: ['Health Insurance', '401K Match', 'Stock Options', 'Unlimited PTO', 'Free Meals'],
    teamSize: '50-100',
    funding: 'Public',
    reviews: 4.5,
    match: 95
  },
  {
    id: '2',
    title: 'Product Manager',
    company: 'Microsoft',
    logo: 'M',
    salary: { min: 172, max: 210 },
    location: 'Redmond, WA',
    remote: true,
    culture: 8,
    growth: 9,
    workLife: 8,
    benefits: ['Health Insurance', '401K Match', 'Stock Options', 'Gym Membership', 'Parental Leave'],
    teamSize: '20-50',
    funding: 'Public',
    reviews: 4.3,
    match: 92
  },
  {
    id: '3',
    title: 'ML Engineer',
    company: 'Meta',
    logo: 'M',
    salary: { min: 178, max: 215 },
    location: 'Menlo Park, CA',
    remote: false,
    culture: 8,
    growth: 10,
    workLife: 6,
    benefits: ['Health Insurance', '401K Match', 'RSUs', 'Transportation', 'Learning Budget'],
    teamSize: '30-60',
    funding: 'Public',
    reviews: 4.1,
    match: 88
  },
  {
    id: '4',
    title: 'Data Scientist',
    company: 'Apple',
    logo: 'A',
    salary: { min: 175, max: 208 },
    location: 'Cupertino, CA',
    remote: false,
    culture: 9,
    growth: 8,
    workLife: 7,
    benefits: ['Health Insurance', '401K Match', 'Product Discounts', 'Wellness Program', 'Commuter Benefits'],
    teamSize: '15-30',
    funding: 'Public',
    reviews: 4.4,
    match: 90
  },
];

const criteria = [
  { key: 'salary', label: 'Salary Range', icon: DollarSign },
  { key: 'location', label: 'Location', icon: MapPin },
  { key: 'culture', label: 'Culture Score', icon: Heart },
  { key: 'growth', label: 'Growth Potential', icon: TrendingUp },
  { key: 'workLife', label: 'Work-Life Balance', icon: Zap },
  { key: 'benefits', label: 'Benefits', icon: Shield },
  { key: 'teamSize', label: 'Team Size', icon: Users },
  { key: 'reviews', label: 'Company Reviews', icon: Star },
];

export const JobComparison: React.FC = () => {
  const [selectedJobs, setSelectedJobs] = useState<Job[]>([mockJobs[0], mockJobs[1]]);
  const [isSelectingJob, setIsSelectingJob] = useState(false);
  const [selectingIndex, setSelectingIndex] = useState<number | null>(null);

  const addJob = (index: number) => {
    setSelectingIndex(index);
    setIsSelectingJob(true);
  };

  const selectJob = (job: Job) => {
    if (selectingIndex !== null) {
      const newJobs = [...selectedJobs];
      newJobs[selectingIndex] = job;
      setSelectedJobs(newJobs);
    }
    setIsSelectingJob(false);
    setSelectingIndex(null);
  };

  const removeJob = (index: number) => {
    const newJobs = [...selectedJobs];
    newJobs.splice(index, 1);
    setSelectedJobs(newJobs);
  };

  const renderValue = (job: Job, criterionKey: string) => {
    switch (criterionKey) {
      case 'salary':
        return `$${job.salary.min}K - $${job.salary.max}K`;
      case 'location':
        return (
          <div>
            <p className="text-sm">{job.location}</p>
            {job.remote && <Badge variant="success" className="text-[9px] mt-1">Remote</Badge>}
          </div>
        );
      case 'culture':
      case 'growth':
      case 'workLife':
        return (
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))]"
                style={{ width: `${(job[criterionKey as keyof Job] as number) * 10}%` }}
              />
            </div>
            <span className="text-sm font-bold">{job[criterionKey as keyof Job]}/10</span>
          </div>
        );
      case 'benefits':
        return (
          <div className="space-y-1">
            {(job.benefits as string[]).slice(0, 3).map((benefit, i) => (
              <div key={i} className="flex items-center gap-1 text-xs">
                <Check className="w-3 h-3 text-green-500" />
                {benefit}
              </div>
            ))}
            {job.benefits.length > 3 && (
              <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                +{job.benefits.length - 3} more
              </p>
            )}
          </div>
        );
      case 'teamSize':
        return job.teamSize;
      case 'reviews':
        return (
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-bold">{job.reviews}</span>
          </div>
        );
      default:
        return job[criterionKey as keyof Job];
    }
  };

  const getWinner = (criterionKey: string): number | null => {
    if (selectedJobs.length < 2) return null;

    switch (criterionKey) {
      case 'salary':
        const avgSalaries = selectedJobs.map(j => (j.salary.min + j.salary.max) / 2);
        return avgSalaries.indexOf(Math.max(...avgSalaries));
      case 'culture':
      case 'growth':
      case 'workLife':
      case 'reviews':
        const values = selectedJobs.map(j => j[criterionKey as keyof Job] as number);
        return values.indexOf(Math.max(...values));
      case 'benefits':
        const benefitCounts = selectedJobs.map(j => j.benefits.length);
        return benefitCounts.indexOf(Math.max(...benefitCounts));
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-2">
          Compare Jobs
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Side-by-side comparison to make the right choice
        </p>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Job Cards Row */}
          <div className="grid gap-4 mb-6" style={{ gridTemplateColumns: `200px repeat(${selectedJobs.length}, 1fr)` }}>
            <div /> {/* Empty corner */}
            {selectedJobs.map((job, index) => (
              <Card key={index} className="p-6 relative">
                <button
                  onClick={() => removeJob(index)}
                  className="absolute top-3 right-3 p-1 hover:bg-[rgb(var(--color-border-subtle))] rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                </button>
                
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                  {job.logo}
                </div>
                
                <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-1 text-center">
                  {job.title}
                </h3>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] text-center mb-3">
                  {job.company}
                </p>
                
                <div className="flex items-center justify-center gap-2">
                  <Badge variant="success" className="text-[10px]">
                    {job.match}% Match
                  </Badge>
                </div>
              </Card>
            ))}
            {selectedJobs.length < 3 && (
              <button
                onClick={() => addJob(selectedJobs.length)}
                className="p-6 border-2 border-dashed border-[rgb(var(--color-border))] rounded-xl hover:border-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-primary)/0.05)] transition-all flex flex-col items-center justify-center gap-3 min-h-[240px]"
              >
                <div className="w-12 h-12 rounded-full bg-[rgb(var(--color-primary)/0.1)] flex items-center justify-center">
                  <Plus className="w-6 h-6 text-[rgb(var(--color-primary))]" />
                </div>
                <p className="text-sm font-bold text-[rgb(var(--color-text-secondary))]">
                  Add Job to Compare
                </p>
              </button>
            )}
          </div>

          {/* Comparison Rows */}
          <div className="space-y-2">
            {criteria.map((criterion) => {
              const winnerIndex = getWinner(criterion.key);
              const Icon = criterion.icon;
              
              return (
                <div 
                  key={criterion.key}
                  className="grid gap-4"
                  style={{ gridTemplateColumns: `200px repeat(${selectedJobs.length + (selectedJobs.length < 3 ? 1 : 0)}, 1fr)` }}
                >
                  {/* Criterion Label */}
                  <div className="flex items-center gap-2 py-4">
                    <Icon className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                    <span className="text-sm font-bold text-[rgb(var(--color-text-secondary))]">
                      {criterion.label}
                    </span>
                  </div>
                  
                  {/* Values */}
                  {selectedJobs.map((job, index) => (
                    <Card 
                      key={index}
                      className={`p-4 transition-all ${
                        winnerIndex === index 
                          ? 'border-green-500 bg-green-50 dark:bg-green-950/10' 
                          : ''
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          {renderValue(job, criterion.key)}
                        </div>
                        {winnerIndex === index && (
                          <Award className="w-4 h-4 text-green-500 flex-shrink-0 ml-2" />
                        )}
                      </div>
                    </Card>
                  ))}
                  
                  {selectedJobs.length < 3 && (
                    <div className="p-4" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="grid gap-4 mt-6" style={{ gridTemplateColumns: `200px repeat(${selectedJobs.length}, 1fr)` }}>
            <div />
            {selectedJobs.map((job, index) => (
              <Button key={index} variant="primary" className="w-full">
                Apply to {job.company}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Job Selection Modal */}
      <AnimatePresence>
        {isSelectingJob && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsSelectingJob(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[rgb(var(--color-surface))] rounded-2xl p-6 max-w-2xl w-full border border-[rgb(var(--color-border))] shadow-2xl max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black text-[rgb(var(--color-text-primary))]">
                  Select Job to Compare
                </h3>
                <button
                  onClick={() => setIsSelectingJob(false)}
                  className="text-[rgb(var(--color-text-tertiary))] hover:text-[rgb(var(--color-text-primary))]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockJobs.filter(job => !selectedJobs.find(sj => sj.id === job.id)).map((job) => (
                  <button
                    key={job.id}
                    onClick={() => selectJob(job)}
                    className="p-4 border border-[rgb(var(--color-border))] rounded-xl hover:border-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-border-subtle))] transition-all text-left"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white font-bold">
                        {job.logo}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-sm text-[rgb(var(--color-text-primary))]">
                          {job.title}
                        </h4>
                        <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                          {job.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="success" className="text-[9px]">
                        {job.match}% Match
                      </Badge>
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        ${job.salary.min}K - ${job.salary.max}K
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};