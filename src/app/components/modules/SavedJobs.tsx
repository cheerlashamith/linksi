import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Trash2, 
  ExternalLink, 
  MapPin, 
  DollarSign, 
  Clock,
  Building2,
  Briefcase,
  Filter,
  Search,
  BookmarkX,
  Share2,
  FileText
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useToast } from '../ui/Toast';

interface SavedJob {
  id: string;
  jobTitle: string;
  company: string;
  logo: string;
  location: string;
  salary: string;
  type: string;
  postedDate: string;
  savedDate: string;
  match: number;
  notes: string;
  expiresIn?: string;
  tags: string[];
}

const mockSavedJobs: SavedJob[] = [
  {
    id: '1',
    jobTitle: 'Senior Software Engineer',
    company: 'Google',
    logo: 'G',
    location: 'Mountain View, CA',
    salary: '$185K - $225K',
    type: 'Full-time',
    postedDate: '2 days ago',
    savedDate: '2024-01-28',
    match: 95,
    notes: 'Great culture, strong engineering team. Focus on distributed systems.',
    expiresIn: '5 days',
    tags: ['Remote', 'Senior Level', 'High Match']
  },
  {
    id: '2',
    jobTitle: 'Product Manager',
    company: 'Microsoft',
    logo: 'M',
    location: 'Redmond, WA',
    salary: '$172K - $210K',
    type: 'Full-time',
    postedDate: '1 week ago',
    savedDate: '2024-01-25',
    match: 92,
    notes: 'Interesting product area. Good growth opportunities.',
    tags: ['Leadership', 'Product Strategy']
  },
  {
    id: '3',
    jobTitle: 'ML Engineer',
    company: 'Meta',
    logo: 'M',
    location: 'Menlo Park, CA',
    salary: '$178K - $215K',
    type: 'Full-time',
    postedDate: '3 days ago',
    savedDate: '2024-01-27',
    match: 88,
    notes: 'Cutting-edge ML work. Competitive comp package.',
    expiresIn: '10 days',
    tags: ['AI/ML', 'Research']
  },
  {
    id: '4',
    jobTitle: 'Frontend Engineer',
    company: 'Netflix',
    logo: 'N',
    location: 'Los Gatos, CA',
    salary: '$168K - $200K',
    type: 'Full-time',
    postedDate: '5 days ago',
    savedDate: '2024-01-26',
    match: 85,
    notes: 'Focus on React and performance optimization.',
    tags: ['Frontend', 'React']
  },
  {
    id: '5',
    jobTitle: 'Data Scientist',
    company: 'Apple',
    logo: 'A',
    location: 'Cupertino, CA',
    salary: '$175K - $208K',
    type: 'Full-time',
    postedDate: '1 week ago',
    savedDate: '2024-01-24',
    match: 90,
    notes: 'Innovative projects. Great benefits.',
    tags: ['Data Science', 'Analytics']
  },
];

