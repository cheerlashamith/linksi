import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Building2, Briefcase, ChevronRight, MoreVertical, 
  Eye, CheckCircle, XCircle, Search, AlertCircle
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useToast } from '../ui/Toast';
import { mockApi } from '../../data/syntheticData';
import { PermissionGate } from '../auth/PermissionGate';
import { JobPosting, ApplicationStage } from '../../types/domain';

export const TPOApplicationKanban: React.FC = () => {
  const toast = useToast();
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [selectedJobId, setSelectedJobId] = useState<string>('');
  
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Define Kanban stages to display
  const kanbanStages: ApplicationStage[] = [
    'Under review',
    'Shortlisted',
    'Interview',
    'Offer'
  ];

  // Initial load of active jobs
  useEffect(() => {
    const fetchJobs = async () => {
      const allJobs = await mockApi.getJobs();
      const active = allJobs.filter(j => j.status === 'Active');
      setJobs(active);
      if (active.length > 0) {
        setSelectedJobId(active[0].id);
      }
    };
    fetchJobs();
  }, []);

  // Fetch applications when selected job changes
  useEffect(() => {
    if (!selectedJobId) return;
    
    const fetchApps = async () => {
      setLoading(true);
      const apps = await mockApi.getApplicationsWithProfiles(selectedJobId);
      setApplications(apps);
      setLoading(false);
    };
    fetchApps();
  }, [selectedJobId]);

  const handleMoveApp = (appId: string, newStage: ApplicationStage) => {
    setApplications(prev => prev.map(app => 
      app.id === appId ? { ...app, stage: newStage } : app
    ));
    toast.success('Application updated', `Moved to ${newStage}`);
  };

  const getAppsByStage = (stage: ApplicationStage) => {
    return applications
      .filter(app => app.stage === stage)
      .filter(app => app.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                     app.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()));
  };

  const selectedJob = jobs.find(j => j.id === selectedJobId);

  return (
    <div className="space-y-6 pb-20 overflow-x-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-1">
            Application Pipeline
          </h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Track and manage student applications for active job postings
          </p>
        </div>
      </div>

      <Card className="glossy-card p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
              Select Active Job Posting
            </label>
            <select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="glossy-input w-full px-4 py-2.5 rounded-lg text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))]"
            >
              {jobs.map(job => (
                <option key={job.id} value={job.id}>{job.title}</option>
              ))}
            </select>
          </div>
          
          <div className="flex-1 w-full relative">
            <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
              Search Applicants
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
              <Input
                placeholder="Search by name or roll number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 w-full"
              />
            </div>
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="flex justify-center p-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[rgb(var(--color-primary))]"></div>
        </div>
      ) : applications.length === 0 ? (
        <Card className="p-12 text-center border-dashed">
           <AlertCircle className="w-12 h-12 text-[rgb(var(--color-text-tertiary))] mx-auto mb-4" />
           <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-2">No Applications Yet</h3>
           <p className="text-[rgb(var(--color-text-secondary))]">There are currently no students who have applied for this position.</p>
        </Card>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {kanbanStages.map((stage, idx) => (
            <motion.div
              key={stage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="min-w-[300px] flex-1 snap-start"
            >
              <div className="bg-[rgb(var(--color-surface))]/60 border border-[rgb(var(--color-border))] rounded-xl p-4 h-full min-h-[500px]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-[rgb(var(--color-text-primary))]">
                    {stage}
                  </h3>
                  <span className="bg-[rgb(var(--color-background-secondary))] text-[rgb(var(--color-text-secondary))] px-2.5 py-0.5 rounded-full text-xs font-bold">
                    {getAppsByStage(stage).length}
                  </span>
                </div>

                <div className="space-y-3">
                  <AnimatePresence>
                    {getAppsByStage(stage).map((app, appIdx) => (
                      <motion.div
                        key={app.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: appIdx * 0.05 }}
                        className="group"
                      >
                        <Card className="p-4 cursor-pointer hover:shadow-lg transition-all border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))]">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-bold text-sm text-[rgb(var(--color-text-primary))]">
                                {app.studentName}
                              </h4>
                              <p className="text-xs text-[rgb(var(--color-text-secondary))] font-mono">
                                {app.rollNumber}
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-[10px] font-bold bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary))] px-2 py-0.5 rounded uppercase">
                                {app.department}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-xs text-[rgb(var(--color-text-secondary))] mb-4">
                            <div>
                              <span className="block text-[rgb(var(--color-text-tertiary))] text-[10px] uppercase tracking-wider mb-0.5">CGPA</span>
                              <span className="font-bold text-[rgb(var(--color-text-primary))]">{app.cgpa}</span>
                            </div>
                            <div className="flex-1">
                              <span className="block text-[rgb(var(--color-text-tertiary))] text-[10px] uppercase tracking-wider mb-0.5">Applied on</span>
                              <span className="font-medium text-[rgb(var(--color-text-primary))]">
                                {new Date(app.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>

                          <PermissionGate action="edit" resource="student_data">
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              {idx < kanbanStages.length - 1 && (
                                <Button 
                                  size="sm" 
                                  variant="primary" 
                                  className="flex-1 text-[10px] h-7"
                                  onClick={() => handleMoveApp(app.id, kanbanStages[idx + 1])}
                                >
                                  Advance <ChevronRight className="w-3 h-3 ml-1" />
                                </Button>
                              )}
                              <Button size="sm" variant="secondary" className="px-2 h-7" title="View Profile">
                                <Eye className="w-3 h-3" />
                              </Button>
                            </div>
                          </PermissionGate>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
