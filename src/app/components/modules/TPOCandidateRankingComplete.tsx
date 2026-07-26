import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase, Users, Trophy, CheckCircle, AlertCircle, Download,
  Filter, Search, Star, TrendingUp, Mail, Phone, FileText, Eye,
  Plus, ChevronRight, Award, Clock, Target, BarChart3
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Input } from '../ui/Input';
import { useToast } from '../ui/Toast';
import { students, jobs } from '../../data/dummy';
import { calculateDeterministicMatch } from '../../utils/matching';

interface RankedCandidate {
  studentId: string;
  studentName: string;
  department: string;
  cgpa: number;
  score: number;
  skillsMatched: string[];
  skillsMissing: string[];
  isShortlisted: boolean;
  interviewScheduled: boolean;
}

export const TPOCandidateRankingComplete: React.FC = () => {
  const toast = useToast();
  const [selectedJob, setSelectedJob] = useState(jobs[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'score' | 'cgpa' | 'name'>('score');
  const [shortlistedCandidates, setShortlistedCandidates] = useState<Set<string>>(new Set());
  const [selectedCandidate, setSelectedCandidate] = useState<RankedCandidate | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  // Calculate match scores for all students for selected job
  const rankedCandidates = useMemo(() => {
    return students.map(student => {
      const match = calculateDeterministicMatch(
        {
          skills: student.skills,
          cgpa: student.cgpa,
          department: student.department,
          projectTags: student.projects.map(p => p.skills[0])
        },
        {
          id: selectedJob.id,
          skills: selectedJob.skills,
          minimumCgpa: selectedJob.cgpaMin,
          eligibleDepartments: selectedJob.departments,
          projectTags: ['full-stack', 'cloud']
        }
      );

      return {
        studentId: student.id,
        studentName: student.name,
        department: student.department,
        cgpa: student.cgpa,
        score: match.score,
        skillsMatched: match.skills.matched,
        skillsMissing: match.skills.missing,
        isShortlisted: shortlistedCandidates.has(student.id),
        interviewScheduled: Math.random() > 0.7
      };
    })
      .filter(c => {
        const matchesSearch = c.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            c.department.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'score') return b.score - a.score;
        if (sortBy === 'cgpa') return b.cgpa - a.cgpa;
        return a.studentName.localeCompare(b.studentName);
      });
  }, [selectedJob, searchQuery, sortBy, shortlistedCandidates]);

  const shortlistedCount = rankedCandidates.filter(c => c.isShortlisted).length;
  const avgScore = Math.round(rankedCandidates.reduce((sum, c) => sum + c.score, 0) / rankedCandidates.length);
  const topScore = rankedCandidates[0]?.score || 0;

  const handleToggleShortlist = (studentId: string) => {
    setShortlistedCandidates(prev => {
      const newSet = new Set(prev);
      if (newSet.has(studentId)) {
        newSet.delete(studentId);
        toast.info('Removed from shortlist');
      } else {
        newSet.add(studentId);
        toast.success('Added to shortlist');
      }
      return newSet;
    });
  };

  const handleScheduleInterview = (studentId: string) => {
    toast.success('Interview Scheduled', 'Calendar invite sent to student');
  };

  const getScoreGrade = (score: number) => {
    if (score >= 85) return { grade: 'A', color: 'text-[rgb(var(--color-success))] bg-[rgb(var(--color-success-light))]' };
    if (score >= 75) return { grade: 'B', color: 'text-[rgb(var(--color-info))] bg-[rgb(var(--color-info-light))]' };
    if (score >= 65) return { grade: 'C', color: 'text-[rgb(var(--color-warning))] bg-[rgb(var(--color-warning-light))]' };
    return { grade: 'D', color: 'text-[rgb(var(--color-text-secondary))] bg-[rgb(var(--color-background-secondary))]' };
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-1">
          Candidate Ranking & Shortlist
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Deterministic match scoring for job postings
        </p>
      </div>

      {/* Job Selector */}
      <Card className="p-4">
        <label className="block text-sm font-medium mb-2">Select Job Posting</label>
        <select
          value={selectedJob.id}
          onChange={(e) => {
            const job = jobs.find(j => j.id === e.target.value);
            if (job) setSelectedJob(job);
          }}
          className="w-full px-3 py-2 border border-[rgb(var(--color-border))] rounded-lg text-sm"
        >
          {jobs.slice(0, 10).map(job => (
            <option key={job.id} value={job.id}>
              {job.title} at {job.company}
            </option>
          ))}
        </select>
      </Card>

      {/* Job Summary */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">{selectedJob.title}</h2>
            <p className="text-sm text-[rgb(var(--color-text-secondary))]">{selectedJob.company}</p>
          </div>
          <Badge variant="outline">{selectedJob.salary}</Badge>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pt-4 border-t border-[rgb(var(--color-border))]">
          <div>
            <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-1">Required Skills</p>
            <p className="font-semibold">{selectedJob.skills.length}</p>
          </div>
          <div>
            <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-1">Min CGPA</p>
            <p className="font-semibold">{selectedJob.cgpaMin}</p>
          </div>
          <div>
            <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-1">Eligible Students</p>
            <p className="font-semibold">{rankedCandidates.length}</p>
          </div>
          <div>
            <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-1">Avg Score</p>
            <p className="font-semibold">{avgScore}%</p>
          </div>
        </div>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-3">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-[rgb(var(--color-primary))]">{topScore}%</div>
            <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Top Score</div>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-[rgb(var(--color-success))]">{shortlistedCount}</div>
            <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Shortlisted</div>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-[rgb(var(--color-info))]">{rankedCandidates.length}</div>
            <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Candidates</div>
          </Card>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="flex gap-2 flex-wrap">
        <Input
          placeholder="Search candidates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 min-w-[200px]"
          prefix={<Search className="w-4 h-4" />}
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="px-3 py-2 border border-[rgb(var(--color-border))] rounded-lg text-sm"
        >
          <option value="score">Sort by Score</option>
          <option value="cgpa">Sort by CGPA</option>
          <option value="name">Sort by Name</option>
        </select>
        <Button>
          <Download className="w-4 h-4 mr-1" />
          Export
        </Button>
      </div>

      {/* Candidates List */}
      <div className="space-y-2">
        {rankedCandidates.map((candidate, idx) => {
          const scoreGrade = getScoreGrade(candidate.score);
          return (
            <motion.div
              key={candidate.studentId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Card
                className="p-4 hover:shadow-md transition-all cursor-pointer"
                onClick={() => {
                  setSelectedCandidate(candidate);
                  setShowDetail(true);
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-[rgb(var(--color-text-primary))] truncate">
                        {candidate.studentName}
                      </h3>
                      {candidate.isShortlisted && (
                        <CheckCircle className="w-4 h-4 text-[rgb(var(--color-success))] flex-shrink-0" />
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">{candidate.department}</Badge>
                      <Badge variant="outline" className="text-xs">CGPA: {candidate.cgpa}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {candidate.skillsMatched.slice(0, 3).map(skill => (
                        <span key={skill} className="text-xs bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))] px-2 py-1 rounded">
                          ✓ {skill}
                        </span>
                      ))}
                      {candidate.skillsMissing.length > 0 && (
                        <span className="text-xs bg-[rgb(var(--color-error-light))] text-[rgb(var(--color-error))] px-2 py-1 rounded">
                          ✗ {candidate.skillsMissing[0]}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${scoreGrade.color} px-3 py-1 rounded`}>
                        {candidate.score}
                      </div>
                      <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Match %</div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleShortlist(candidate.studentId);
                        }}
                        className={`p-2 rounded transition-all ${
                          candidate.isShortlisted
                            ? 'bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]'
                            : 'bg-[rgb(var(--color-background-secondary))] text-[rgb(var(--color-text-secondary))]'
                        }`}
                        title="Add to shortlist"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleScheduleInterview(candidate.studentId);
                        }}
                        className="p-2 rounded bg-[rgb(var(--color-background-secondary))] text-[rgb(var(--color-text-secondary))] transition-all hover:bg-[rgb(var(--color-primary))] hover:text-white"
                        title="Schedule interview"
                      >
                        <Calendar className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Candidate Detail Modal */}
      <AnimatePresence>
        {showDetail && selectedCandidate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDetail(false)}
            className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[rgb(var(--color-background-secondary))] rounded-xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-bold text-lg">{selectedCandidate.studentName}</h2>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">{selectedCandidate.department} • CGPA: {selectedCandidate.cgpa}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[rgb(var(--color-primary))]">{selectedCandidate.score}%</div>
                  <p className="text-xs text-[rgb(var(--color-text-secondary))]">Match Score</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3 bg-[rgb(var(--color-background-secondary))] rounded-lg">
                <div>
                  <p className="text-xs text-[rgb(var(--color-text-secondary))]">Skills Matched</p>
                  <p className="text-2xl font-bold">{selectedCandidate.skillsMatched.length}</p>
                </div>
                <div>
                  <p className="text-xs text-[rgb(var(--color-text-secondary))]">Skills Missing</p>
                  <p className="text-2xl font-bold">{selectedCandidate.skillsMissing.length}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Matched Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCandidate.skillsMatched.map(skill => (
                    <Badge key={skill} className="bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]">
                      ✓ {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {selectedCandidate.skillsMissing.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Missing Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCandidate.skillsMissing.map(skill => (
                      <Badge key={skill} className="bg-[rgb(var(--color-error-light))] text-[rgb(var(--color-error))]">
                        ✗ {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-4 border-t border-[rgb(var(--color-border))]">
                <Button
                  className="flex-1"
                  onClick={() => {
                    handleToggleShortlist(selectedCandidate.studentId);
                    setShowDetail(false);
                  }}
                >
                  {selectedCandidate.isShortlisted ? 'Remove from Shortlist' : 'Add to Shortlist'}
                </Button>
                <Button variant="outline" className="flex-1">
                  Schedule Interview
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