export const SavedJobs: React.FC = () => {
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>(mockSavedJobs);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<SavedJob | null>(null);
  const [filterTag, setFilterTag] = useState<string>('all');
  const toast = useToast();

  const allTags = ['all', ...Array.from(new Set(savedJobs.flatMap(job => job.tags)))];

  const filteredJobs = savedJobs.filter(job => {
    const matchesSearch = 
      job.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterTag === 'all' || job.tags.includes(filterTag);
    
    return matchesSearch && matchesFilter;
  });

  const removeSavedJob = (jobId: string) => {
    const job = savedJobs.find(j => j.id === jobId);
    setSavedJobs(prev => prev.filter(j => j.id !== jobId));
    toast.success('Job Removed', `${job?.company} removed from saved jobs`);
  };

  const updateNotes = (jobId: string, notes: string) => {
    setSavedJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, notes } : job
    ));
    toast.success('Notes Updated', 'Your notes have been saved');
  };

  const shareJob = (job: SavedJob) => {
    toast.info('Share Link Copied', 'Job link copied to clipboard');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-2 flex items-center gap-3">
            <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            Saved Jobs
          </h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            {savedJobs.length} jobs saved for later review
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved jobs..."
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {allTags.slice(0, 6).map((tag) => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                filterTag === tag
                  ? 'bg-[rgb(var(--color-primary))] text-white'
                  : 'bg-[rgb(var(--color-border-subtle))] text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-primary)/0.1)]'
              }`}
            >
              {tag === 'all' ? 'All' : tag}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Saved</p>
          <p className="text-2xl font-black text-[rgb(var(--color-text-primary))]">{savedJobs.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Avg Match</p>
          <p className="text-2xl font-black text-[rgb(var(--color-text-primary))]">
            {Math.round(savedJobs.reduce((sum, job) => sum + job.match, 0) / savedJobs.length)}%
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Expiring Soon</p>
          <p className="text-2xl font-black text-red-500">
            {savedJobs.filter(j => j.expiresIn).length}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Applied</p>
          <p className="text-2xl font-black text-green-500">0</p>
        </Card>
      </div>

      {/* Jobs List */}
      {filteredJobs.length === 0 ? (
        <Card className="p-12 text-center">
          <BookmarkX className="w-16 h-16 text-[rgb(var(--color-text-tertiary))] mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-2">
            No saved jobs found
          </h3>
          <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-6">
            {searchQuery || filterTag !== 'all' 
              ? 'Try adjusting your filters or search terms'
              : 'Start saving jobs you\'re interested in to review them later'}
          </p>
          <Button variant="primary">
            Browse All Jobs
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          <AnimatePresence>
            {filteredJobs.map((job) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
              >
                <Card className="p-6 hover:border-[rgb(var(--color-primary))] transition-all group">
                  <div className="flex items-start gap-4">
                    {/* Company Logo */}
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                      {job.logo}
                    </div>

                    {/* Job Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] truncate group-hover:text-[rgb(var(--color-primary))]">
                              {job.jobTitle}
                            </h3>
                            <Badge variant="success" className="text-[10px]">
                              {job.match}% Match
                            </Badge>
                            {job.expiresIn && (
                              <Badge variant="destructive" className="text-[10px]">
                                Expires in {job.expiresIn}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-[rgb(var(--color-text-secondary))] flex items-center gap-1 mb-2">
                            <Building2 className="w-4 h-4" />
                            {job.company}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => shareJob(job)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedJob(job)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <FileText className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeSavedJob(job.id)}
                            className="text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Job Info */}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-[rgb(var(--color-text-secondary))] mb-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {job.salary}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" />
                          {job.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          Posted {job.postedDate}
                        </span>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {job.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-[10px]">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Notes Preview */}
                      {job.notes && (
                        <div className="p-3 bg-[rgb(var(--color-border-subtle))] rounded-lg mb-3">
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1 font-bold uppercase tracking-wide">
                            Your Notes:
                          </p>
                          <p className="text-sm text-[rgb(var(--color-text-secondary))] line-clamp-2">
                            {job.notes}
                          </p>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Button variant="primary" className="flex-1">
                          Apply Now
                        </Button>
                        <Button variant="secondary">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Notes Modal */}
      <AnimatePresence>
        {selectedJob && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[rgb(var(--color-surface))] rounded-2xl p-6 max-w-lg w-full border border-[rgb(var(--color-border))] shadow-2xl"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-black text-[rgb(var(--color-text-primary))] mb-1">
                    Edit Notes
                  </h3>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    {selectedJob.jobTitle} at {selectedJob.company}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="text-[rgb(var(--color-text-tertiary))] hover:text-[rgb(var(--color-text-primary))]"
                >
                  ✕
                </button>
              </div>

              <textarea
                value={selectedJob.notes}
                onChange={(e) => updateNotes(selectedJob.id, e.target.value)}
                placeholder="Add your thoughts, research, or preparation notes..."
                className="w-full h-32 p-3 bg-[rgb(var(--color-background))] border border-[rgb(var(--color-border))] rounded-lg text-sm text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] outline-none focus:border-[rgb(var(--color-primary))] resize-none"
              />

              <div className="flex gap-3 mt-6">
                <Button 
                  variant="primary" 
                  className="flex-1"
                  onClick={() => {
                    toast.success('Notes Saved', 'Your notes have been updated');
                    setSelectedJob(null);
                  }}
                >
                  Save Notes
                </Button>
                <Button 
                  variant="secondary"
                  onClick={() => setSelectedJob(null)}
                >
                  Cancel
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};