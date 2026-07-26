import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail, Send, Clock, CheckCircle, AlertCircle, Eye, Edit, Trash2,
  Plus, Filter, Search, BarChart3, TrendingUp, Download, RefreshCw,
  Calendar, Users, MessageSquare, Lock, Zap, ArrowRight, Copy
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Input } from '../ui/Input';
import { useToast } from '../ui/Toast';
import { pendingApprovals } from '../../data/dummy';

interface EmailTemplate {
  id: string;
  name: string;
  category: string;
  subject: string;
  body: string;
  lastUsed?: string;
  usageCount: number;
}

interface EmailCampaign {
  id: string;
  template: EmailTemplate;
  recipients: number;
  status: 'draft' | 'pending-approval' | 'approved' | 'sent' | 'failed';
  createdAt: Date;
  scheduledFor?: Date;
  sentAt?: Date;
  openRate?: number;
  clickRate?: number;
  deliveredCount?: number;
}

export const TPOOutreachComplete: React.FC = () => {
  const toast = useToast();
  const [activeView, setActiveView] = useState<'templates' | 'campaigns' | 'compose' | 'analytics'>('templates');
  const [templates, setTemplates] = useState<EmailTemplate[]>([
    {
      id: 't1',
      name: 'HR Initial Outreach',
      category: 'HR Outreach',
      subject: 'Exciting Campus Placement Opportunity - {{company}}',
      body: 'Dear {{hr_name}},\n\nWe are reaching out to explore a potential partnership between {{college}} and {{company}}. Our students are highly motivated and have a strong track record...',
      usageCount: 15,
      lastUsed: '2 days ago'
    },
    {
      id: 't2',
      name: 'Alumni Job Alert',
      category: 'Student Notification',
      subject: 'New Job Match: {{job_title}} at {{company}}',
      body: 'Hi {{student_name}},\n\nWe found a job that matches your profile! {{job_title}} at {{company}} is looking for someone with your skills. Your match score: {{match_score}}%\n\nApply now: {{apply_link}}',
      usageCount: 42,
      lastUsed: '1 hour ago'
    },
    {
      id: 't3',
      name: 'Lead Follow-up',
      category: 'Lead Follow-up',
      subject: 'Following Up - Partnership Opportunities',
      body: 'Hi {{contact_name}},\n\nJust checking in to see if you had a chance to review our previous email about our talented student pool...',
      usageCount: 8,
      lastUsed: '5 days ago'
    },
    {
      id: 't4',
      name: 'Mentoring Request',
      category: 'Alumni Mentoring',
      subject: 'Mentoring Request from {{student_name}}',
      body: 'Hi {{alumni_name}},\n\nOne of our current students, {{student_name}}, would like to connect with you for mentoring...',
      usageCount: 12,
      lastUsed: '1 day ago'
    }
  ]);

  const [campaigns, setCampaigns] = useState<EmailCampaign[]>([
    {
      id: 'c1',
      template: templates[0],
      recipients: 25,
      status: 'sent',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      sentAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      openRate: 68,
      clickRate: 32,
      deliveredCount: 24
    },
    {
      id: 'c2',
      template: templates[1],
      recipients: 156,
      status: 'sent',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      sentAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      openRate: 45,
      clickRate: 18,
      deliveredCount: 154
    },
    {
      id: 'c3',
      template: templates[2],
      recipients: 12,
      status: 'pending-approval',
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      scheduledFor: new Date(Date.now() + 24 * 60 * 60 * 1000)
    }
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);
  const [showTemplateDetail, setShowTemplateDetail] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [draftRecipients, setDraftRecipients] = useState('');

  const filteredTemplates = templates.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCampaigns = campaigns.filter(c =>
    c.template.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'text-[rgb(var(--color-text-secondary))] bg-[rgb(var(--color-background-secondary))]';
      case 'pending-approval':
        return 'text-[rgb(var(--color-warning))] bg-[rgb(var(--color-warning-light))]';
      case 'approved':
        return 'text-[rgb(var(--color-info))] bg-[rgb(var(--color-info-light))]';
      case 'sent':
        return 'text-[rgb(var(--color-success))] bg-[rgb(var(--color-success-light))]';
      case 'failed':
        return 'text-[rgb(var(--color-error))] bg-[rgb(var(--color-error-light))]';
      default:
        return '';
    }
  };

  const handleSendCampaign = () => {
    toast.success('Campaign Queued for Approval', 'Your campaign is now pending approval. Review it before sending.');
    setShowComposeModal(false);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-1">
          Outreach & Email Management
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Manage email templates and campaigns with approval gates
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-[rgb(var(--color-border))]">
        {[
          { id: 'templates', label: 'Templates', icon: Mail },
          { id: 'campaigns', label: 'Campaigns', icon: Send },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 }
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
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Templates View */}
        {activeView === 'templates' && (
          <motion.div
            key="templates"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="flex gap-2 flex-wrap">
              <Input
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 min-w-[200px]"
                prefix={<Search className="w-4 h-4" />}
              />
              <Button onClick={() => setShowComposeModal(true)}>
                <Plus className="w-4 h-4 mr-1" />
                New Template
              </Button>
            </div>

            <div className="grid gap-3">
              {filteredTemplates.map(template => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => {
                    setSelectedTemplate(template);
                    setShowTemplateDetail(true);
                  }}
                  className="cursor-pointer"
                >
                  <Card className="p-4 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">{template.name}</h3>
                        <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1 line-clamp-2">{template.subject}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">{template.category}</Badge>
                          <span className="text-xs text-[rgb(var(--color-text-secondary))]">
                            Used {template.usageCount} times
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <Button size="sm" variant="outline" onClick={(e) => {
                          e.stopPropagation();
                          setDraftSubject(template.subject);
                          setDraftBody(template.body);
                          setShowComposeModal(true);
                        }}>
                          <Copy className="w-4 h-4 mr-1" />
                          Use
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Campaigns View */}
        {activeView === 'campaigns' && (
          <motion.div
            key="campaigns"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="flex gap-2 flex-wrap">
              <Input
                placeholder="Search campaigns..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 min-w-[200px]"
                prefix={<Search className="w-4 h-4" />}
              />
              <Button onClick={() => setShowComposeModal(true)}>
                <Plus className="w-4 h-4 mr-1" />
                New Campaign
              </Button>
            </div>

            <div className="space-y-3">
              {filteredCampaigns.map(campaign => (
                <motion.div
                  key={campaign.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <Card className="p-4">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">{campaign.template.name}</h3>
                        <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">{campaign.template.subject}</p>
                      </div>
                      <Badge className={getStatusColor(campaign.status)}>
                        {campaign.status.replace('-', ' ')}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm mb-3 p-3 bg-[rgb(var(--color-background-secondary))] rounded">
                      <div>
                        <p className="text-xs text-[rgb(var(--color-text-secondary))]">Recipients</p>
                        <p className="font-semibold">{campaign.recipients}</p>
                      </div>
                      {campaign.deliveredCount && (
                        <div>
                          <p className="text-xs text-[rgb(var(--color-text-secondary))]">Delivered</p>
                          <p className="font-semibold">{campaign.deliveredCount}</p>
                        </div>
                      )}
                      {campaign.openRate && (
                        <div>
                          <p className="text-xs text-[rgb(var(--color-text-secondary))]">Open Rate</p>
                          <p className="font-semibold">{campaign.openRate}%</p>
                        </div>
                      )}
                      {campaign.clickRate && (
                        <div>
                          <p className="text-xs text-[rgb(var(--color-text-secondary))]">Click Rate</p>
                          <p className="font-semibold">{campaign.clickRate}%</p>
                        </div>
                      )}
                    </div>

                    {campaign.status === 'pending-approval' && (
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">
                          <Eye className="w-4 h-4 mr-1" />
                          Review & Approve
                        </Button>
                        <Button size="sm" variant="outline">
                          Decline
                        </Button>
                      </div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Analytics View */}
        {activeView === 'analytics' && (
          <motion.div
            key="analytics"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-[rgb(var(--color-primary))]">
                  {campaigns.reduce((sum, c) => sum + c.recipients, 0)}
                </div>
                <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Total Recipients</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-[rgb(var(--color-success))]">
                  {campaigns.filter(c => c.status === 'sent').length}
                </div>
                <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Campaigns Sent</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-[rgb(var(--color-info))]">
                  {Math.round(campaigns.filter(c => c.openRate).reduce((sum, c) => sum + (c.openRate || 0), 0) / campaigns.filter(c => c.openRate).length)}%
                </div>
                <div className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Avg Open Rate</div>
              </Card>
            </div>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Campaign Performance</h3>
              <div className="space-y-4">
                {campaigns.filter(c => c.status === 'sent').map(campaign => (
                  <div key={campaign.id}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{campaign.template.name}</span>
                      <span className="text-[rgb(var(--color-text-secondary))]">{campaign.openRate}% opened</span>
                    </div>
                    <div className="w-full bg-[rgb(var(--color-border))] rounded-full h-2">
                      <div
                        className="bg-[rgb(var(--color-primary))] h-2 rounded-full"
                        style={{ width: `${campaign.openRate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Template Detail Modal */}
      <AnimatePresence>
        {showTemplateDetail && selectedTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowTemplateDetail(false)}
            className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[rgb(var(--color-background-secondary))] rounded-xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div>
                <h2 className="font-bold text-lg">{selectedTemplate.name}</h2>
                <Badge variant="outline" className="mt-2">{selectedTemplate.category}</Badge>
              </div>

              <div className="space-y-3 p-3 bg-[rgb(var(--color-background-secondary))] rounded-lg">
                <div>
                  <p className="text-xs font-medium text-[rgb(var(--color-text-secondary))] mb-1">Subject</p>
                  <p className="text-sm">{selectedTemplate.subject}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[rgb(var(--color-text-secondary))] mb-1">Body Preview</p>
                  <p className="text-sm whitespace-pre-wrap max-h-[300px] overflow-y-auto">{selectedTemplate.body}</p>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-[rgb(var(--color-border))]">
                <Button variant="outline" className="flex-1" onClick={() => setShowTemplateDetail(false)}>
                  Close
                </Button>
                <Button className="flex-1" onClick={() => {
                  setDraftSubject(selectedTemplate.subject);
                  setDraftBody(selectedTemplate.body);
                  setShowTemplateDetail(false);
                  setShowComposeModal(true);
                }}>
                  <Send className="w-4 h-4 mr-1" />
                  Use Template
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compose Modal */}
      <AnimatePresence>
        {showComposeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowComposeModal(false)}
            className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[rgb(var(--color-background-secondary))] rounded-xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <h2 className="font-bold text-lg">Compose Email Campaign</h2>

              <div>
                <label className="block text-sm font-medium mb-2">Subject Line</label>
                <Input
                  value={draftSubject}
                  onChange={(e) => setDraftSubject(e.target.value)}
                  placeholder="Enter subject line"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Body</label>
                <textarea
                  value={draftBody}
                  onChange={(e) => setDraftBody(e.target.value)}
                  placeholder="Enter email body"
                  className="w-full p-3 border border-[rgb(var(--color-border))] rounded-lg font-mono text-sm resize-vertical"
                  rows={10}
                />
                <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">
                  💡 Use variables like {{student_name}}, {{company}}, {{match_score}} for personalization
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Recipients</label>
                <Input
                  value={draftRecipients}
                  onChange={(e) => setDraftRecipients(e.target.value)}
                  placeholder="Number of recipients or paste email list"
                />
              </div>

              <div className="p-3 bg-[rgb(var(--color-warning-light))] rounded-lg text-sm text-[rgb(var(--color-warning))]">
                <p>⚠️ This campaign will require approval before sending</p>
              </div>

              <div className="flex gap-2 pt-4 border-t border-[rgb(var(--color-border))]">
                <Button variant="outline" className="flex-1" onClick={() => setShowComposeModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleSendCampaign}>
                  <Zap className="w-4 h-4 mr-1" />
                  Queue for Approval
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
