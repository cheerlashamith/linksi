import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase,
  Search,
  Filter,
  Download,
  Calendar,
  MapPin,
  DollarSign,
  Users,
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  Plus,
  Building2,
  Target,
  Award,
  Zap,
  ChevronRight,
  X,
  FileText,
  Send,
  BarChart3
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  type: 'Full-time' | 'Internship' | 'Part-time';
  location: string;
  package: string;
  postedDate: string;
  deadline: string;
  status: 'active' | 'closed' | 'pending' | 'draft';
  applications: number;
  shortlisted: number;
  eligibility: string[];
  description: string;
  requirements: string[];
  benefits: string[];
  hiringUrgency: 'urgent' | 'high' | 'normal' | 'low';
}

// Mock Jobs Data
const jobsData: Job[] = [
  {
    id: 'j1',
    title: 'Software Engineer',
    company: 'Google',
    companyLogo: 'https://cdn.cdnlogo.com/logos/g/35/google-icon.svg',
    type: 'Full-time',
    location: 'Bangalore, India',
    package: '₹25-30 LPA',
    postedDate: '2026-02-10',
    deadline: '2026-03-15',
    status: 'active',
    applications: 145,
    shortlisted: 23,
    eligibility: ['B.Tech/M.Tech (CSE, IT)', 'CGPA > 7.5'],
    description: 'Join Google as a Software Engineer and work on cutting-edge technologies that impact billions of users worldwide.',
    requirements: ['Strong coding skills in Java/Python/C++', '3+ years experience', 'Knowledge of data structures'],
    benefits: ['Health Insurance', 'Stock Options', 'Free Meals', 'Remote Work'],
    hiringUrgency: 'urgent'
  },
  {
    id: 'j2',
    title: 'Data Analyst',
    company: 'Google',
    companyLogo: 'https://cdn.cdnlogo.com/logos/g/35/google-icon.svg',
    type: 'Full-time',
    location: 'Hyderabad, India',
    package: '₹22-26 LPA',
    postedDate: '2026-02-12',
    deadline: '2026-03-20',
    status: 'active',
    applications: 98,
    shortlisted: 15,
    eligibility: ['B.Tech/M.Tech (All branches)', 'CGPA > 7.0'],
    description: 'Analyze data to drive business decisions and insights at Google.',
    requirements: ['SQL proficiency', 'Python/R experience', 'Statistical analysis'],
    benefits: ['Health Insurance', 'Performance Bonus', 'Learning Budget'],
    hiringUrgency: 'high'
  },
  {
    id: 'j3',
    title: 'Cloud Solutions Engineer',
    company: 'Microsoft',
    companyLogo: 'https://cdn.cdnlogo.com/logos/m/61/microsoft.svg',
    type: 'Full-time',
    location: 'Hyderabad, India',
    package: '₹24-28 LPA',
    postedDate: '2026-02-08',
    deadline: '2026-03-18',
    status: 'active',
    applications: 132,
    shortlisted: 28,
    eligibility: ['B.Tech (CSE, IT, ECE)', 'CGPA > 8.0'],
    description: 'Design and implement cloud solutions on Microsoft Azure for enterprise clients.',
    requirements: ['Azure certification preferred', 'Cloud architecture knowledge', 'Strong communication'],
    benefits: ['Health & Wellness', 'Stock Purchase Plan', 'Flexible Hours'],
    hiringUrgency: 'urgent'
  },
  {
    id: 'j4',
    title: 'SDE - I',
    company: 'Amazon',
    companyLogo: 'https://cdn.cdnlogo.com/logos/a/19/amazon-icon.svg',
    type: 'Full-time',
    location: 'Bangalore, India',
    package: '₹22-26 LPA',
    postedDate: '2026-02-09',
    deadline: '2026-03-22',
    status: 'active',
    applications: 178,
    shortlisted: 31,
    eligibility: ['B.Tech (All branches)', 'CGPA > 7.5'],
    description: 'Build scalable systems that power Amazon\'s e-commerce platform.',
    requirements: ['Object-oriented programming', 'Data structures & algorithms', 'System design'],
    benefits: ['RSUs', 'Relocation Support', 'Career Growth'],
    hiringUrgency: 'high'
  },
  {
    id: 'j5',
    title: 'Backend Developer',
    company: 'Flipkart',
    companyLogo: 'https://cdn.cdnlogo.com/logos/f/55/flipkart.svg',
    type: 'Full-time',
    location: 'Bangalore, India',
    package: '₹16-20 LPA',
    postedDate: '2026-02-14',
    deadline: '2026-03-30',
    status: 'active',
    applications: 189,
    shortlisted: 25,
    eligibility: ['B.Tech (CSE, IT)', 'CGPA > 7.0'],
    description: 'Develop robust backend systems for India\'s largest e-commerce platform.',
    requirements: ['Node.js/Java expertise', 'Microservices architecture', 'Database design'],
    benefits: ['Health Insurance', 'ESOPs', 'Work from Home'],
    hiringUrgency: 'normal'
  },
  {
    id: 'j6',
    title: 'Systems Engineer',
    company: 'Infosys',
    companyLogo: 'https://cdn.cdnlogo.com/logos/i/52/infosys.svg',
    type: 'Full-time',
    location: 'Bangalore, India',
    package: '₹7-9 LPA',
    postedDate: '2026-02-12',
    deadline: '2026-04-10',
    status: 'active',
    applications: 256,
    shortlisted: 48,
    eligibility: ['B.Tech/B.E (All branches)', 'No backlogs'],
    description: 'Join Infosys as a Systems Engineer and work on diverse technology projects.',
    requirements: ['Basic programming knowledge', 'Good communication', 'Team player'],
    benefits: ['Training Program', 'Health Insurance', 'Transport'],
    hiringUrgency: 'normal'
  },
  {
    id: 'j7',
    title: 'Product Manager Intern',
    company: 'Google',
    companyLogo: 'https://cdn.cdnlogo.com/logos/g/35/google-icon.svg',
    type: 'Internship',
    location: 'Mumbai, India',
    package: '₹50,000/month',
    postedDate: '2026-02-14',
    deadline: '2026-03-18',
    status: 'active',
    applications: 67,
    shortlisted: 8,
    eligibility: ['MBA (All specializations)', 'CGPA > 8.0'],
    description: '6-month internship working on Google products with potential for full-time conversion.',
    requirements: ['Product management basics', 'Analytical skills', 'User empathy'],
    benefits: ['Mentorship', 'Networking', 'Conversion Opportunity'],
    hiringUrgency: 'high'
  },
  {
    id: 'j8',
    title: 'Frontend Developer',
    company: 'Meta',
    companyLogo: 'https://cdn.cdnlogo.com/logos/m/37/meta-icon.svg',
    type: 'Full-time',
    location: 'Gurgaon, India',
    package: '₹30-35 LPA',
    postedDate: '2026-02-05',
    deadline: '2026-04-05',
    status: 'closed',
    applications: 167,
    shortlisted: 12,
    eligibility: ['B.Tech (CSE)', 'CGPA > 8.5'],
    description: 'Build user interfaces for Meta\'s family of apps.',
    requirements: ['React expertise', 'JavaScript/TypeScript', 'UI/UX knowledge'],
    benefits: ['Top-tier compensation', 'Equity', 'World-class team'],
    hiringUrgency: 'low'
  },
  {
    id: 'j9',
    title: 'ML Engineer',
    company: 'Microsoft',
    companyLogo: 'https://cdn.cdnlogo.com/logos/m/61/microsoft.svg',
    type: 'Full-time',
    location: 'Bangalore, India',
    package: '₹26-30 LPA',
    postedDate: '2026-02-11',
    deadline: '2026-03-25',
    status: 'pending',
    applications: 0,
    shortlisted: 0,
    eligibility: ['B.Tech/M.Tech (CSE)', 'ML/AI coursework'],
    description: 'Develop machine learning models for Microsoft products (pending approval).',
    requirements: ['ML frameworks', 'Python', 'Mathematics background'],
    benefits: ['Cutting-edge tech', 'Research opportunities', 'Publications'],
    hiringUrgency: 'normal'
  },
  {
    id: 'j10',
    title: 'Business Analyst',
    company: 'Amazon',
    companyLogo: 'https://cdn.cdnlogo.com/logos/a/19/amazon-icon.svg',
    type: 'Full-time',
    location: 'Bangalore, India',
    package: '₹18-22 LPA',
    postedDate: '2026-02-15',
    deadline: '2026-03-25',
    status: 'draft',
    applications: 0,
    shortlisted: 0,
    eligibility: ['B.Tech/MBA', 'CGPA > 7.5'],
    description: 'Draft posting - Analyze business metrics and drive strategy.',
    requirements: ['Excel/SQL', 'Business acumen', 'Data visualization'],
    benefits: ['Ownership culture', 'Fast-paced growth', 'Impact'],
    hiringUrgency: 'low'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-green-500 text-white';
    case 'closed':
      return 'bg-red-500 text-white';
    case 'pending':
      return 'bg-yellow-500 text-white';
    case 'draft':
      return 'bg-gray-400 text-white';
    default:
      return 'bg-gray-300 text-gray-700';
  }
};

