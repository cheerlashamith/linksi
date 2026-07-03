import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Building2, Search, Filter, Download, Plus, MapPin, Users,
  Briefcase, TrendingUp, Star, ExternalLink, Mail, Phone,
  Calendar, CheckCircle2, Clock, AlertCircle, Target,
  ArrowUpRight, ArrowDownRight, Edit, Trash2
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  location: string;
  employeeCount: string;
  website: string;
  contactEmail: string;
  contactPhone: string;
  status: 'Active' | 'Pending' | 'Inactive';
  jobPostings: number;
  applicants: number;
  hired: number;
  avgPackage: number;
  lastInteraction: string;
  partnershipLevel: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
}

export function AdminCompaniesManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const stats = {
    totalCompanies: 156,
    activePartnerships: 89,
    pendingRequests: 12,
    totalJobPostings: 47,
    totalHires: 356,
    avgResponseTime: '2.5 days'
  };

  const companies: Company[] = [
    {
      id: '1',
      name: 'Google',
      logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150',
      industry: 'Technology',
      location: 'Mountain View, CA',
      employeeCount: '10,000+',
      website: 'https://google.com',
      contactEmail: 'recruiting@google.com',
      contactPhone: '+1 650-253-0000',
      status: 'Active',
      jobPostings: 5,
      applicants: 234,
      hired: 12,
      avgPackage: 28.0,
      lastInteraction: '2 days ago',
      partnershipLevel: 'Platinum'
    },
    {
      id: '2',
      name: 'Microsoft',
      logo: 'https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=150',
      industry: 'Technology',
      location: 'Redmond, WA',
      employeeCount: '10,000+',
      website: 'https://microsoft.com',
      contactEmail: 'careers@microsoft.com',
      contactPhone: '+1 425-882-8080',
      status: 'Active',
      jobPostings: 4,
      applicants: 198,
      hired: 10,
      avgPackage: 24.5,
      lastInteraction: '1 week ago',
      partnershipLevel: 'Platinum'
    },
    {
      id: '3',
      name: 'Amazon',
      logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=150',
      industry: 'E-commerce',
      location: 'Seattle, WA',
      employeeCount: '10,000+',
      website: 'https://amazon.com',
      contactEmail: 'university@amazon.com',
      contactPhone: '+1 206-266-1000',
      status: 'Active',
      jobPostings: 6,
      applicants: 312,
      hired: 18,
      avgPackage: 22.0,
      lastInteraction: '3 days ago',
      partnershipLevel: 'Gold'
    },
    {
      id: '4',
      name: 'Flipkart',
      logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=150',
      industry: 'E-commerce',
      location: 'Bangalore, India',
      employeeCount: '5,000+',
      website: 'https://flipkart.com',
      contactEmail: 'careers@flipkart.com',
      contactPhone: '+91 80-4719-2222',
      status: 'Active',
      jobPostings: 8,
      applicants: 445,
      hired: 25,
      avgPackage: 18.5,
      lastInteraction: '1 day ago',
      partnershipLevel: 'Gold'
    },
    {
      id: '5',
      name: 'Deloitte',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150',
      industry: 'Consulting',
      location: 'Mumbai, India',
      employeeCount: '10,000+',
      website: 'https://deloitte.com',
      contactEmail: 'india@deloitte.com',
      contactPhone: '+91 22-6185-4000',
      status: 'Active',
      jobPostings: 3,
      applicants: 178,
      hired: 8,
      avgPackage: 12.5,
      lastInteraction: '5 days ago',
      partnershipLevel: 'Silver'
    },
    {
      id: '6',
      name: 'TechCorp',
      logo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=150',
      industry: 'Technology',
      location: 'Pune, India',
      employeeCount: '1,000+',
      website: 'https://techcorp.com',
      contactEmail: 'hr@techcorp.com',
      contactPhone: '+91 20-1234-5678',
      status: 'Pending',
      jobPostings: 0,
      applicants: 0,
      hired: 0,
      avgPackage: 0,
      lastInteraction: '2 weeks ago',
      partnershipLevel: 'Bronze'
    }
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = filterIndustry === 'all' || company.industry === filterIndustry;
    const matchesStatus = filterStatus === 'all' || company.status === filterStatus;
    return matchesSearch && matchesIndustry && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'success';
      case 'Pending': return 'warning';
      case 'Inactive': return 'secondary';
      default: return 'secondary';
    }
  };

  const getPartnershipColor = (level: string) => {
    switch (level) {
      case 'Platinum': return 'text-[#C8102E] bg-[#C8102E]/10';
      case 'Gold': return 'text-yellow-600 bg-yellow-500/10';
      case 'Silver': return 'text-gray-600 bg-gray-500/10';
      case 'Bronze': return 'text-orange-600 bg-orange-500/10';
      default: return 'text-gray-600 bg-gray-500/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">Companies Management</h1>
          <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
            Manage company partnerships and recruitment activities
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="md">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="primary" size="md">
            <Plus className="w-4 h-4 mr-2" />
            Add Company
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Companies</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.totalCompanies}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +8.2% growth
              </p>
            </div>
            <div className="p-2 rounded-lg bg-[rgb(var(--color-primary-light))]">
              <Building2 className="w-5 h-5 text-[rgb(var(--color-primary))]" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Active Partnerships</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.activePartnerships}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                {((stats.activePartnerships / stats.totalCompanies) * 100).toFixed(1)}% active
              </p>
            </div>
            <div className="p-2 rounded-lg bg-green-500/10">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Pending Requests</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.pendingRequests}</h3>
              <p className="text-xs text-orange-600 mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Awaiting review
              </p>
            </div>
            <div className="p-2 rounded-lg bg-orange-500/10">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Job Postings</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.totalJobPostings}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Currently active</p>
            </div>
            <div className="p-2 rounded-lg bg-[#C8102E]/10">
              <Briefcase className="w-5 h-5 text-[#C8102E]" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Hires</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.totalHires}</h3>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                +22.5% increase
              </p>
            </div>
            <div className="p-2 rounded-lg bg-green-500/10">
              <Target className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Avg Response</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.avgResponseTime}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Response time</p>
            </div>
            <div className="p-2 rounded-lg bg-[#C8102E]/10">
              <TrendingUp className="w-5 h-5 text-[#C8102E]" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
              <input
                type="text"
                placeholder="Search companies by name or industry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
              />
            </div>
          </div>
          <select
            value={filterIndustry}
            onChange={(e) => setFilterIndustry(e.target.value)}
            className="px-4 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
          >
            <option value="all">All Industries</option>
            <option value="Technology">Technology</option>
            <option value="E-commerce">E-commerce</option>
            <option value="Consulting">Consulting</option>
            <option value="Finance">Finance</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </Card>

      {/* Companies List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredCompanies.map((company) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="p-4 hover:border-[rgb(var(--color-primary))] transition-all">
              <div className="flex items-start gap-4">
                <img 
                  src={company.logo} 
                  alt={company.name} 
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">{company.name}</h3>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">{company.industry}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getStatusColor(company.status) as any}>{company.status}</Badge>
                      <div className={`px-2 py-1 rounded-lg text-xs font-medium ${getPartnershipColor(company.partnershipLevel)}`}>
                        {company.partnershipLevel}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-[rgb(var(--color-text-secondary))] mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {company.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {company.employeeCount}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 mb-3">
                    <div className="text-center p-2 rounded-lg bg-[rgb(var(--color-surface-raised))]">
                      <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{company.jobPostings}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Jobs</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-[rgb(var(--color-surface-raised))]">
                      <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{company.applicants}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Applicants</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-[rgb(var(--color-surface-raised))]">
                      <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{company.hired}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Hired</p>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-[rgb(var(--color-surface-raised))]">
                      <p className="text-lg font-bold text-[rgb(var(--color-text-primary))]">₹{company.avgPackage}L</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Avg Pkg</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[rgb(var(--color-border))]">
                    <div className="text-xs text-[rgb(var(--color-text-tertiary))]">
                      Last interaction: {company.lastInteraction}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                      <Button variant="secondary" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}