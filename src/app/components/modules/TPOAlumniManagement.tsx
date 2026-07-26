import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Building2, MapPin, Briefcase, Mail, Linkedin,
  Search, Download, Plus, CheckCircle, TrendingUp, X, Network
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { mockApi } from '../../data/syntheticData';
import { PermissionGate } from '../auth/PermissionGate';

export const TPOAlumniManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBatch, setSelectedBatch] = useState<string>('all');
  
  const [alumniProfiles, setAlumniProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlumni, setSelectedAlumni] = useState<any | null>(null);

  useEffect(() => {
    const fetchAlumni = async () => {
      setLoading(true);
      const data = await mockApi.getAllAlumniProfiles();
      setAlumniProfiles(data);
      setLoading(false);
    };
    fetchAlumni();
  }, []);

  const filteredAlumni = alumniProfiles.filter(alumni => {
    const matchesSearch = alumni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alumni.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alumni.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBatch = selectedBatch === 'all' || alumni.batch.toString() === selectedBatch;
    return matchesSearch && matchesBatch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">
          Alumni Pipeline & Network
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Track and manage alumni connections across companies and industries
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Mapped Alumni</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">
                {loading ? '...' : alumniProfiles.length}
              </h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Verified relationships</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-primary-light))]">
              <Users className="w-6 h-6 text-[rgb(var(--color-primary))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Mentors Available</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-info))]">
                {loading ? '...' : alumniProfiles.filter(a => a.mentorshipOptIn).length}
              </h3>
              <p className="text-xs text-[rgb(var(--color-info))] mt-1">Opted-in for guidance</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-info-light))]">
              <Network className="w-6 h-6 text-[rgb(var(--color-info))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Referral Network</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-success))]">
                {loading ? '...' : alumniProfiles.filter(a => a.referralOptIn).length}
              </h3>
              <p className="text-xs text-[rgb(var(--color-success))] mt-1">Active referral partners</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-success-light))]">
              <TrendingUp className="w-6 h-6 text-[rgb(var(--color-success))]" />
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
                placeholder="Search alumni by name, company, or position..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto">
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="glossy-input px-3 py-2 text-sm rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))]"
            >
              <option value="all">All Batches</option>
              <option value="2022">2022</option>
              <option value="2023">2023</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>

            <PermissionGate action="export" resource="student_data">
              <Button size="sm" variant="secondary">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </PermissionGate>

            <PermissionGate action="edit" resource="student_data">
              <Button size="sm" variant="primary">
                <Plus className="w-4 h-4 mr-2" />
                Add Mapping
              </Button>
            </PermissionGate>
          </div>
        </div>

        {/* Alumni List */}
        {loading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[rgb(var(--color-primary))]"></div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">
                {filteredAlumni.length} Network Connections
              </h3>
            </div>

            {filteredAlumni.map((alumni, index) => (
              <motion.div
                key={alumni.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 rounded-xl border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] transition-all bg-[rgb(var(--color-surface))] cursor-pointer"
                onClick={() => setSelectedAlumni(alumni)}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  {/* Alumni Info */}
                  <div className="flex-1">
                    <h3 className="font-bold text-[rgb(var(--color-text-primary))] mb-1">{alumni.name}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-[rgb(var(--color-text-secondary))]">
                      <div className="flex items-center gap-1 font-semibold text-[rgb(var(--color-primary))]">
                        <Building2 className="w-4 h-4" />
                        <span>{alumni.company}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span>{alumni.position}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{alumni.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Network Badges */}
                  <div className="flex gap-2">
                    {alumni.mentorshipOptIn && (
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full flex items-center font-bold shadow-sm">
                        <CheckCircle className="w-3 h-3 mr-1" /> Mentor
                      </span>
                    )}
                    {alumni.referralOptIn && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full flex items-center font-bold shadow-sm">
                        <CheckCircle className="w-3 h-3 mr-1" /> Referrals
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </Card>

      {/* Alumni Detail Modal */}
      <AnimatePresence>
        {selectedAlumni && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setSelectedAlumni(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50 px-4"
            >
              <Card className="glossy-card p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{selectedAlumni.name}</h2>
                    <p className="text-[rgb(var(--color-text-secondary))]">{selectedAlumni.position} at {selectedAlumni.company}</p>
                    <div className="flex gap-2 mt-3">
                      {selectedAlumni.mentorshipOptIn && (
                        <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded border border-purple-200">
                          Available for Mentorship
                        </span>
                      )}
                      {selectedAlumni.referralOptIn && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded border border-blue-200">
                          Provides Referrals
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedAlumni(null)}
                    className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-3 bg-[rgb(var(--color-surface))] rounded border border-[rgb(var(--color-border))]">
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Roll Number</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">{selectedAlumni.rollNumber}</p>
                  </div>
                  <div className="p-3 bg-[rgb(var(--color-surface))] rounded border border-[rgb(var(--color-border))]">
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Graduation Batch</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">{selectedAlumni.batch}</p>
                  </div>
                  <div className="p-3 bg-[rgb(var(--color-surface))] rounded border border-[rgb(var(--color-border))]">
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Department</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))] uppercase">{selectedAlumni.department}</p>
                  </div>
                  <div className="p-3 bg-[rgb(var(--color-surface))] rounded border border-[rgb(var(--color-border))]">
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Location</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">{selectedAlumni.location}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <PermissionGate action="view" resource="student_data" fallback={
                    <Button variant="secondary" className="flex-1 opacity-50 cursor-not-allowed">
                      <Mail className="w-4 h-4 mr-2" />
                      Contact hidden
                    </Button>
                  }>
                    <Button variant="primary" className="flex-1">
                      <Mail className="w-4 h-4 mr-2" />
                      {selectedAlumni.email}
                    </Button>
                  </PermissionGate>

                  <Button variant="secondary" className="flex-1">
                    <Linkedin className="w-4 h-4 mr-2" />
                    View LinkedIn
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