const getUrgencyColor = (urgency: string) => {
  switch (urgency) {
    case 'urgent':
      return 'bg-[#FDF2F4] text-[#C8102E] border-[#E8C0C8]';
    case 'high':
      return 'bg-orange-100 text-orange-700 border-orange-300';
    case 'normal':
      return 'bg-blue-100 text-blue-700 border-blue-300';
    case 'low':
      return 'bg-gray-100 text-gray-700 border-gray-300';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

export const TPOJobsManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    type: 'Full-time' as 'Full-time' | 'Internship' | 'Part-time',
    location: '',
    package: '',
    deadline: '',
    eligibility: '',
    description: '',
    requirements: '',
    benefits: ''
  });

  const filteredJobs = jobsData.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || job.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const totalJobs = jobsData.length;
  const activeJobs = jobsData.filter(j => j.status === 'active').length;
  const totalApplications = jobsData.reduce((sum, j) => sum + j.applications, 0);
  const urgentJobs = jobsData.filter(j => j.hiringUrgency === 'urgent').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">
            Jobs Management
          </h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Manage job postings, track applications, and monitor recruitment
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowPostJobModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Post New Job
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Jobs</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{totalJobs}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">All job postings</p>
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
              <h3 className="text-2xl font-bold text-[rgb(var(--color-success))]">{activeJobs}</h3>
              <p className="text-xs text-[rgb(var(--color-success))] mt-1">Currently accepting applications</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-success-light))]">
              <CheckCircle className="w-6 h-6 text-[rgb(var(--color-success))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Applications</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{totalApplications}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Student applications</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-info-light))]">
              <Users className="w-6 h-6 text-[rgb(var(--color-info))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Urgent Hiring</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-error))]">{urgentJobs}</h3>
              <p className="text-xs text-[rgb(var(--color-error))] mt-1">Needs immediate attention</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-error-light))]">
              <Zap className="w-6 h-6 text-[rgb(var(--color-error))]" />
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="glossy-card p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
          <div className="flex-1 w-full">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
              <Input
                type="text"
                placeholder="Search jobs by title, company, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="glossy-input px-3 py-2 text-sm rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))]"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="closed">Closed</option>
              <option value="pending">Pending</option>
              <option value="draft">Draft</option>
            </select>

            <Button size="sm" variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Jobs List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">
              {filteredJobs.length} Jobs Found
            </h3>
          </div>

          {/* Jobs Grid - Card Layout */}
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
                <Card className={`glossy-card p-5 hover:shadow-xl transition-all h-full flex flex-col border-t-4 ${
                  job.status === 'active' 
                    ? 'border-t-[rgb(var(--color-success))]' 
                    : job.status === 'closed'
                    ? 'border-t-[rgb(var(--color-error))]'
                    : job.status === 'pending'
                    ? 'border-t-[rgb(var(--color-warning))]'
                    : 'border-t-[rgb(var(--color-border))]'
                } group-hover:scale-[1.02]`}>
                  {/* Header with Company Logo */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center p-2.5 ring-2 ring-[rgb(var(--color-border))] group-hover:ring-[rgb(var(--color-primary))] transition-all flex-shrink-0">
                      <img 
                        src={job.companyLogo} 
                        alt={job.company}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 items-end">
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(job.status)}`}>
                        {job.status.toUpperCase()}
                      </span>
                      {job.hiringUrgency === 'urgent' && (
                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getUrgencyColor(job.hiringUrgency)}`}>
                          🔥 URGENT
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Job Title & Company */}
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-1 line-clamp-2 group-hover:text-[rgb(var(--color-primary))] transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-sm font-medium text-[rgb(var(--color-text-secondary))] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      {job.company}
                    </p>
                  </div>

                  {/* Job Details */}
                  <div className="space-y-2 mb-4 flex-1">
                    <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                      <Briefcase className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                      <MapPin className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      <span className="truncate">{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[rgb(var(--color-success))]">
                      <DollarSign className="w-4 h-4" />
                      <span>{job.package}</span>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="p-3 rounded-lg bg-[rgb(var(--color-info-light))] text-center">
                      <p className="text-xs text-[rgb(var(--color-info))] mb-0.5">Applications</p>
                      <p className="text-xl font-bold text-[rgb(var(--color-info))]">{job.applications}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[rgb(var(--color-success-light))] text-center">
                      <p className="text-xs text-[rgb(var(--color-success))] mb-0.5">Shortlisted</p>
                      <p className="text-xl font-bold text-[rgb(var(--color-success))]">{job.shortlisted}</p>
                    </div>
                  </div>

                  {/* Deadline Info */}
                  <div className="flex items-center justify-between text-xs text-[rgb(var(--color-text-tertiary))] mb-4 pb-4 border-b border-[rgb(var(--color-border))]">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Posted: {new Date(job.postedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1 text-[rgb(var(--color-error))] font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {Math.ceil((new Date(job.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="primary"
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedJob(job);
                      }}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                    <Button 
                      size="sm" 
                      variant="secondary"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Card>

      {/* Job Detail Modal */}
      <AnimatePresence>
        {selectedJob && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setSelectedJob(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl z-50 px-4 max-h-[90vh] overflow-y-auto"
            >
              <Card className="glossy-card p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center p-3">
                      <img 
                        src={selectedJob.companyLogo} 
                        alt={selectedJob.company}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-[rgb(var(--color-text-primary))] mb-1">{selectedJob.title}</h2>
                      <p className="text-[rgb(var(--color-text-secondary))] mb-2">{selectedJob.company} • {selectedJob.location}</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(selectedJob.status)}`}>
                          {selectedJob.status.toUpperCase()}
                        </span>
                        <span className="px-3 py-1 text-sm rounded-full bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary))]">
                          {selectedJob.type}
                        </span>
                        <span className="px-3 py-1 text-sm rounded-full bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]">
                          {selectedJob.package}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors flex-shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-info-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-[rgb(var(--color-info))]" />
                      <span className="text-xs text-[rgb(var(--color-info))]">Applications</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-info))]">{selectedJob.applications}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-success-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-[rgb(var(--color-success))]" />
                      <span className="text-xs text-[rgb(var(--color-success))]">Shortlisted</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-success))]">{selectedJob.shortlisted}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-warning-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-[rgb(var(--color-warning))]" />
                      <span className="text-xs text-[rgb(var(--color-warning))]">Posted</span>
                    </div>
                    <p className="text-sm font-bold text-[rgb(var(--color-warning))]">
                      {new Date(selectedJob.postedDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-error-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-[rgb(var(--color-error))]" />
                      <span className="text-xs text-[rgb(var(--color-error))]">Deadline</span>
                    </div>
                    <p className="text-sm font-bold text-[rgb(var(--color-error))]">
                      {new Date(selectedJob.deadline).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-4 mb-6">
                  <div>
                    <h3 className="font-semibold text-[rgb(var(--color-text-primary))] mb-2">Description</h3>
                    <p className="text-[rgb(var(--color-text-secondary))]">{selectedJob.description}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[rgb(var(--color-text-primary))] mb-2">Eligibility</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.eligibility.map((item, idx) => (
                        <span key={idx} className="px-3 py-1 text-sm rounded-full bg-[rgb(var(--color-border-subtle))] text-[rgb(var(--color-text-primary))]">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[rgb(var(--color-text-primary))] mb-2">Requirements</h3>
                    <ul className="list-disc list-inside space-y-1 text-[rgb(var(--color-text-secondary))]">
                      {selectedJob.requirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-[rgb(var(--color-text-primary))] mb-2">Benefits</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.benefits.map((benefit, idx) => (
                        <span key={idx} className="px-3 py-1 text-sm rounded-full bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]">
                          ✓ {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="border-t border-[rgb(var(--color-border))] pt-4">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary" className="flex-1">
                      <Send className="w-4 h-4 mr-2" />
                      Notify Students
                    </Button>
                    <Button variant="secondary" className="flex-1">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View Analytics
                    </Button>
                    <Button variant="secondary">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Job
                    </Button>
                    <Button variant="secondary">
                      <FileText className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </>
        )}

        {/* Post New Job Modal */}
        {showPostJobModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setShowPostJobModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl z-50 px-4 max-h-[90vh] overflow-y-auto"
            >
              <Card className="glossy-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">Post New Job</h2>
                  <button
                    onClick={() => setShowPostJobModal(false)}
                    className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Job Title */}
                  <div>
                    <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                      Job Title *
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. Software Engineer"
                      value={newJob.title}
                      onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                    />
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                      Company Name *
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. Google"
                      value={newJob.company}
                      onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                    />
                  </div>

                  {/* Type and Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                        Job Type *
                      </label>
                      <select
                        value={newJob.type}
                        onChange={(e) => setNewJob({ ...newJob, type: e.target.value as 'Full-time' | 'Internship' | 'Part-time' })}
                        className="glossy-input w-full px-3 py-2 rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))]"
                      >
                        <option value="Full-time">Full-time</option>
                        <option value="Internship">Internship</option>
                        <option value="Part-time">Part-time</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                        Location *
                      </label>
                      <Input
                        type="text"
                        placeholder="e.g. Bangalore, India"
                        value={newJob.location}
                        onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Package and Deadline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                        Package *
                      </label>
                      <Input
                        type="text"
                        placeholder="e.g. ₹25-30 LPA"
                        value={newJob.package}
                        onChange={(e) => setNewJob({ ...newJob, package: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                        Application Deadline *
                      </label>
                      <Input
                        type="date"
                        value={newJob.deadline}
                        onChange={(e) => setNewJob({ ...newJob, deadline: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Eligibility */}
                  <div>
                    <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                      Eligibility Criteria
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. B.Tech/M.Tech (CSE, IT), CGPA > 7.5"
                      value={newJob.eligibility}
                      onChange={(e) => setNewJob({ ...newJob, eligibility: e.target.value })}
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                      Job Description *
                    </label>
                    <textarea
                      placeholder="Describe the role and responsibilities..."
                      value={newJob.description}
                      onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                      className="glossy-input w-full px-3 py-2 rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] min-h-[100px]"
                    />
                  </div>

                  {/* Requirements */}
                  <div>
                    <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                      Requirements (comma separated)
                    </label>
                    <textarea
                      placeholder="e.g. Strong coding skills, 3+ years experience, Data structures knowledge"
                      value={newJob.requirements}
                      onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })}
                      className="glossy-input w-full px-3 py-2 rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] min-h-[80px]"
                    />
                  </div>

                  {/* Benefits */}
                  <div>
                    <label className="block text-sm font-semibold text-[rgb(var(--color-text-primary))] mb-2">
                      Benefits (comma separated)
                    </label>
                    <textarea
                      placeholder="e.g. Health Insurance, Stock Options, Free Meals, Remote Work"
                      value={newJob.benefits}
                      onChange={(e) => setNewJob({ ...newJob, benefits: e.target.value })}
                      className="glossy-input w-full px-3 py-2 rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] min-h-[80px]"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6 pt-4 border-t border-[rgb(var(--color-border))]">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => setShowPostJobModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={() => {
                      // Here you would handle the job posting logic
                      alert(`Job Posted Successfully!\n\nTitle: ${newJob.title}\nCompany: ${newJob.company}\nType: ${newJob.type}\nLocation: ${newJob.location}\nPackage: ${newJob.package}`);
                      setShowPostJobModal(false);
                      // Reset form
                      setNewJob({
                        title: '',
                        company: '',
                        type: 'Full-time',
                        location: '',
                        package: '',
                        deadline: '',
                        eligibility: '',
                        description: '',
                        requirements: '',
                        benefits: ''
                      });
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Post Job
                  </Button>
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};