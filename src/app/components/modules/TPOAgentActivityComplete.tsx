import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity, CheckCircle, Clock, AlertCircle, Zap, Eye, Filter, Search,
  ChevronRight, MessageSquare, User, Briefcase, TrendingUp, Download,
  RefreshCw, ThumbsUp, ThumbsDown, Lock, Database, Code, Brain
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Input } from '../ui/Input';
import { useToast } from '../ui/Toast';
import { agentActivity, pendingApprovals } from '../../data/dummy';

interface AgentAction {
  id: string;
  type: 'SCORE_COMPUTED' | 'RESUME_ANALYZED' | 'LEAD_PROPOSED' | 'EMAIL_DRAFTED' | 'INTERVIEW_CONDUCTED';
  agent: string;
  timestamp: Date;
  student?: string;
  job?: string;
  company?: string;
  score?: number;
  reasoning: string;
  status: 'completed' | 'pending-approval' | 'approved' | 'rejected';
  evidence?: {
    queryId: string;
    weights: Record<string, number>;
    inputs: Record<string, any>;
  };
}

interface ApprovalRequest {
  id: string;
  actionId: string;
  type: string;
  description: string;
  draftContent: string;
  requestedAt: Date;
  expiresAt: Date;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
}

export const TPOAgentActivityComplete: React.FC = () => {
  const toast = useToast();
  const [activeView, setActiveView] = useState<'activity' | 'approvals' | 'evidence'>('activity');
  const [activities, setActivities] = useState<AgentAction[]>(agentActivity as any);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedActivity, setSelectedActivity] = useState<AgentAction | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(pendingApprovals.map((a: any, idx) => ({
    id: a.id,
    actionId: `act${idx + 1}`,
    type: a.type,
    description: a.action,
    draftContent: a.draftContent,
    requestedAt: a.createdAt,
    expiresAt: a.expiresAt,
    status: a.status,
    rejectionReason: undefined
  })));

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = (activity.student?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          activity.job?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          activity.company?.toLowerCase().includes(searchQuery.toLowerCase())) ?? true;
    const matchesType = filterType === 'all' || activity.type === filterType;
    return matchesSearch && matchesType;
  });

  const filteredApprovals = approvals.filter(a => a.status === 'pending');

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'SCORE_COMPUTED':
        return <TrendingUp className="w-4 h-4" />;
      case 'RESUME_ANALYZED':
        return <FileText className="w-4 h-4" />;
      case 'LEAD_PROPOSED':
        return <Zap className="w-4 h-4" />;
      case 'EMAIL_DRAFTED':
        return <MessageSquare className="w-4 h-4" />;
      case 'INTERVIEW_CONDUCTED':
        return <Brain className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'SCORE_COMPUTED':
        return 'text-[rgb(var(--color-info))] bg-[rgb(var(--color-info-light))]';
      case 'RESUME_ANALYZED':
        return 'text-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary-light))]';
      case 'LEAD_PROPOSED':
        return 'text-[rgb(var(--color-success))] bg-[rgb(var(--color-success-light))]';
      case 'EMAIL_DRAFTED':
        return 'text-[rgb(var(--color-warning))] bg-[rgb(var(--color-warning-light))]';
      case 'INTERVIEW_CONDUCTED':
        return 'text-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary-light))]';
      default:
        return 'text-[rgb(var(--color-text-secondary))] bg-[rgb(var(--color-background-secondary))]';
    }
  };

  const handleApprove = (approvalId: string) => {
    setApprovals(approvals.map(a =>
      a.id === approvalId ? { ...a, status: 'approved' } : a
    ));
    toast.success('Action Approved', 'The pending action has been approved and will be executed.');
  };

  const handleReject = (approvalId: string) => {
    setApprovals(approvals.map(a =>
      a.id === approvalId ? { ...a, status: 'rejected', rejectionReason: 'Rejected by TPO' } : a
    ));
    toast.info('Action Rejected', 'The pending action has been rejected.');
  };

  const handleApproveAll = () => {
    setApprovals(approvals.map(a =>
      a.status === 'pending' ? { ...a, status: 'approved' } : a
    ));
    toast.success('Approved All', `${filteredApprovals.length} actions approved`);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-1">
          AI Agent Activity Center
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Monitor AI agent actions, review evidence, and manage approvals
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-[rgb(var(--color-border))]">
        {[
          { id: 'activity', label: 'Activity Feed', icon: Activity },
          { id: 'approvals', label: 'Approval Queue', icon: Lock },
          { id: 'evidence', label: 'Evidence Viewer', icon: Database }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveView(tab.id as any)}
            className={`px-4 py-3 font-medium border-b-2 transition-all flex items-center gap-2 ${
              activeView === tab.id
                ? 'border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))]'
                : 'border-transparent text-[rgb(var(--color-text-secondary))]'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{tab.label}</span>
            {tab.id === 'approvals' && filteredApprovals.length > 0 && (
              <Badge className="ml-1 bg-[rgb(var(--color-warning))] text-white">{filteredApprovals.length}</Badge>
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Activity Feed View */}
        {activeView === 'activity' && (
          <motion.div
            key="activity"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="flex gap-2 flex-wrap">
              <Input
                placeholder="Search activities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 min-w-[200px]"
                prefix={<Search className="w-4 h-4" />}
              />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-[rgb(var(--color-border))] rounded-lg text-sm"
              >
                <option value="all">All Types</option>
                <option value="SCORE_COMPUTED">Score Computed</option>
                <option value="RESUME_ANALYZED">Resume Analyzed</option>
                <option value="LEAD_PROPOSED">Lead Proposed</option>
                <option value="EMAIL_DRAFTED">Email Drafted</option>
              </select>
            </div>

            <div className="space-y-3">
              {filteredActivities.map((activity, idx) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => {
                    setSelectedActivity(activity);
                    setShowDetail(true);
                  }}
                  className="cursor-pointer"
                >
                  <Card className="p-4 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`p-2 rounded-lg flex-shrink-0 ${getActivityColor(activity.type)}`}>
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">
                            {activity.agent}
                          </h3>
                          <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1 line-clamp-2">
                            {activity.reasoning}
                          </p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {activity.student && (
                              <Badge variant="outline" className="text-xs">
                                <User className="w-3 h-3 mr-1" />
                                {activity.student}
                              </Badge>
                            )}
                            {activity.job && (
                              <Badge variant="outline" className="text-xs">
                                <Briefcase className="w-3 h-3 mr-1" />
                                {activity.job}
                              </Badge>
                            )}
                            {activity.score && (
                              <Badge variant="outline" className="text-xs">
                                {activity.score}%
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <div className="text-right">
                          <p className="text-xs text-[rgb(var(--color-text-secondary))]">
                            {activity.timestamp.toLocaleTimeString()}
                          </p>
                          <Badge
                            variant="outline"
                            className={`mt-1 ${
                              activity.status === 'completed'
                                ? 'border-[rgb(var(--color-success))] text-[rgb(var(--color-success))]'
                                : 'border-[rgb(var(--color-warning))] text-[rgb(var(--color-warning))]'
                            }`}
                          >
                            {activity.status}
                          </Badge>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[rgb(var(--color-border))]" />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Approval Queue View */}
        {activeView === 'approvals' && (
          <motion.div
            key="approvals"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {filteredApprovals.length > 0 && (
              <div className="flex gap-2">
                <Button onClick={handleApproveAll} className="flex-1">
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  Approve All ({filteredApprovals.length})
                </Button>
              </div>
            )}

            <div className="space-y-3">
              {filteredApprovals.map((approval, idx) => (
                <motion.div
                  key={approval.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="p-4 border-l-4 border-[rgb(var(--color-warning))]">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">{approval.description}</h3>
                        <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">{approval.type}</p>
                      </div>
                      <Badge className="bg-[rgb(var(--color-warning))] text-white">Pending</Badge>
                    </div>

                    <div className="p-3 bg-[rgb(var(--color-background-secondary))] rounded-lg mb-3 text-sm font-mono text-xs max-h-[150px] overflow-y-auto">
                      {approval.draftContent}
                    </div>

                    <div className="flex gap-2 text-xs text-[rgb(var(--color-text-secondary))] mb-3 pb-3 border-b border-[rgb(var(--color-border))]">
                      <Clock className="w-3 h-3" />
                      <span>Requested: {approval.requestedAt.toLocaleString()}</span>
                      <span>•</span>
                      <span>Expires: {approval.expiresAt.toLocaleString()}</span>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1 bg-[rgb(var(--color-success))]"
                        onClick={() => handleApprove(approval.id)}
                      >
                        <ThumbsUp className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleReject(approval.id)}
                      >
                        <ThumbsDown className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}

              {filteredApprovals.length === 0 && (
                <Card className="p-8 text-center">
                  <CheckCircle className="w-12 h-12 mx-auto text-[rgb(var(--color-success))] mb-3" />
                  <p className="font-semibold text-[rgb(var(--color-text-primary))]">No Pending Approvals</p>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                    All pending actions have been reviewed
                  </p>
                </Card>
              )}
            </div>
          </motion.div>
        )}

        {/* Evidence Viewer View */}
        {activeView === 'evidence' && (
          <motion.div
            key="evidence"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {activities.filter(a => a.evidence).map((activity, idx) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="p-6">
                  <div className="mb-4">
                    <h3 className="font-semibold text-lg text-[rgb(var(--color-text-primary))]">{activity.agent}</h3>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">{activity.reasoning}</p>
                  </div>

                  {activity.evidence && (
                    <div className="space-y-4 pt-4 border-t border-[rgb(var(--color-border))]">
                      <div>
                        <h4 className="text-sm font-medium text-[rgb(var(--color-text-primary))] mb-2">Query Trace ID</h4>
                        <code className="text-xs bg-[rgb(var(--color-background-secondary))] p-2 rounded block overflow-x-auto">
                          {activity.evidence.queryId}
                        </code>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium text-[rgb(var(--color-text-primary))] mb-2">Weights Applied</h4>
                        <div className="space-y-1">
                          {Object.entries(activity.evidence.weights).map(([key, value]) => (
                            <div key={key} className="flex justify-between text-xs text-[rgb(var(--color-text-secondary))]">
                              <span>{key}</span>
                              <span className="font-mono">{(value as number).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium text-[rgb(var(--color-text-primary))] mb-2">Input Data</h4>
                        <pre className="text-xs bg-[rgb(var(--color-background-secondary))] p-2 rounded overflow-x-auto">
                          {JSON.stringify(activity.evidence.inputs, null, 2)}
                        </pre>
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Activity Detail Modal */}
      <AnimatePresence>
        {showDetail && selectedActivity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDetail(false)}
            className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[rgb(var(--color-background-secondary))] rounded-xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start gap-3">
                <div className={`p-3 rounded-lg ${getActivityColor(selectedActivity.type)}`}>
                  {getActivityIcon(selectedActivity.type)}
                </div>
                <div>
                  <h2 className="font-bold text-lg">{selectedActivity.agent}</h2>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                    {selectedActivity.timestamp.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[rgb(var(--color-background-secondary))] rounded-lg">
                <p className="text-sm text-[rgb(var(--color-text-primary))]">{selectedActivity.reasoning}</p>
              </div>

              {selectedActivity.evidence && (
                <div className="pt-4 border-t border-[rgb(var(--color-border))]">
                  <h3 className="font-semibold mb-3">Evidence</h3>
                  <div className="space-y-2 text-xs">
                    <p><span className="font-medium">Query ID:</span> {selectedActivity.evidence.queryId}</p>
                    <p><span className="font-medium">Scoring Version:</span> match-v1</p>
                    <p><span className="font-medium">Evaluated:</span> {new Date().toISOString()}</p>
                  </div>
                </div>
              )}

              <Button className="w-full" onClick={() => setShowDetail(false)}>
                Close
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
