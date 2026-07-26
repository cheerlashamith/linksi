import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Search, MapPin, Users, Target, ChevronRight, X, ExternalLink, Network, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { mockApi } from '../../data/syntheticData';
import { Company, AlumniRelationship } from '../../types/domain';

export const TPOCompaniesManagement: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [companyAlumni, setCompanyAlumni] = useState<AlumniRelationship[]>([]);
  const [loadingAlumni, setLoadingAlumni] = useState(false);

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      const data = await mockApi.getCompanies();
      setCompanies(data);
      setLoading(false);
    };
    fetchCompanies();
  }, []);

  const handleCompanyClick = async (company: Company) => {
    setSelectedCompany(company);
    setLoadingAlumni(true);
    const alumni = await mockApi.getAlumniByCompanyId(company.id);
    setCompanyAlumni(alumni);
    setLoadingAlumni(false);
  };

  const filteredCompanies = companies.filter(company => 
    company.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    company.industry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">
          Company Intelligence
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Track company relationships, alumni presence, and hiring pipelines
        </p>
      </div>

      <Card className="glossy-card p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6">
          <div className="w-full sm:max-w-md relative">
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

        {loading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[rgb(var(--color-primary))]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleCompanyClick(company)}
                className="group cursor-pointer"
              >
                <Card className={`glossy-card p-5 hover:shadow-xl transition-all h-full flex flex-col border-t-4 ${
                  company.status === 'active' 
                    ? 'border-t-[rgb(var(--color-success))]' 
                    : company.status === 'lead' ? 'border-t-[rgb(var(--color-warning))]' : 'border-t-[rgb(var(--color-border))]'
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-12 h-12 rounded-xl bg-[rgb(var(--color-primary-light))] flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-[rgb(var(--color-primary))]" />
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full uppercase ${
                      company.status === 'active' ? 'bg-[rgb(var(--color-success-light))] text-[rgb(var(--color-success))]' :
                      company.status === 'lead' ? 'bg-[rgb(var(--color-warning-light))] text-[rgb(var(--color-warning))]' :
                      'bg-[rgb(var(--color-border))] text-[rgb(var(--color-text-secondary))]'
                    }`}>
                      {company.status}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-1 group-hover:text-[rgb(var(--color-primary))] transition-colors">
                      {company.displayName}
                    </h3>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                      {company.industry}
                    </p>
                  </div>

                  <div className="space-y-2 mb-4 flex-1">
                    <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                      <MapPin className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      <span className="truncate">{company.locations.join(', ')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-secondary))]">
                      <Target className="w-4 h-4 text-[rgb(var(--color-info))]" />
                      <span>Score: {company.relationshipScore}/100</span>
                    </div>
                  </div>

                  <Button size="sm" variant="secondary" className="w-full">
                    View Intelligence <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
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
                  <div>
                    <h2 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{selectedCompany.displayName}</h2>
                    <p className="text-[rgb(var(--color-text-secondary))]">{selectedCompany.legalName} • {selectedCompany.industry}</p>
                    <div className="flex gap-2 mt-2">
                      <a href={selectedCompany.website} target="_blank" rel="noreferrer" className="text-xs text-[rgb(var(--color-primary))] flex items-center hover:underline">
                        <ExternalLink className="w-3 h-3 mr-1" /> Website
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCompany(null)}
                    className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-primary-light))] border border-[rgb(var(--color-primary))/20]">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-[rgb(var(--color-primary))]" />
                      <span className="text-sm font-semibold text-[rgb(var(--color-primary))]">Size Band</span>
                    </div>
                    <p className="text-xl font-bold text-[rgb(var(--color-primary))]">{selectedCompany.companySizeBand}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-success-light))] border border-[rgb(var(--color-success))/20]">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-4 h-4 text-[rgb(var(--color-success))]" />
                      <span className="text-sm font-semibold text-[rgb(var(--color-success))]">Relationship Score</span>
                    </div>
                    <p className="text-xl font-bold text-[rgb(var(--color-success))]">{selectedCompany.relationshipScore}/100</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[rgb(var(--color-info-light))] border border-[rgb(var(--color-info))/20]">
                    <div className="flex items-center gap-2 mb-2">
                      <Network className="w-4 h-4 text-[rgb(var(--color-info))]" />
                      <span className="text-sm font-semibold text-[rgb(var(--color-info))]">Alumni Network</span>
                    </div>
                    <p className="text-xl font-bold text-[rgb(var(--color-info))]">
                      {loadingAlumni ? '...' : companyAlumni.length} connected
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-[rgb(var(--color-primary))]" /> 
                    Alumni Footprint
                  </h3>
                  
                  {loadingAlumni ? (
                    <div className="animate-pulse flex space-x-4">
                      <div className="flex-1 space-y-4 py-1">
                        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                        <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  ) : companyAlumni.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {companyAlumni.map(alumni => (
                        <div key={alumni.id} className="p-3 border border-[rgb(var(--color-border))] rounded-lg flex items-center justify-between">
                          <div>
                            <p className="font-medium text-[rgb(var(--color-text-primary))]">{alumni.roleTitle}</p>
                            <p className="text-xs text-[rgb(var(--color-text-secondary))]">ID: {alumni.studentId}</p>
                          </div>
                          <div className="flex gap-2">
                            {alumni.mentorshipOptIn && (
                              <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full flex items-center" title="Opted-in for mentorship">
                                <CheckCircle className="w-3 h-3 mr-1" /> Mentor
                              </span>
                            )}
                            {alumni.referralOptIn && (
                              <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full flex items-center" title="Opted-in for referrals">
                                <CheckCircle className="w-3 h-3 mr-1" /> Referrals
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[rgb(var(--color-text-tertiary))] p-4 bg-[rgb(var(--color-surface))] rounded-lg border border-dashed border-[rgb(var(--color-border))]">
                      No alumni currently mapped to this organization.
                    </p>
                  )}
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};