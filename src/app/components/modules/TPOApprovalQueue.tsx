import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Eye,
  Mail,
  Clock,
  Send,
  MessageSquare,
  ShieldAlert
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface ApprovalItem {
  id: string;
  type: 'campaign' | 'lead_outreach' | 'segment_export';
  title: string;
  requestedBy: string;
  requestedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  riskLevel: 'low' | 'medium' | 'high';
  details: any;
}

const DEMO_QUEUE: ApprovalItem[] = [
  {
    id: 'q1',
    type: 'campaign',
    title: 'Fall 2026 AsterByte Drive Announcement',
    requestedBy: 'TPO Agent',
    requestedAt: '10 minutes ago',
    status: 'pending',
    riskLevel: 'medium',
    details: {
      recipients: 142,
      template: 'Placement Drive Announcement',
      warnings: ['Contains mass outreach to >100 students', 'Missing variable {{company_name}} in one edge case preview']
    }
  },
  {
    id: 'q2',
    type: 'lead_outreach',
    title: 'Initial contact: TechNova HR',
    requestedBy: 'AI Orchestrator',
    requestedAt: '1 hour ago',
    status: 'pending',
    riskLevel: 'high',
    details: {
      recipients: 1,
      template: 'New Partnership Request',
      warnings: ['No prior relationship detected with recipient domain']
    }
  },
  {
    id: 'q3',
    type: 'segment_export',
    title: 'Export: Top 10% CSE Students',
    requestedBy: 'TPO Lead',
    requestedAt: '2 hours ago',
    status: 'approved',
    riskLevel: 'low',
    details: {
      recipients: 12,
      template: 'N/A',
      warnings: []
    }
  }
];

export const TPOApprovalQueue: React.FC = () => {
  const [queue, setQueue] = useState<ApprovalItem[]>(DEMO_QUEUE);
  const [selectedItem, setSelectedItem] = useState<ApprovalItem | null>(null);

  const pendingItems = queue.filter(q => q.status === 'pending');

  const handleApprove = (id: string) => {
    setQueue(prev => prev.map(item => item.id === id ? { ...item, status: 'approved' } : item));
    setSelectedItem(null);
  };

  const handleReject = (id: string) => {
    setQueue(prev => prev.map(item => item.id === id ? { ...item, status: 'rejected' } : item));
    setSelectedItem(null);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))]">Approval Queue</h1>
        <p className="text-[rgb(var(--color-text-secondary))] mt-1">Review and authorize outbound communications and sensitive actions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Queue List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-bold text-[rgb(var(--color-text-primary))] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[rgb(var(--color-primary))]" />
            Pending Reviews ({pendingItems.length})
          </h3>
          
          <div className="space-y-3">
            {pendingItems.length === 0 ? (
              <Card className="p-6 text-center text-[rgb(var(--color-text-secondary))]">
                No pending items in queue.
              </Card>
            ) : (
              pendingItems.map(item => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedItem(item)}
                >
                  <Card className={`p-4 cursor-pointer transition-colors ${selectedItem?.id === item.id ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.05)]' : 'hover:border-[rgb(var(--color-border-subtle))]'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-[rgb(var(--color-primary))] uppercase tracking-wider">{item.type.replace('_', ' ')}</span>
                      {item.riskLevel === 'high' && <ShieldAlert className="w-4 h-4 text-red-500" />}
                      {item.riskLevel === 'medium' && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
                    </div>
                    <h4 className="font-bold text-sm text-[rgb(var(--color-text-primary))] mb-1">{item.title}</h4>
                    <p className="text-xs text-[rgb(var(--color-text-secondary))]">By {item.requestedBy} • {item.requestedAt}</p>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Review Detail */}
        <div className="lg:col-span-2">
          {selectedItem ? (
            <Card className="p-6 h-full border-l-4 border-l-[rgb(var(--color-primary))]">
              <div className="flex items-start justify-between mb-6 border-b border-[rgb(var(--color-border))] pb-4">
                <div>
                  <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">{selectedItem.title}</h2>
                  <p className="text-[rgb(var(--color-text-secondary))] text-sm mt-1">Requested by {selectedItem.requestedBy} • {selectedItem.requestedAt}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10" onClick={() => handleReject(selectedItem.id)}>
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button variant="primary" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApprove(selectedItem.id)}>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-[rgb(var(--color-text-primary))] mb-3 uppercase tracking-wider">Action Details</h3>
                  <div className="bg-[rgb(var(--color-background-secondary))] rounded-lg p-4 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-[rgb(var(--color-text-secondary))] block">Recipients</span>
                      <span className="font-bold text-[rgb(var(--color-text-primary))]">{selectedItem.details.recipients}</span>
                    </div>
                    <div>
                      <span className="text-[rgb(var(--color-text-secondary))] block">Template</span>
                      <span className="font-bold text-[rgb(var(--color-text-primary))]">{selectedItem.details.template}</span>
                    </div>
                  </div>
                </div>

                {selectedItem.details.warnings.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold text-[rgb(var(--color-text-primary))] mb-3 uppercase tracking-wider">Content Risk Analysis</h3>
                    <div className="bg-yellow-50 dark:bg-yellow-500/10 border border-yellow-200 dark:border-yellow-500/20 rounded-lg p-4 space-y-2 text-sm text-yellow-800 dark:text-yellow-400">
                      {selectedItem.details.warnings.map((warning: string, i: number) => (
                        <div key={i} className="flex gap-2">
                          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <span>{warning}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {selectedItem.type === 'campaign' && (
                  <div>
                    <h3 className="text-sm font-bold text-[rgb(var(--color-text-primary))] mb-3 uppercase tracking-wider">Preview Sample</h3>
                    <div className="border border-[rgb(var(--color-border))] rounded-lg p-4 text-sm text-[rgb(var(--color-text-secondary))] italic">
                      "Dear [Student Name], We are excited to announce that [Company Name] is conducting a placement drive..."
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ) : (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-[rgb(var(--color-border))] rounded-xl p-12 text-[rgb(var(--color-text-secondary))]">
              <Eye className="w-12 h-12 mb-4 opacity-20" />
              <p>Select an item from the queue to review details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
