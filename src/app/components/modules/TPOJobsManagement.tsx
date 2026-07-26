import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, Search, Filter, Download, Calendar, MapPin, DollarSign,
  Users, Clock, CheckCircle, Eye, Edit, Plus, Building2, Target, X,
  FileText, Send, BarChart3, Trash2
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { mockApi } from '../../data/syntheticData';
import { JobPosting, Company, JobRequirement } from '../../types/domain';
import { PermissionGate } from '../auth/PermissionGate';

// Utility for fetching company info alongside JobPosting
type JobWithCompany = JobPosting & { company?: Company };

export const TPOJobsManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [jobs, setJobs] = useState<JobWithCompany[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedJob, setSelectedJob] = useState<JobWithCompany | null>(null);
  const [showPostJobModal, setShowPostJobModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const jobsData = await mockApi.getJobs();
      const companiesData = await mockApi.getCompanies();
      
      const enriched = jobsData.map(j => ({
        ...j,
        company: companiesData.find(c => c.id === j.companyId)
      }));
      setJobs(enriched);
      setLoading(false);
    };
    fetchData();
  }, []);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (job.company?.displayName || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || job.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const activeJobsCount = jobs.filter(j => j.status === 'Active').length;
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-700 border-green-300';
      case 'Closed': return 'bg-red-100 text-red-700 border-red-300';
      case 'Draft': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'Needs review': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const formatPackage = (floor?: number, ceil?: number) => {
    if (!floor && !ceil) return 'Not disclosed';
    if (floor && !ceil) return `₹${(floor/100000).toFixed(1)}L+`;
    return `₹${(floor!/100000).toFixed(1)} - ${(ceil!/100000).toFixed(1)} LPA`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">
            Jobs Management
          </h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Manage job postings, track requirements, and monitor matching
          </p>
        </div>
        <PermissionGate action="edit" resource="job_posting">
          <Button variant="primary" onClick={() => setShowPostJobModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Post New Job
          </Button>
        </PermissionGate>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Jobs</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">
                {loading ? '...' : jobs.length}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-primary-light))]">
              <Briefcase className="w-6 h-6 text-[rgb(var(--color-primary))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Active Jobs</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-success))]">
                {loading ? '...' : activeJobsCount}
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-success-light))]">
              <CheckCircle className="w-6 h-6 text-[rgb(var(--color-success))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Matching Runs</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-info))]">
                3
              </h3>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-info-light))]">
              <Target className="w-6 h-6 text-[rgb(var(--color-info))]" />
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="glossy-card p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
          <div className="flex-1 w-full relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
            <Input
              type="text"
              placeholder="Search jobs by title or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="glossy-input px-3 py-2 text-sm rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))]"
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Closed">Closed</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        {/* Jobs List */}
        {loading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[rgb(var(--color-primary))]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedJob(job)}
                className="group cursor-pointer"
              >
                <Card className="glossy-card p-5 hover:shadow-xl transition-all h-full flex flex-col border border-[rgb(var(--color-border))]">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusColor(job.status)}`}>
                      {job.status}
                    </span>
                    <span className="text-xs text-[rgb(var(--color-text-tertiary))] font-medium">
                      {job.roleFamily}
                    </span>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-1 line-clamp-2">
                      {job.title}
                    </h3>
                    <p className="text-sm font-medium text-[rgb(var(--color-text-secondary))] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      {job.company?.displayName || 'Unknown Company'}
                    </p>
                  </div>

                  <div className="space-y-2 mb-4 flex-1">
                    <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                      <Briefcase className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      <span className="capitalize">{job.employmentType} ({job.workMode})</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                      <MapPin className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      <span className="truncate">{job.locations.join(', ')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[rgb(var(--color-success))]">
                      <DollarSign className="w-4 h-4" />
                      <span>{formatPackage(job.packageFloor, job.packageCeiling)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[rgb(var(--color-text-tertiary))] pt-3 border-t border-[rgb(var(--color-border))]">
                    <span className="flex items-center gap-1 text-[rgb(var(--color-error))]">
                      <Clock className="w-3.5 h-3.5" />
                      Due {new Date(job.deadline).toLocaleDateString()}
                    </span>
                    <Button size="sm" variant="secondary" className="px-2 py-1 h-auto text-xs">
                      View
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </Card>

      {/* Job Detail Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[rgb(var(--color-surface))] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[rgb(var(--color-border))]"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{selectedJob.title}</h2>
                    <p className="text-lg text-[rgb(var(--color-text-secondary))]">{selectedJob.company?.displayName}</p>
                  </div>
                  <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-[rgb(var(--color-background-secondary))] rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusColor(selectedJob.status)}`}>
                    {selectedJob.status}
                  </span>
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700 border-blue-200 capitalize">
                    {selectedJob.employmentType}
                  </span>
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-700 border-purple-200 capitalize">
                    {selectedJob.workMode}
                  </span>
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700 border-green-200">
                    {formatPackage(selectedJob.packageFloor, selectedJob.packageCeiling)}
                  </span>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <h3 className="font-semibold text-sm text-[rgb(var(--color-text-tertiary))] uppercase tracking-wider mb-2">Locations</h3>
                    <p className="text-sm">{selectedJob.locations.join(', ')}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm text-[rgb(var(--color-text-tertiary))] uppercase tracking-wider mb-2">Requirements</h3>
                    <ul className="space-y-2">
                      {selectedJob.requirements.map((req: JobRequirement, idx: number) => (
                        <li key={req.id} className="text-sm flex items-start gap-2">
                           <span className="font-bold text-[rgb(var(--color-primary))] capitalize">{req.type}:</span>
                           <span>{req.value}</span>
                           {req.isMandatory && <span className="text-xs bg-red-100 text-red-600 px-1 rounded">Mandatory</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-[rgb(var(--color-background-secondary))] p-4 border-t border-[rgb(var(--color-border))] flex gap-3">
                <PermissionGate action="edit" resource="job_posting">
                  <Button variant="primary" className="flex-1">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Job
                  </Button>
                </PermissionGate>
                <Button variant="secondary" className="flex-1">
                  <Target className="w-4 h-4 mr-2" />
                  Run Matching Engine
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post Modal Placeholder */}
      <AnimatePresence>
        {showPostJobModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-[rgb(var(--color-surface))] p-6 rounded-xl shadow-2xl max-w-md w-full text-center space-y-4">
               <h3 className="text-xl font-bold">New Job Flow</h3>
               <p className="text-sm text-[rgb(var(--color-text-secondary))]">In a production environment, this would open a multi-step form or an AI-assisted job description parser.</p>
               <Button onClick={() => setShowPostJobModal(false)} className="w-full">Close</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};