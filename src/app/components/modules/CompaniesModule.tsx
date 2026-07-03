import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { SearchBar } from '../ui/SearchBar';
import { Select } from '../ui/Select';
import { Badge } from '../ui/Badge';
import { Building2, MapPin, Users, TrendingUp, ExternalLink, Star, Filter, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';

interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  sector: string;
  location: string;
  hiringStatus: 'active' | 'paused' | 'closed';
  openPositions: number;
  alumniCount: number;
  avgPackage: string;
  tags: string[];
  rating: number;
  linkedInUrl: string;
}

export function CompaniesModule() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  
  const companies: Company[] = [
    {
      id: '1',
      name: 'Microsoft Corporation',
      logo: 'MS',
      industry: 'Technology',
      sector: 'Cloud & Software',
      location: 'Redmond, WA',
      hiringStatus: 'active',
      openPositions: 24,
      alumniCount: 156,
      avgPackage: '$145K',
      tags: ['Enterprise', 'Cloud', 'AI'],
      rating: 4.8,
      linkedInUrl: 'https://www.linkedin.com/company/microsoft'
    },
    {
      id: '2',
      name: 'Goldman Sachs',
      logo: 'GS',
      industry: 'Finance',
      sector: 'Investment Banking',
      location: 'New York, NY',
      hiringStatus: 'active',
      openPositions: 18,
      alumniCount: 92,
      avgPackage: '$165K',
      tags: ['Banking', 'Analytics', 'Trading'],
      rating: 4.6,
      linkedInUrl: 'https://www.linkedin.com/company/goldman-sachs'
    },
    {
      id: '3',
      name: 'Amazon Web Services',
      logo: 'AWS',
      industry: 'Technology',
      sector: 'Cloud Computing',
      location: 'Seattle, WA',
      hiringStatus: 'active',
      openPositions: 32,
      alumniCount: 203,
      avgPackage: '$152K',
      tags: ['Cloud', 'DevOps', 'Infrastructure'],
      rating: 4.7,
      linkedInUrl: 'https://www.linkedin.com/company/amazon-web-services'
    },
    {
      id: '4',
      name: 'McKinsey & Company',
      logo: 'McK',
      industry: 'Consulting',
      sector: 'Management Consulting',
      location: 'New York, NY',
      hiringStatus: 'paused',
      openPositions: 8,
      alumniCount: 67,
      avgPackage: '$175K',
      tags: ['Strategy', 'Consulting', 'Analytics'],
      rating: 4.9,
      linkedInUrl: 'https://www.linkedin.com/company/mckinsey'
    },
    {
      id: '5',
      name: 'Meta Platforms',
      logo: 'Meta',
      industry: 'Technology',
      sector: 'Social Media',
      location: 'Menlo Park, CA',
      hiringStatus: 'active',
      openPositions: 21,
      alumniCount: 134,
      avgPackage: '$158K',
      tags: ['Social', 'VR/AR', 'Mobile'],
      rating: 4.5,
      linkedInUrl: 'https://www.linkedin.com/company/meta'
    },
    {
      id: '6',
      name: 'Boston Consulting Group',
      logo: 'BCG',
      industry: 'Consulting',
      sector: 'Management Consulting',
      location: 'Boston, MA',
      hiringStatus: 'active',
      openPositions: 15,
      alumniCount: 78,
      avgPackage: '$170K',
      tags: ['Strategy', 'Digital', 'Operations'],
      rating: 4.8,
      linkedInUrl: 'https://www.linkedin.com/company/boston-consulting-group'
    },
    {
      id: '7',
      name: 'Apple Inc.',
      logo: 'AAPL',
      industry: 'Technology',
      sector: 'Consumer Electronics',
      location: 'Cupertino, CA',
      hiringStatus: 'closed',
      openPositions: 0,
      alumniCount: 112,
      avgPackage: '$162K',
      tags: ['Hardware', 'Software', 'Design'],
      rating: 4.7,
      linkedInUrl: 'https://www.linkedin.com/company/apple'
    },
    {
      id: '8',
      name: 'JPMorgan Chase',
      logo: 'JPM',
      industry: 'Finance',
      sector: 'Banking & Financial Services',
      location: 'New York, NY',
      hiringStatus: 'active',
      openPositions: 27,
      alumniCount: 145,
      avgPackage: '$148K',
      tags: ['Banking', 'FinTech', 'Risk'],
      rating: 4.4,
      linkedInUrl: 'https://www.linkedin.com/company/jpmorgan-chase'
    },
  ];
  
  const statusColors = {
    active: 'success' as const,
    paused: 'warning' as const,
    closed: 'default' as const,
  };
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="mb-2">Companies & Industry</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Explore partner companies, hiring opportunities, and industry insights
        </p>
      </div>
      
      {/* Filters and Search */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <SearchBar 
            placeholder="Search companies..."
            value={searchQuery}
            onChange={setSearchQuery}
          />
          
          <Select
            options={[
              { value: 'all', label: 'All Industries' },
              { value: 'technology', label: 'Technology' },
              { value: 'finance', label: 'Finance' },
              { value: 'consulting', label: 'Consulting' },
              { value: 'healthcare', label: 'Healthcare' },
            ]}
            value={filterIndustry}
            onChange={setFilterIndustry}
          />
          
          <Select
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active Hiring' },
              { value: 'paused', label: 'Paused' },
              { value: 'closed', label: 'Closed' },
            ]}
            value={filterStatus}
            onChange={setFilterStatus}
          />
          
          <Select
            options={[
              { value: 'name', label: 'Sort by Name' },
              { value: 'positions', label: 'Open Positions' },
              { value: 'alumni', label: 'Alumni Count' },
              { value: 'package', label: 'Avg Package' },
            ]}
            value={sortBy}
            onChange={setSortBy}
          />
        </div>
      </Card>
      
      {/* Companies Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {companies.map((company, index) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card hoverable>
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-lg bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary))] flex items-center justify-center font-semibold text-sm flex-shrink-0">
                      {company.logo}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[rgb(var(--color-text-primary))] mb-1">
                        {company.name}
                      </h4>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-[rgb(var(--color-text-secondary))]">
                          {company.sector}
                        </span>
                        <span className="text-[rgb(var(--color-text-tertiary))]">•</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-[rgb(var(--color-warning))] fill-current" />
                          <span className="text-sm font-medium text-[rgb(var(--color-text-primary))]">
                            {company.rating}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {company.tags.map((tag, i) => (
                          <Badge key={i} variant="default" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Badge variant={statusColors[company.hiringStatus]}>
                    {company.hiringStatus === 'active' ? 'Hiring' : 
                     company.hiringStatus === 'paused' ? 'Paused' : 'Closed'}
                  </Badge>
                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-[rgb(var(--color-border))]">
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <TrendingUp className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        Positions
                      </span>
                    </div>
                    <p className="text-base font-semibold text-[rgb(var(--color-text-primary))]">
                      {company.openPositions}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <Users className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        Alumni
                      </span>
                    </div>
                    <p className="text-base font-semibold text-[rgb(var(--color-text-primary))]">
                      {company.alumniCount}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <Building2 className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        Avg Package
                      </span>
                    </div>
                    <p className="text-base font-semibold text-[rgb(var(--color-success))]">
                      {company.avgPackage}
                    </p>
                  </div>
                </div>
                
                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-sm text-[rgb(var(--color-text-secondary))]">
                    <MapPin className="w-4 h-4" />
                    <span>{company.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a 
                      href={company.linkedInUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block"
                    >
                      <Button variant="ghost" size="sm">
                        <Linkedin className="w-4 h-4 mr-1.5" />
                        View Profile
                      </Button>
                    </a>
                    <a 
                      href={`${company.linkedInUrl}/jobs`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block"
                    >
                      <Button variant="primary" size="sm">
                        <ExternalLink className="w-4 h-4 mr-1.5" />
                        View Jobs
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-[rgb(var(--color-text-secondary))]">
          Showing 8 of 234 companies
        </p>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm">
            Previous
          </Button>
          <div className="flex items-center gap-1">
            {[1, 2, 3, '...', 30].map((page, i) => (
              <button
                key={i}
                className={`w-8 h-8 rounded-md text-sm font-medium transition-colors duration-200 ${
                  page === 1
                    ? 'bg-[rgb(var(--color-primary))] text-white'
                    : 'text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))]'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          <Button variant="secondary" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}