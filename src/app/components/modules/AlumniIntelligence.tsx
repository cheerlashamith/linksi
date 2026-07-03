import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { SearchBar } from '../ui/SearchBar';
import { Select } from '../ui/Select';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Mail, Linkedin, MapPin, Briefcase, Building2, Calendar } from 'lucide-react';

export function AlumniIntelligence() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('all');
  const [filterYear, setFilterYear] = useState('all');
  
  const alumni = [
    {
      id: '1',
      name: 'Sarah Mitchell',
      graduation: '2018',
      degree: 'Computer Science',
      company: 'Microsoft',
      position: 'Senior Software Engineer',
      location: 'Seattle, WA',
      industry: 'Technology',
      connections: 245,
      status: 'Mentor Available',
    },
    {
      id: '2',
      name: 'David Chen',
      graduation: '2016',
      degree: 'Business Administration',
      company: 'Goldman Sachs',
      position: 'VP Investment Banking',
      location: 'New York, NY',
      industry: 'Finance',
      connections: 412,
      status: 'Open to Connect',
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      graduation: '2019',
      degree: 'Data Science',
      company: 'Amazon',
      position: 'ML Engineer',
      location: 'Austin, TX',
      industry: 'Technology',
      connections: 198,
      status: 'Mentor Available',
    },
    {
      id: '4',
      name: 'Michael Thompson',
      graduation: '2015',
      degree: 'Mechanical Engineering',
      company: 'Tesla',
      position: 'Engineering Manager',
      location: 'Fremont, CA',
      industry: 'Automotive',
      connections: 356,
      status: 'Open to Connect',
    },
  ];
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="mb-2">Alumni Intelligence</h2>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Connect with alumni, access career insights, and leverage the network
        </p>
      </div>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Alumni', value: '12,847' },
          { label: 'Active Mentors', value: '1,234' },
          { label: 'Countries', value: '45' },
          { label: 'Companies', value: '3,456' },
        ].map((stat, index) => (
          <Card key={index}>
            <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">
              {stat.label}
            </p>
            <p className="text-2xl font-semibold text-[rgb(var(--color-text-primary))]">
              {stat.value}
            </p>
          </Card>
        ))}
      </div>
      
      {/* Search and Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SearchBar 
            placeholder="Search alumni by name, company, or role..."
            value={searchQuery}
            onChange={setSearchQuery}
          />
          <Select
            options={[
              { value: 'all', label: 'All Industries' },
              { value: 'technology', label: 'Technology' },
              { value: 'finance', label: 'Finance' },
              { value: 'consulting', label: 'Consulting' },
            ]}
            value={filterIndustry}
            onChange={setFilterIndustry}
          />
          <Select
            options={[
              { value: 'all', label: 'All Years' },
              { value: '2020-2024', label: '2020-2024' },
              { value: '2015-2019', label: '2015-2019' },
              { value: '2010-2014', label: '2010-2014' },
            ]}
            value={filterYear}
            onChange={setFilterYear}
          />
        </div>
      </Card>
      
      {/* Alumni List */}
      <div className="space-y-4">
        {alumni.map((person) => (
          <Card key={person.id} hoverable>
            <div className="flex items-start gap-6">
              <Avatar name={person.name} size="xl" />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-[rgb(var(--color-text-primary))] mb-1">
                      {person.name}
                    </h4>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="info" size="sm">
                        Class of {person.graduation}
                      </Badge>
                      <Badge variant="default" size="sm">
                        {person.degree}
                      </Badge>
                    </div>
                  </div>
                  <Badge variant="success">
                    {person.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                    <Briefcase className="w-4 h-4" />
                    <span>{person.position}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                    <Building2 className="w-4 h-4" />
                    <span>{person.company}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                    <MapPin className="w-4 h-4" />
                    <span>{person.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                    <Building2 className="w-4 h-4" />
                    <span>{person.industry}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-[rgb(var(--color-border))]">
                  <div className="text-sm text-[rgb(var(--color-text-secondary))]">
                    {person.connections} connections in network
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Mail className="w-4 h-4 mr-1.5" />
                      Email
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Linkedin className="w-4 h-4 mr-1.5" />
                      LinkedIn
                    </Button>
                    <Button variant="primary" size="sm">
                      View Profile
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}