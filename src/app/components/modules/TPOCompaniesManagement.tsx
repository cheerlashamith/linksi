import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2,
  Search,
  Filter,
  Download,
  Briefcase,
  Users,
  MapPin,
  Calendar,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertCircle,
  ExternalLink,
  Mail,
  Phone,
  Globe,
  DollarSign,
  Eye,
  Zap,
  ChevronRight,
  X,
  BadgeCheck,
  Target,
  ArrowUpRight
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface JobPosting {
  id: string;
  title: string;
  type: string;
  location: string;
  package: string;
  deadline: string;
  applicants: number;
  eligibility: string;
  postedDate: string;
}

interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  location: string;
  website: string;
  isActivelyHiring: boolean;
  hiringStatus: 'urgent' | 'active' | 'moderate' | 'slow';
  activeVacancies: number;
  totalPositions: number;
  applicationDeadline: string;
  jobs: JobPosting[];
  studentsApplied: number;
  studentsShortlisted: number;
  avgPackage: string;
  recruitmentDrive: {
    scheduled: boolean;
    date?: string;
  };
}

// Mock Companies Data with Active Hiring Focus
const companiesData: Company[] = [
  {
    id: '1',
    name: 'Google',
    logo: 'https://cdn.cdnlogo.com/logos/g/35/google-icon.svg',
    industry: 'Technology',
    location: 'Bangalore, India',
    website: 'https://careers.google.com',
    isActivelyHiring: true,
    hiringStatus: 'urgent',
    activeVacancies: 5,
    totalPositions: 12,
    applicationDeadline: '2026-03-15',
    studentsApplied: 248,
    studentsShortlisted: 45,
    avgPackage: '₹28 LPA',
    recruitmentDrive: {
      scheduled: true,
      date: '2026-03-10'
    },
    jobs: [
      {
        id: 'g1',
        title: 'Software Engineer',
        type: 'Full-time',
        location: 'Bangalore',
        package: '₹25-30 LPA',
        deadline: '2026-03-15',
        applicants: 145,
        eligibility: 'B.Tech/M.Tech (CSE, IT)',
        postedDate: '2026-02-10'
      },
      {
        id: 'g2',
        title: 'Data Analyst',
        type: 'Full-time',
        location: 'Hyderabad',
        package: '₹22-26 LPA',
        deadline: '2026-03-20',
        applicants: 98,
        eligibility: 'B.Tech/M.Tech (All branches)',
        postedDate: '2026-02-12'
      },
      {
        id: 'g3',
        title: 'Product Manager Intern',
        type: 'Internship',
        location: 'Mumbai',
        package: '₹50,000/month',
        deadline: '2026-03-18',
        applicants: 67,
        eligibility: 'MBA (All specializations)',
        postedDate: '2026-02-14'
      }
    ]
  },
  {
    id: '2',
    name: 'Microsoft',
    logo: 'https://cdn.cdnlogo.com/logos/m/61/microsoft.svg',
    industry: 'Technology',
    location: 'Hyderabad, India',
    website: 'https://careers.microsoft.com',
    isActivelyHiring: true,
    hiringStatus: 'urgent',
    activeVacancies: 4,
    totalPositions: 10,
    applicationDeadline: '2026-03-18',
    studentsApplied: 312,
    studentsShortlisted: 52,
    avgPackage: '₹26 LPA',
    recruitmentDrive: {
      scheduled: true,
      date: '2026-03-12'
    },
    jobs: [
      {
        id: 'm1',
        title: 'Cloud Solutions Engineer',
        type: 'Full-time',
        location: 'Hyderabad',
        package: '₹24-28 LPA',
        deadline: '2026-03-18',
        applicants: 132,
        eligibility: 'B.Tech (CSE, IT, ECE)',
        postedDate: '2026-02-08'
      },
      {
        id: 'm2',
        title: 'Software Development Engineer',
        type: 'Full-time',
        location: 'Bangalore',
        package: '₹26-30 LPA',
        deadline: '2026-03-25',
        applicants: 156,
        eligibility: 'B.Tech/M.Tech (CSE)',
        postedDate: '2026-02-11'
      }
    ]
  },
  {
    id: '3',
    name: 'Amazon',
    logo: 'https://cdn.cdnlogo.com/logos/a/19/amazon-icon.svg',
    industry: 'E-commerce & Cloud',
    location: 'Bangalore, India',
    website: 'https://amazon.jobs',
    isActivelyHiring: true,
    hiringStatus: 'active',
    activeVacancies: 6,
    totalPositions: 15,
    applicationDeadline: '2026-03-22',
    studentsApplied: 289,
    studentsShortlisted: 38,
    avgPackage: '₹24 LPA',
    recruitmentDrive: {
      scheduled: true,
      date: '2026-03-20'
    },
    jobs: [
      {
        id: 'a1',
        title: 'SDE - I',
        type: 'Full-time',
        location: 'Bangalore',
        package: '₹22-26 LPA',
        deadline: '2026-03-22',
        applicants: 178,
        eligibility: 'B.Tech (All branches)',
        postedDate: '2026-02-09'
      },
      {
        id: 'a2',
        title: 'Cloud Support Engineer',
        type: 'Full-time',
        location: 'Mumbai',
        package: '₹20-24 LPA',
        deadline: '2026-03-28',
        applicants: 145,
        eligibility: 'B.Tech/B.E (All)',
        postedDate: '2026-02-13'
      },
      {
        id: 'a3',
        title: 'Business Analyst',
        type: 'Full-time',
        location: 'Bangalore',
        package: '₹18-22 LPA',
        deadline: '2026-03-25',
        applicants: 89,
        eligibility: 'B.Tech/MBA',
        postedDate: '2026-02-15'
      }
    ]
  },
  {
    id: '4',
    name: 'Flipkart',
    logo: 'https://cdn.cdnlogo.com/logos/f/55/flipkart.svg',
    industry: 'E-commerce',
    location: 'Bangalore, India',
    website: 'https://careers.flipkart.com',
    isActivelyHiring: true,
    hiringStatus: 'active',
    activeVacancies: 4,
    totalPositions: 8,
    applicationDeadline: '2026-03-30',
    studentsApplied: 234,
    studentsShortlisted: 31,
    avgPackage: '₹18 LPA',
    recruitmentDrive: {
      scheduled: false
    },
    jobs: [
      {
        id: 'fl1',
        title: 'Backend Developer',
        type: 'Full-time',
        location: 'Bangalore',
        package: '₹16-20 LPA',
        deadline: '2026-03-30',
        applicants: 189,
        eligibility: 'B.Tech (CSE, IT)',
        postedDate: '2026-02-14'
      },
      {
        id: 'fl2',
        title: 'Product Analyst',
        type: 'Full-time',
        location: 'Bangalore',
        package: '₹15-18 LPA',
        deadline: '2026-04-02',
        applicants: 134,
        eligibility: 'B.Tech/MBA',
        postedDate: '2026-02-16'
      }
    ]
  },
  {
    id: '5',
    name: 'Infosys',
    logo: 'https://cdn.cdnlogo.com/logos/i/52/infosys.svg',
    industry: 'IT Services',
    location: 'Bangalore, India',
    website: 'https://infosys.com/careers',
    isActivelyHiring: true,
    hiringStatus: 'moderate',
    activeVacancies: 8,
    totalPositions: 20,
    applicationDeadline: '2026-04-10',
    studentsApplied: 456,
    studentsShortlisted: 78,
    avgPackage: '₹8 LPA',
    recruitmentDrive: {
      scheduled: true,
      date: '2026-04-05'
    },
    jobs: [
      {
        id: 'inf1',
        title: 'Systems Engineer',
        type: 'Full-time',
        location: 'Bangalore',
        package: '₹7-9 LPA',
        deadline: '2026-04-10',
        applicants: 256,
        eligibility: 'B.Tech/B.E (All branches)',
        postedDate: '2026-02-12'
      },
      {
        id: 'inf2',
        title: 'Specialist Programmer',
        type: 'Full-time',
        location: 'Pune',
        package: '₹9-11 LPA',
        deadline: '2026-04-12',
        applicants: 198,
        eligibility: 'B.Tech (CSE, IT)',
        postedDate: '2026-02-13'
      }
    ]
  },
  {
    id: '6',
    name: 'TCS',
    logo: 'https://cdn.cdnlogo.com/logos/t/46/tata-consultancy-services.svg',
    industry: 'IT Services',
    location: 'Multiple Locations',
    website: 'https://careers.tcs.com',
    isActivelyHiring: true,
    hiringStatus: 'moderate',
    activeVacancies: 10,
    totalPositions: 25,
    applicationDeadline: '2026-04-15',
    studentsApplied: 523,
    studentsShortlisted: 92,
    avgPackage: '₹7 LPA',
    recruitmentDrive: {
      scheduled: true,
      date: '2026-04-08'
    },
    jobs: [
      {
        id: 'tcs1',
        title: 'Assistant Systems Engineer',
        type: 'Full-time',
        location: 'Multiple',
        package: '₹6.5-8 LPA',
        deadline: '2026-04-15',
        applicants: 289,
        eligibility: 'B.Tech/B.E/M.Tech (All)',
        postedDate: '2026-02-10'
      },
      {
        id: 'tcs2',
        title: 'Digital Trainee',
        type: 'Full-time',
        location: 'Multiple',
        package: '₹7-9 LPA',
        deadline: '2026-04-15',
        applicants: 234,
        eligibility: 'B.Tech (CSE, IT, ECE)',
        postedDate: '2026-02-10'
      }
    ]
  },
  {
    id: '7',
    name: 'Meta',
    logo: 'https://cdn.cdnlogo.com/logos/m/37/meta-icon.svg',
    industry: 'Social Media',
    location: 'Gurgaon, India',
    website: 'https://metacareers.com',
    isActivelyHiring: false,
    hiringStatus: 'slow',
    activeVacancies: 1,
    totalPositions: 6,
    applicationDeadline: '2026-04-05',
    studentsApplied: 167,
    studentsShortlisted: 12,
    avgPackage: '₹32 LPA',
    recruitmentDrive: {
      scheduled: false
    },
    jobs: [
      {
        id: 'f1',
        title: 'Software Engineer - Frontend',
        type: 'Full-time',
        location: 'Gurgaon',
        package: '₹30-35 LPA',
        deadline: '2026-04-05',
        applicants: 167,
        eligibility: 'B.Tech (CSE)',
        postedDate: '2026-02-05'
      }
    ]
  },
  {
    id: '8',
    name: 'Wipro',
    logo: 'https://cdn.cdnlogo.com/logos/w/88/wipro.svg',
    industry: 'IT Services',
    location: 'Bangalore, India',
    website: 'https://careers.wipro.com',
    isActivelyHiring: false,
    hiringStatus: 'slow',
    activeVacancies: 0,
    totalPositions: 0,
    applicationDeadline: 'N/A',
    studentsApplied: 0,
    studentsShortlisted: 0,
    avgPackage: '₹6.5 LPA',
    recruitmentDrive: {
      scheduled: false
    },
    jobs: []
  }
];

