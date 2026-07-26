import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2, TrendingUp, Users, Mail, Phone, Calendar, AlertCircle,
  CheckCircle, Clock, Target, ArrowRight, Plus, MoreVertical, Edit,
  Trash2, MessageSquare, Share2, ChevronRight, Zap, Award, Eye
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Input } from '../ui/Input';
import { useToast } from '../ui/Toast';
import { mockApi } from '../../data/syntheticData';
import { Lead } from '../../types/domain';
import { PermissionGate } from '../auth/PermissionGate';

export const TPOLeadPipelineComplete: React.FC = () => {
  const toast = useToast();
  const [kanbanLeads, setKanbanLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [showLeadDetail, setShowLeadDetail] = useState(false);
  const [showAddLead, setShowAddLead] = useState(false);
  const [newLeadName, setNewLeadName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const statuses = ['Proposed', 'Contacted', 'Responding', 'Active partner'] as const;

  useEffect(() => {
    const fetchLeads = async () => {
      setLoading(true);
      const data = await mockApi.getLeads();
      // Normalize statuses for Kanban view if needed, or keep as is
      setKanbanLeads(data);
      setLoading(false);
    };
    fetchLeads();
  }, []);

  const getLeadsByStatus = (status: string) => {
    return kanbanLeads
      .filter(lead => lead.stage === status)
      .filter(lead => (lead.targetCompanyName || '').toLowerCase().includes(searchQuery.toLowerCase()));
  };

  const handleMoveLead = (leadId: string, newStatus: string) => {
    setKanbanLeads(leads =>
      leads.map(lead =>
        lead.id === leadId ? { ...lead, stage: newStatus as any } : lead
      )
    );
    toast.success('Lead Moved', `Lead moved to ${newStatus}`);
  };

  const handleAddLead = () => {
    if (!newLeadName.trim()) return;
    const newLead: Lead = {
      id: `lead-${kanbanLeads.length + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      targetCompanyName: newLeadName,
      source: 'tpo_research',
      evidenceLinks: [],
      rationale: 'Manually added to pipeline.',
      stage: 'Proposed',
      approvalState: 'approved'
    };
    setKanbanLeads([...kanbanLeads, newLead]);
    setNewLeadName('');
    setShowAddLead(false);
    toast.success('Lead Added', `${newLeadName} added to pipeline`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Proposed':
        return 'border-l-4 border-[rgb(var(--color-warning))]';
      case 'Contacted':
        return 'border-l-4 border-[rgb(var(--color-info))]';
      case 'Responding':
        return 'border-l-4 border-[rgb(var(--color-primary))]';
      case 'Active partner':
        return 'border-l-4 border-[rgb(var(--color-success))]';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-1">
          TPO Lead Pipeline
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Manage company relationships and track lead progression through the pipeline
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {statuses.map((status, index) => (
          <motion.div key={status} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
            <Card className="p-4 text-center">
              <div className={`text-2xl font-bold ${
                status === 'Proposed' ? 'text-[rgb(var(--color-warning))]' : 
                status === 'Contacted' ? 'text-[rgb(var(--color-info))]' : 
                status === 'Responding' ? 'text-[rgb(var(--color-primary))]' : 
                'text-[rgb(var(--color-success))]'
              }`}>
                {loading ? '...' : getLeadsByStatus(status).length}
              </div>
              <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">{status}</div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex gap-2 flex-wrap">
        <Input
          placeholder="Search leads..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 min-w-[200px]"
          prefix={<Building2 className="w-4 h-4" />}
        />
        <PermissionGate action="edit" resource="lead" fallback={
          <Button disabled title="You do not have permission to add leads">
            <Plus className="w-4 h-4 mr-1" /> Add Lead
          </Button>
        }>
          <Button onClick={() => setShowAddLead(true)}>
            <Plus className="w-4 h-4 mr-1" /> Add Lead
          </Button>
        </PermissionGate>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 overflow-x-auto pb-4">
        {statuses.map((status, idx) => (
          <motion.div
            key={status}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="min-w-[280px]"
          >
            <div className="bg-[rgb(var(--color-surface))]/50 border border-[rgb(var(--color-border))] rounded-lg p-4">
              <div className="mb-4">
                <h3 className="font-semibold capitalize text-[rgb(var(--color-text-primary))]">
                  {status}
                </h3>
                <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                  {loading ? '...' : getLeadsByStatus(status).length} leads
                </p>
              </div>

              <div className="space-y-2 min-h-[500px]">
                {loading ? (
                   <div className="flex justify-center p-4">
                     <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[rgb(var(--color-primary))]"></div>
                   </div>
                ) : (
                  <AnimatePresence>
                    {getLeadsByStatus(status).map((lead, idx) => (
                      <motion.div
                        key={lead.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ delay: idx * 0.05 }}
                        onClick={() => {
                          setSelectedLead(lead);
                          setShowLeadDetail(true);
                        }}
                        className="cursor-pointer group"
                      >
                        <Card className={`p-3 hover:shadow-md transition-all ${getStatusColor(status)}`}>
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm text-[rgb(var(--color-text-primary))]">
                                {lead.targetCompanyName}
                              </h4>
                            </div>
                            <div className="px-2 py-1 rounded text-xs font-bold text-blue-700 bg-blue-100 uppercase">
                              {lead.source}
                            </div>
                          </div>

                          <div className="space-y-1 text-xs text-[rgb(var(--color-text-secondary))] mb-2 line-clamp-2">
                            {lead.rationale}
                          </div>

                          {status !== 'Active partner' && (
                            <PermissionGate action="edit" resource="lead">
                              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleMoveLead(lead.id, statuses[statuses.indexOf(status as any) + 1]);
                                  }}
                                  className="flex-1 px-2 py-1 text-xs bg-[rgb(var(--color-primary))] text-white rounded hover:bg-[rgb(var(--color-primary-hover))]"
                                >
                                  <ArrowRight className="w-3 h-3 mx-auto" />
                                </button>
                              </div>
                            </PermissionGate>
                          )}
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lead Detail Modal */}
      <AnimatePresence>
        {showLeadDetail && selectedLead && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowLeadDetail(false)}
            className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[rgb(var(--color-surface))] rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-[rgb(var(--color-border))]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-bold text-xl text-[rgb(var(--color-text-primary))]">{selectedLead.targetCompanyName}</h2>
                  <div className="mt-1">
                     <Badge variant="outline" className="capitalize mr-2">{selectedLead.stage}</Badge>
                     <Badge variant="outline" className="uppercase text-blue-600 border-blue-200 bg-blue-50">Source: {selectedLead.source}</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-[rgb(var(--color-border))] pt-4">
                <div>
                  <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-1">Rationale</p>
                  <p className="text-sm font-medium">{selectedLead.rationale}</p>
                </div>

                <div>
                  <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-1">Evidence / Signals</p>
                  <ul className="text-sm list-disc pl-5">
                    {selectedLead.evidenceLinks.map((link, i) => (
                      <li key={i} className="text-[rgb(var(--color-primary))] break-all">
                         <a href={link} target="_blank" rel="noreferrer" className="hover:underline">{link}</a>
                      </li>
                    ))}
                    {selectedLead.evidenceLinks.length === 0 && (
                      <li className="text-[rgb(var(--color-text-tertiary))] list-none -ml-5">No evidence links provided</li>
                    )}
                  </ul>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-[rgb(var(--color-border))]">
                {selectedLead.stage !== 'Active partner' && (
                  <PermissionGate action="edit" resource="lead">
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        const nextIdx = statuses.indexOf(selectedLead.stage as any) + 1;
                        if (nextIdx < statuses.length) {
                          handleMoveLead(selectedLead.id, statuses[nextIdx]);
                          setShowLeadDetail(false);
                        }
                      }}
                    >
                      <ArrowRight className="w-4 h-4 mr-1" />
                      Move to {statuses[statuses.indexOf(selectedLead.stage as any) + 1]}
                    </Button>
                  </PermissionGate>
                )}
                
                <PermissionGate action="edit" resource="lead">
                  <Button size="sm" variant="outline" className="w-full">
                    <Mail className="w-4 h-4 mr-1" />
                    Send Outreach
                  </Button>
                </PermissionGate>
                
                <PermissionGate action="delete" resource="lead">
                  <Button size="sm" variant="outline" className="w-full text-red-600 hover:bg-red-50 hover:text-red-700 hover:border-red-200">
                    <Trash2 className="w-4 h-4 mr-1" />
                    Discard Lead
                  </Button>
                </PermissionGate>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Lead Modal */}
      <AnimatePresence>
        {showAddLead && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddLead(false)}
            className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[rgb(var(--color-surface))] rounded-xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-[rgb(var(--color-border))]"
            >
              <h2 className="font-bold text-lg">Add New Lead</h2>

              <div>
                <label className="block text-sm font-medium mb-2">Company Name</label>
                <Input
                  placeholder="Enter target company name"
                  value={newLeadName}
                  onChange={(e) => setNewLeadName(e.target.value)}
                />
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowAddLead(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1"
                  onClick={handleAddLead}
                  disabled={!newLeadName.trim()}
                >
                  Add Lead
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
