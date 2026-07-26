import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Send,
  Users,
  Search,
  Filter,
  FileText,
  Mail,
  AlertCircle,
  CheckCircle,
  Eye,
  Calendar,
  Clock,
  X,
  Plus,
  Paperclip,
  Image as ImageIcon,
  Link as LinkIcon,
  Bold,
  Italic,
  List
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface Recipient {
  id: string;
  name: string;
  email: string;
  status: 'valid' | 'dnc' | 'missing_email';
  department: string;
}

const DEMO_RECIPIENTS: Recipient[] = [
  { id: '1', name: 'Alex Kumar', email: 'alex.k@university.edu', status: 'valid', department: 'Computer Science' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah.j@university.edu', status: 'valid', department: 'Computer Science' },
  { id: '3', name: 'Michael Chen', email: '', status: 'missing_email', department: 'Information Technology' },
  { id: '4', name: 'Emily Rodriguez', email: 'emily.r@university.edu', status: 'dnc', department: 'Computer Science' },
  { id: '5', name: 'David Park', email: 'david.p@university.edu', status: 'valid', department: 'Mechanical' },
];

const TEMPLATES = [
  { id: 't1', name: 'Placement Drive Announcement', subject: 'Upcoming Placement Drive: {{company_name}}', content: 'Dear {{student_name}},\n\nWe are excited to announce that {{company_name}} is conducting a placement drive on {{date}}.' },
  { id: 't2', name: 'Interview Schedule', subject: 'Interview Schedule: {{company_name}}', content: 'Hi {{student_name}},\n\nYour interview with {{company_name}} is scheduled for {{time}}.' },
  { id: 't3', name: 'Missing Profile Data', subject: 'Action Required: Complete your profile', content: 'Dear {{student_name}},\n\nPlease update your profile with your latest resume to be eligible for upcoming drives.' },
];

export const TPOOutreachCampaigns: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [subject, setSubject] = useState(TEMPLATES[0].subject);
  const [content, setContent] = useState(TEMPLATES[0].content);
  const [showPreview, setShowPreview] = useState(false);
  const [campaignStatus, setCampaignStatus] = useState<'draft' | 'pending_approval' | 'scheduled'>('draft');

  const validRecipients = DEMO_RECIPIENTS.filter(r => r.status === 'valid');
  const dncRecipients = DEMO_RECIPIENTS.filter(r => r.status === 'dnc');
  const errorRecipients = DEMO_RECIPIENTS.filter(r => r.status === 'missing_email');

  const handleTemplateSelect = (templateId: string) => {
    const template = TEMPLATES.find(t => t.id === templateId);
    if (template) {
      setSelectedTemplate(template);
      setSubject(template.subject);
      setContent(template.content);
    }
  };

  const handleSendForApproval = () => {
    setCampaignStatus('pending_approval');
    // In a real app, this would submit the draft to the approval queue backend
  };

  const renderPreview = () => {
    // Replace variables for the first valid recipient
    const recipient = validRecipients[0];
    let previewSubject = subject.replace('{{company_name}}', 'AsterByte Systems');
    let previewContent = content
      .replace('{{student_name}}', recipient.name)
      .replace('{{company_name}}', 'AsterByte Systems')
      .replace('{{date}}', 'October 25, 2026')
      .replace('{{time}}', '10:00 AM');

    return (
      <div className="bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-xl p-6">
        <div className="mb-4 border-b border-[rgb(var(--color-border))] pb-4">
          <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">From: Placement Cell &lt;placements@university.edu&gt;</p>
          <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-1">To: {validRecipients.length} Recipients (e.g., {recipient.email})</p>
          <p className="font-bold text-[rgb(var(--color-text-primary))] mt-3">Subject: {previewSubject}</p>
        </div>
        <div className="prose max-w-none text-[rgb(var(--color-text-primary))] whitespace-pre-wrap">
          {previewContent}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))]">Campaign Composer</h1>
          <p className="text-[rgb(var(--color-text-secondary))] mt-1">Draft, preview, and request approval for student outreach.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">Save Draft</Button>
          <Button 
            variant="primary" 
            onClick={handleSendForApproval}
            disabled={campaignStatus !== 'draft'}
          >
            {campaignStatus === 'draft' ? 'Send for Approval' : 'Pending Approval'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Composer Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-[rgb(var(--color-text-primary))] mb-2">Campaign Name</label>
                <Input defaultValue="Fall 2026 AsterByte Drive Announcement" />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-[rgb(var(--color-text-primary))] mb-2">Template</label>
                <select 
                  className="w-full h-10 px-3 rounded-lg bg-[rgb(var(--color-background))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:border-[rgb(var(--color-primary))]"
                  value={selectedTemplate.id}
                  onChange={(e) => handleTemplateSelect(e.target.value)}
                >
                  {TEMPLATES.map(t => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[rgb(var(--color-text-primary))] mb-2">Subject</label>
                <Input value={subject} onChange={(e) => setSubject(e.target.value)} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-bold text-[rgb(var(--color-text-primary))]">Content</label>
                  <div className="flex gap-1 bg-[rgb(var(--color-background-secondary))] p-1 rounded-md border border-[rgb(var(--color-border))]">
                    <button className="p-1.5 rounded hover:bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-secondary))] transition-colors"><Bold className="w-4 h-4" /></button>
                    <button className="p-1.5 rounded hover:bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-secondary))] transition-colors"><Italic className="w-4 h-4" /></button>
                    <button className="p-1.5 rounded hover:bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-secondary))] transition-colors"><List className="w-4 h-4" /></button>
                    <div className="w-px bg-[rgb(var(--color-border))] mx-1" />
                    <button className="p-1.5 rounded hover:bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-secondary))] transition-colors"><LinkIcon className="w-4 h-4" /></button>
                    <button className="p-1.5 rounded hover:bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-secondary))] transition-colors"><ImageIcon className="w-4 h-4" /></button>
                  </div>
                </div>
                <textarea 
                  className="w-full h-64 p-4 rounded-lg bg-[rgb(var(--color-background))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:border-[rgb(var(--color-primary))] resize-none font-mono text-sm"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
                <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">
                  Available variables: {'{{student_name}}'}, {'{{company_name}}'}, {'{{date}}'}, {'{{time}}'}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-[rgb(var(--color-text-primary))]">Preview</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowPreview(!showPreview)}>
                <Eye className="w-4 h-4 mr-2" />
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </Button>
            </div>
            
            {showPreview && renderPreview()}
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-bold text-[rgb(var(--color-text-primary))] mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Recipient Validation
            </h3>
            
            <div className="space-y-4">
              <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-green-700 dark:text-green-400">Valid Recipients</span>
                </div>
                <span className="font-bold text-green-700 dark:text-green-400">{validRecipients.length}</span>
              </div>
              
              <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-medium text-yellow-700 dark:text-yellow-400">DNC Suppressed</span>
                </div>
                <span className="font-bold text-yellow-700 dark:text-yellow-400">{dncRecipients.length}</span>
              </div>

              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium text-red-700 dark:text-red-400">Missing Emails</span>
                </div>
                <span className="font-bold text-red-700 dark:text-red-400">{errorRecipients.length}</span>
              </div>
            </div>

            <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-4 text-center">
              Campaigns will only be sent to valid recipients. DNC (Do Not Contact) rules are strictly enforced.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="font-bold text-[rgb(var(--color-text-primary))] mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[rgb(var(--color-primary))]" />
              Status
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[rgb(var(--color-text-secondary))]">Current State</span>
                <span className="font-bold capitalize text-[rgb(var(--color-primary))]">{campaignStatus.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[rgb(var(--color-text-secondary))]">Adapter</span>
                <span className="font-mono text-xs bg-[rgb(var(--color-background-secondary))] px-2 py-1 rounded">EmailBison (Sandbox)</span>
              </div>
            </div>
            
            {campaignStatus === 'pending_approval' && (
              <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-sm text-blue-700 dark:text-blue-400">
                This campaign is waiting for HOD or Admin approval before emails are dispatched.
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