const getHiringStatusColor = (status: string) => {
  switch (status) {
    case 'urgent':
      return 'bg-[#C8102E] text-white';
    case 'active':
      return 'bg-green-500 text-white';
    case 'moderate':
      return 'bg-blue-500 text-white';
    case 'slow':
      return 'bg-gray-400 text-white';
    default:
      return 'bg-gray-300 text-gray-700';
  }
};

const getHiringStatusLabel = (status: string) => {
  switch (status) {
    case 'urgent':
      return '🔥 Urgent Hiring';
    case 'active':
      return '✅ Actively Hiring';
    case 'moderate':
      return '📌 Moderate Hiring';
    case 'slow':
      return '⏸️ Limited Hiring';
    default:
      return status;
  }
};

export const TPOCompaniesManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const filteredCompanies = companiesData.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || 
                         (selectedStatus === 'hiring' && company.isActivelyHiring) ||
                         (selectedStatus === 'not-hiring' && !company.isActivelyHiring);
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const totalCompanies = companiesData.length;
  const activelyHiring = companiesData.filter(c => c.isActivelyHiring).length;
  const totalVacancies = companiesData.reduce((sum, c) => sum + c.activeVacancies, 0);
  const upcomingDrives = companiesData.filter(c => c.recruitmentDrive.scheduled).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">
          Companies & Active Recruitment
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Track company hiring status, job vacancies, and recruitment drives
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Companies</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{totalCompanies}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Partner companies</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-primary-light))]">
              <Building2 className="w-6 h-6 text-[rgb(var(--color-primary))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Actively Hiring</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-success))]">{activelyHiring}</h3>
              <p className="text-xs text-[rgb(var(--color-success))] mt-1">Companies recruiting now</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-success-light))]">
              <Zap className="w-6 h-6 text-[rgb(var(--color-success))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Vacancies</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{totalVacancies}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Open positions</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-info-light))]">
              <Briefcase className="w-6 h-6 text-[rgb(var(--color-info))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Upcoming Drives</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{upcomingDrives}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Scheduled campus drives</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-warning-light))]">
              <Calendar className="w-6 h-6 text-[rgb(var(--color-warning))]" />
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
                placeholder="Search companies by name or industry..."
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
              <option value="all">All Companies</option>
              <option value="hiring">Actively Hiring</option>
              <option value="not-hiring">Not Hiring</option>
            </select>

            <Button size="sm" variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Companies List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">
              {filteredCompanies.length} Companies Found
            </h3>
          </div>

          {/* Companies Table/List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedCompany(company)}
                className="group cursor-pointer"
              >
                <Card className={`glossy-card p-5 hover:shadow-xl transition-all h-full flex flex-col border-t-4 ${
                  company.isActivelyHiring 
                    ? 'border-t-[rgb(var(--color-success))]' 
                    : 'border-t-[rgb(var(--color-border))]'
                } group-hover:scale-[1.02]`}>
                  {/* Header with Company Logo */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center p-3 ring-2 ring-[rgb(var(--color-border))] group-hover:ring-[rgb(var(--color-primary))] transition-all flex-shrink-0">
                      <img 
                        src={company.logo} 
                        alt={company.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5 items-end">
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getHiringStatusColor(company.hiringStatus)}`}>
                        {getHiringStatusLabel(company.hiringStatus)}
                      </span>
                      {company.recruitmentDrive.scheduled && (
                        <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-[rgb(var(--color-info-light))] text-[rgb(var(--color-info))]">
                          📅 Drive Set
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Company Name & Industry */}
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-1 group-hover:text-[rgb(var(--color-primary))] transition-colors">
                      {company.name}
                    </h3>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))] flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      {company.industry}
                    </p>
                  </div>

                  {/* Company Details */}
                  <div className="space-y-2 mb-4 flex-1">
                    <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                      <MapPin className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      <span className="truncate">{company.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[rgb(var(--color-success))]">
                      <DollarSign className="w-4 h-4" />
                      <span>Avg {company.avgPackage}</span>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="p-3 rounded-lg bg-[rgb(var(--color-primary-light))] text-center">
                      <p className="text-xs text-[rgb(var(--color-primary))] mb-0.5">Vacancies</p>
                      <p className="text-xl font-bold text-[rgb(var(--color-primary))]">{company.activeVacancies}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[rgb(var(--color-info-light))] text-center">
                      <p className="text-xs text-[rgb(var(--color-info))] mb-0.5">Positions</p>
                      <p className="text-xl font-bold text-[rgb(var(--color-info))]">{company.totalPositions}</p>
                    </div>
                  </div>

                  {/* Application Stats */}
                  <div className="flex items-center justify-between text-xs text-[rgb(var(--color-text-tertiary))] mb-4 pb-4 border-b border-[rgb(var(--color-border))]">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      Applied: {company.studentsApplied}
                    </span>
                    <span className="flex items-center gap-1 text-[rgb(var(--color-success))] font-medium">
                      <CheckCircle className="w-3.5 h-3.5" />
                      {company.studentsShortlisted} shortlisted
                    </span>
                  </div>

                  {/* Action Button */}
                  <Button 
                    size="sm" 
                    variant="primary"
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCompany(company);
                    }}
                  >
                    <ChevronRight className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </Card>

      {/* Company Detail Modal */}
      <AnimatePresence>
        {selectedCompany && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setSelectedCompany(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl z-50 px-4 max-h-[90vh] overflow-y-auto"
            >
              <Card className="glossy-card p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl bg-white flex items-center justify-center p-3">
                      <img 
                        src={selectedCompany.logo} 
                        alt={selectedCompany.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{selectedCompany.name}</h2>
                      <p className="text-[rgb(var(--color-text-secondary))]">{selectedCompany.industry} • {selectedCompany.location}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`px-3 py-1 text-sm rounded-full ${getHiringStatusColor(selectedCompany.hiringStatus)}`}>
                          {getHiringStatusLabel(selectedCompany.hiringStatus)}
                        </span>
                        {selectedCompany.recruitmentDrive.scheduled && (
                          <span className="px-3 py-1 text-sm rounded-full bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]">
                            📅 Drive Scheduled
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCompany(null)}
                    className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-primary-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Briefcase className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      <span className="text-xs text-[rgb(var(--color-primary))]">Active Vacancies</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-primary))]">{selectedCompany.activeVacancies}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-info-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-[rgb(var(--color-info))]" />
                      <span className="text-xs text-[rgb(var(--color-info))]">Total Positions</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-info))]">{selectedCompany.totalPositions}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-success-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-[rgb(var(--color-success))]" />
                      <span className="text-xs text-[rgb(var(--color-success))]">Students Applied</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-success))]">{selectedCompany.studentsApplied}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-warning-light))]">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-4 h-4 text-[rgb(var(--color-warning))]" />
                      <span className="text-xs text-[rgb(var(--color-warning))]">Avg. Package</span>
                    </div>
                    <p className="text-2xl font-bold text-[rgb(var(--color-warning))]">{selectedCompany.avgPackage}</p>
                  </div>
                </div>

                {/* Job Vacancies List */}
                <div className="mb-6">
                  <h3 className="font-semibold text-[rgb(var(--color-text-primary))] mb-4">
                    Active Job Vacancies ({selectedCompany.jobs.length})
                  </h3>
                  {selectedCompany.jobs.length > 0 ? (
                    <div className="space-y-3">
                      {selectedCompany.jobs.map(job => (
                        <div key={job.id} className="p-4 rounded-xl border-2 border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] transition-all">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h4 className="font-bold text-[rgb(var(--color-text-primary))] mb-1">{job.title}</h4>
                              <div className="flex flex-wrap items-center gap-3 text-sm text-[rgb(var(--color-text-secondary))]">
                                <span className="flex items-center gap-1">
                                  <Briefcase className="w-3 h-3" />
                                  {job.type}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {job.location}
                                </span>
                                <span className="flex items-center gap-1">
                                  <DollarSign className="w-3 h-3" />
                                  {job.package}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                            <div>
                              <p className="text-[rgb(var(--color-text-tertiary))] text-xs mb-1">Eligibility</p>
                              <p className="font-semibold text-[rgb(var(--color-text-primary))]">{job.eligibility}</p>
                            </div>
                            <div>
                              <p className="text-[rgb(var(--color-text-tertiary))] text-xs mb-1">Applicants</p>
                              <p className="font-semibold text-[rgb(var(--color-text-primary))]">
                                <Users className="w-3 h-3 inline mr-1" />
                                {job.applicants} students
                              </p>
                            </div>
                            <div>
                              <p className="text-[rgb(var(--color-text-tertiary))] text-xs mb-1">Deadline</p>
                              <p className="font-semibold text-[rgb(var(--color-error))]">
                                <Clock className="w-3 h-3 inline mr-1" />
                                {new Date(job.deadline).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-[rgb(var(--color-text-tertiary))]">
                      <Briefcase className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>No active job vacancies at the moment</p>
                    </div>
                  )}
                </div>

                {/* Contact & Actions */}
                <div className="border-t border-[rgb(var(--color-border))] pt-4">
                  <div className="flex flex-wrap gap-3">
                    <Button variant="primary" className="flex-1">
                      <Mail className="w-4 h-4 mr-2" />
                      Contact Company
                    </Button>
                    <Button variant="secondary" className="flex-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Drive
                    </Button>
                    <Button variant="secondary">
                      <Globe className="w-4 h-4 mr-2" />
                      Visit Website
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};