import React from 'react';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase, MapPin, DollarSign, Clock, Building2, Search, Filter,
  Bookmark, Send, TrendingUp, Star, Check, Sparkles, Target, X, Award,
  ExternalLink, ChevronRight, BarChart3, AlertCircle, Zap, Users,
  Calendar, FileText, Download, Share2, ArrowUp, Percent, Lock, Eye
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../ui/Toast';
import { calculateDeterministicMatch } from '../../utils/matching';
import { students, jobs, alumni } from '../../data/dummy';

interface ScoredJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: { min: number; max: number; currency: string };
  skills: string[];
  department: string;
  deadline: Date;
  description: string;
  matchScore: number;
  matchBreakdown: any;
}

export const StudentDashboardComplete: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<'jobs' | 'resume' | 'interview' | 'alumni' | 'analytics'>('jobs');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState<string>('all');
  const [filterSalary, setFilterSalary] = useState<string>('all');
  const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<string>>(new Set());
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set());
  const [selectedJob, setSelectedJob] = useState<ScoredJob | null>(null);
  const [showScoreDetail, setShowScoreDetail] = useState(false);

  // Get current student profile
  const currentStudent = useMemo(() => {
    return students[0]; // Using first student as logged-in user
  }, []);

  // Compute match scores for all jobs
  const scoredJobs = useMemo(() => {
    return jobs.map(job => {
      const match = calculateDeterministicMatch(
        {
          skills: currentStudent.skills,
          cgpa: currentStudent.cgpa,
          department: currentStudent.department,
          projectTags: currentStudent.projects.map(p => p.skills[0])
        },
        {
          id: job.id,
          skills: job.skills,
          minimumCgpa: job.cgpaMin,
          eligibleDepartments: job.departments,
          projectTags: ['full-stack', 'cloud', 'database'] // mock tags
        }
      );
      return {
        ...job,
        matchScore: match.score,
        matchBreakdown: match
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
  }, [currentStudent]);

  // Filter jobs
  const filteredJobs = useMemo(() => {
    return scoredJobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = filterDepartment === 'all' || job.departments.includes(filterDepartment);
      const matchesSalary = filterSalary === 'all' || true; // Simplified
      return matchesSearch && matchesDept && matchesSalary;
    });
  }, [scoredJobs, searchQuery, filterDepartment, filterSalary]);

  const handleApply = (jobId: string) => {
    setAppliedJobs(prev => new Set([...prev, jobId]));
    toast.success('Applied Successfully', 'Your application has been submitted!');
  };

  const handleBookmark = (jobId: string) => {
    setBookmarkedJobs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) newSet.delete(jobId);
      else newSet.add(jobId);
      return newSet;
    });
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-1">
          Student Dashboard
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Welcome, {currentStudent.name} • CSE • CGPA: {currentStudent.cgpa}
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-[rgb(var(--color-primary))]">{currentStudent.applications}</div>
            <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Applications</div>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-[rgb(var(--color-success))]">{bookmarkedJobs.size}</div>
            <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Bookmarked</div>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-[rgb(var(--color-warning))]">42%</div>
            <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Profile</div>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-[rgb(var(--color-info))]">8</div>
            <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Interviews</div>
          </Card>
        </motion.div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-[rgb(var(--color-border))]">
        {[
          { id: 'jobs', label: 'Job Discovery', icon: Briefcase },
          { id: 'resume', label: 'Resume', icon: FileText },
          { id: 'interview', label: 'Mock Interview', icon: Sparkles },
          { id: 'alumni', label: 'Alumni', icon: Users },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-3 font-medium border-b-2 transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))]'
                : 'border-transparent text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Job Discovery Tab */}
      <AnimatePresence mode="wait">
        {activeTab === 'jobs' && (
          <motion.div key="jobs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="space-y-4">
              {/* Search & Filters */}
              <div className="flex gap-2 flex-wrap">
                <div className="flex-1 min-w-[200px]">
                  <Input
                    placeholder="Search jobs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    prefix={<Search className="w-4 h-4" />}
                  />
                </div>
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="px-3 py-2 border border-[rgb(var(--color-border))] rounded-lg text-sm"
                >
                  <option value="all">All Departments</option>
                  <option value="CSE">CSE</option>
                  <option value="ECE">ECE</option>
                  <option value="Mechanical">Mechanical</option>
                </select>
              </div>

              {/* Job Cards */}
              <div className="space-y-3">
                {filteredJobs.map((job, idx) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => {
                      setSelectedJob(job);
                      setShowScoreDetail(true);
                    }}
                  >
                    <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">{job.title}</h3>
                            {job.matchScore >= 85 && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                          </div>
                          <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-2">{job.company}</p>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="outline">{job.salary}</Badge>
                            <Badge variant="outline"><Clock className="w-3 h-3 mr-1" />{new Date(job.deadline).toLocaleDateString()}</Badge>
                            <Badge variant="outline">{job.applicants} applied</Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-[rgb(var(--color-primary))]">{job.matchScore}%</div>
                          <div className="text-xs text-[rgb(var(--color-text-secondary))]">Match</div>
                          <div className="flex gap-1 mt-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleBookmark(job.id);
                              }}
                            >
                              <Bookmark className={`w-4 h-4 ${bookmarkedJobs.has(job.id) ? 'fill-current' : ''}`} />
                            </Button>
                            <Button
                              size="sm"
                              variant="primary"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleApply(job.id);
                              }}
                              disabled={appliedJobs.has(job.id)}
                            >
                              {appliedJobs.has(job.id) ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Score Detail Modal */}
            {showScoreDetail && selectedJob && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setShowScoreDetail(false)}
                className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white dark:bg-[rgb(var(--color-background-secondary))] rounded-xl max-w-md w-full p-6 space-y-4"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="font-bold text-lg">{selectedJob.title}</h2>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">{selectedJob.company}</p>
                    </div>
                    <button onClick={() => setShowScoreDetail(false)}>
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="bg-[rgb(var(--color-primary-light))] p-4 rounded-lg">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[rgb(var(--color-primary))]">{selectedJob.matchScore}%</div>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">Match Score</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Skills Match</span>
                        <span className="text-sm">{selectedJob.matchBreakdown.skills.earned}/60</span>
                      </div>
                      <div className="w-full bg-[rgb(var(--color-border))] rounded-full h-2">
                        <div
                          className="bg-[rgb(var(--color-primary))] h-2 rounded-full"
                          style={{ width: `${(selectedJob.matchBreakdown.skills.earned / 60) * 100}%` }}
                        />
                      </div>
                      {selectedJob.matchBreakdown.skills.matched.length > 0 && (
                        <p className="text-xs text-[rgb(var(--color-success))] mt-1">
                          ✓ Matched: {selectedJob.matchBreakdown.skills.matched.join(', ')}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">CGPA</span>
                        <span className="text-sm">{selectedJob.matchBreakdown.cgpa.earned}/20</span>
                      </div>
                      <div className="w-full bg-[rgb(var(--color-border))] rounded-full h-2">
                        <div
                          className="bg-[rgb(var(--color-success))] h-2 rounded-full"
                          style={{ width: `${(selectedJob.matchBreakdown.cgpa.earned / 20) * 100}%` }}
                        />
                      </div>
                      <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                        Your CGPA: {currentStudent.cgpa} ({selectedJob.matchBreakdown.cgpa.eligible ? '✓ Eligible' : '✗ Below minimum'})
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Projects</span>
                        <span className="text-sm">{selectedJob.matchBreakdown.projects.earned}/20</span>
                      </div>
                      <div className="w-full bg-[rgb(var(--color-border))] rounded-full h-2">
                        <div
                          className="bg-[rgb(var(--color-info))] h-2 rounded-full"
                          style={{ width: `${(selectedJob.matchBreakdown.projects.earned / 20) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {selectedJob.matchBreakdown.eligibility.reasons.length > 0 && (
                    <div className="bg-[rgb(var(--color-warning-light))] p-3 rounded-lg">
                      <p className="text-sm font-medium text-[rgb(var(--color-warning))]">Eligibility Notes</p>
                      {selectedJob.matchBreakdown.eligibility.reasons.map((reason, i) => (
                        <p key={i} className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">• {reason}</p>
                      ))}
                    </div>
                  )}

                  <Button className="w-full" onClick={() => {
                    handleApply(selectedJob.id);
                    setShowScoreDetail(false);
                  }}>
                    {appliedJobs.has(selectedJob.id) ? 'Already Applied' : 'Apply Now'}
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Resume Tab */}
        {activeTab === 'resume' && (
          <motion.div key="resume" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="space-y-4">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Resume Manager</h3>
                <div className="space-y-3">
                  <div className="p-4 border border-[rgb(var(--color-border))] rounded-lg flex items-center justify-between">
                    <div>
                      <p className="font-medium">Resume v1 (Primary)</p>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">{currentStudent.skills.length} skills • {currentStudent.projects.length} projects</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Edit</Button>
                      <Button size="sm" variant="outline"><Download className="w-4 h-4" /></Button>
                    </div>
                  </div>
                </div>
                <Button className="w-full mt-4">Upload New Resume</Button>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Skills Verification</h3>
                <div className="space-y-2">
                  {currentStudent.skills.map(skill => (
                    <div key={skill} className="flex items-center justify-between p-2 bg-[rgb(var(--color-background-secondary))] rounded">
                      <span className="text-sm">{skill}</span>
                      <Check className="w-4 h-4 text-[rgb(var(--color-success))]" />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Interview Tab */}
        {activeTab === 'interview' && (
          <motion.div key="interview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="space-y-4">
              <Card className="p-6 text-center">
                <Sparkles className="w-12 h-12 mx-auto mb-4 text-[rgb(var(--color-primary))]" />
                <h3 className="font-semibold mb-2">AI Mock Interview</h3>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
                  Practice interviews with AI based on your resume and target jobs
                </p>
                <Button className="w-full">Start Interview Session</Button>
              </Card>

              <Card className="p-6">
                <h3 className="font-semibold mb-4">Past Sessions</h3>
                <div className="space-y-2">
                  <div className="p-3 bg-[rgb(var(--color-background-secondary))] rounded flex items-center justify-between">
                    <div className="text-sm">
                      <p className="font-medium">React Technical Interview</p>
                      <p className="text-xs text-[rgb(var(--color-text-secondary))]">Completed 2 days ago</p>
                    </div>
                    <Badge variant="outline">87% Ready</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {/* Alumni Tab */}
        {activeTab === 'alumni' && (
          <motion.div key="alumni" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="grid gap-4">
              {alumni.slice(0, 6).map(alumnus => (
                <Card key={alumnus.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold">{alumnus.name}</h3>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">{alumnus.title} at {alumnus.company}</p>
                      {alumnus.mentoring && (
                        <Badge className="mt-2" variant="outline">Available for Mentoring</Badge>
                      )}
                    </div>
                    <Button size="sm" variant="primary">Request Mentoring</Button>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="grid gap-4">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Your Statistics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-[rgb(var(--color-border))]">
                    <span className="text-sm">Applications Sent</span>
                    <span className="font-semibold">{currentStudent.applications}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-[rgb(var(--color-border))]">
                    <span className="text-sm">Shortlisted</span>
                    <span className="font-semibold">4</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-[rgb(var(--color-border))]">
                    <span className="text-sm">Interviews Scheduled</span>
                    <span className="font-semibold">2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Offers Received</span>
                    <span className="font-semibold text-[rgb(var(--color-success))]">1</span>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
