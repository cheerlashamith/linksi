import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart3, Users, Briefcase, TrendingUp, Send, Check, X, Clock,
  AlertCircle, Settings, LogOut, DollarSign, Calendar, FileText,
  Download, Share2, MoreVertical, ChevronDown, Filter, Search,
  Building2, Eye, Edit, Trash2, Plus, Bell, Mail, MessageSquare,
  Phone, Globe, Github, Linkedin, Twitter, Eye as EyeIcon, Lock,
  Smartphone, Database, Cloud, Code, Zap, Award, BookOpen,
  BarChart2, PieChart, LineChart, TrendingDown, Activity, Home,
  Box, Layers, Map, Navigation, Settings as SettingsIcon, Shield,
  Key, CreditCard, HelpCircle, Copy, RefreshCw, Save, Upload
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../ui/Toast';
import { companies, leads } from '../../data/dummy';

export const TPODashboardExpanded: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Dashboard Overview Tab
  const dashboardTab = (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600">Total Leads</p>
              <p className="text-3xl font-bold">47</p>
              <p className="text-xs text-gray-500 mt-1">+5 this week</p>
            </div>
            <Building2 className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600">Active Partners</p>
              <p className="text-3xl font-bold">12</p>
              <p className="text-xs text-gray-500 mt-1">+2 this month</p>
            </div>
            <Check className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600">Placements</p>
              <p className="text-3xl font-bold">243</p>
              <p className="text-xs text-gray-500 mt-1">+18 this week</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-600">Pending Approvals</p>
              <p className="text-3xl font-bold">8</p>
              <p className="text-xs text-gray-500 mt-1">Review now</p>
            </div>
            <AlertCircle className="w-8 h-8 text-orange-600" />
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <p className="font-bold mb-4">Placement Funnel</p>
          <div className="space-y-3">
            {[
              { stage: 'Applications', count: 450, pct: 100 },
              { stage: 'Screening', count: 180, pct: 40 },
              { stage: 'Interviews', count: 72, pct: 16 },
              { stage: 'Offers', count: 28, pct: 6 }
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">{item.stage}</span>
                  <span className="text-sm text-gray-600">{item.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${item.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <p className="font-bold mb-4">Top Companies</p>
          <div className="space-y-2">
            {companies.slice(0, 5).map((company, idx) => (
              <div key={idx} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded flex items-center justify-center text-white text-xs font-bold">
                    {company.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium">{company.name}</span>
                </div>
                <Badge>{Math.floor(Math.random() * 12) + 3} placements</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  // Company Management Tab
  const companiesTab = (
    <div className="space-y-6">
      <div className="flex gap-4 mb-6">
        <Input
          placeholder="Search companies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1"
        />
        <Button onClick={() => setShowFilters(!showFilters)} variant="outline">
          <Filter className="w-4 h-4 mr-2" /> Filters
        </Button>
        <Button>
          <Plus className="w-4 h-4 mr-2" /> Add Company
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {companies.map((company, idx) => (
          <motion.div key={idx} whileHover={{ scale: 1.02 }}>
            <Card className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  {company.name.charAt(0)}
                </div>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <MoreVertical className="w-4 h-4 text-gray-500" />
                </button>
              </div>
              <h3 className="font-bold mb-1">{company.name}</h3>
              <p className="text-xs text-gray-600 mb-3">{company.industry}</p>
              <div className="space-y-2 text-xs mb-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Alumni Working:</span>
                  <span className="font-bold">{company.alumni_working_count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Recent Hires:</span>
                  <span className="font-bold">{company.recent_hires_count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Active Postings:</span>
                  <span className="font-bold">{company.active_job_postings_count}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1" variant="outline">Contact</Button>
                <Button size="sm" className="flex-1">Details</Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );

  // Lead Management Tab
  const leadsTab = (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        {['Proposed', 'Contacted', 'Responding', 'Active'].map((stage, idx) => (
          <Card key={idx} className="p-4 bg-gradient-to-br from-gray-50 to-gray-100">
            <p className="text-sm text-gray-600 font-medium mb-2">{stage}</p>
            <p className="text-2xl font-bold">{Math.floor(Math.random() * 15) + 3}</p>
            <p className="text-xs text-gray-500 mt-2">leads</p>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        {leads.slice(0, 8).map((lead, idx) => (
          <Card key={idx} className="p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {lead.company.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold">{lead.company}</h3>
                    <p className="text-xs text-gray-600">Lead #{idx + 1}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-2">Last contacted: 3 days ago</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">Contact</Button>
                  <Button size="sm" variant="outline">View Details</Button>
                  <Button size="sm">Next Step</Button>
                </div>
              </div>
              <Badge variant={lead.status === 'ACTIVE_PARTNER' ? 'success' : 'warning'}>
                {lead.status.replace('_', ' ')}
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  // Outreach Management Tab
  const outreachTab = (
    <div className="space-y-6">
      <div className="flex gap-4 mb-6">
        <Button className="flex-1">
          <Plus className="w-4 h-4 mr-2" /> New Campaign
        </Button>
        <Button variant="outline" className="flex-1">
          <Upload className="w-4 h-4 mr-2" /> Import Contacts
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-4">
          <Mail className="w-6 h-6 text-blue-600 mb-2" />
          <p className="font-bold">12</p>
          <p className="text-xs text-gray-600">Active Campaigns</p>
        </Card>
        <Card className="p-4">
          <Send className="w-6 h-6 text-green-600 mb-2" />
          <p className="font-bold">3,421</p>
          <p className="text-xs text-gray-600">Emails Sent</p>
        </Card>
        <Card className="p-4">
          <MessageSquare className="w-6 h-6 text-purple-600 mb-2" />
          <p className="font-bold">428</p>
          <p className="text-xs text-gray-600">Responses</p>
        </Card>
      </div>

      <Card className="p-6">
        <p className="font-bold mb-4">Recent Campaigns</p>
        <div className="space-y-3">
          {[
            { name: 'Tech Companies Q1', sent: 450, opened: 156, clicked: 32, response: 12 },
            { name: 'Startup Outreach', sent: 320, opened: 104, clicked: 21, response: 8 },
            { name: 'Fortune 500 Connect', sent: 80, opened: 42, clicked: 15, response: 5 },
          ].map((campaign, idx) => (
            <div key={idx} className="p-4 border rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-bold">{campaign.name}</h4>
                <Button size="sm" variant="outline">View Stats</Button>
              </div>
              <div className="grid grid-cols-4 gap-2 text-xs">
                <div className="bg-blue-50 p-2 rounded">
                  <p className="text-gray-600">Sent</p>
                  <p className="font-bold">{campaign.sent}</p>
                </div>
                <div className="bg-green-50 p-2 rounded">
                  <p className="text-gray-600">Opened</p>
                  <p className="font-bold">{campaign.opened}</p>
                </div>
                <div className="bg-purple-50 p-2 rounded">
                  <p className="text-gray-600">Clicked</p>
                  <p className="font-bold">{campaign.clicked}</p>
                </div>
                <div className="bg-orange-50 p-2 rounded">
                  <p className="text-gray-600">Response</p>
                  <p className="font-bold">{campaign.response}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  // Approvals Tab
  const approvalsTab = (
    <div className="space-y-6">
      <Card className="p-6 bg-yellow-50 border-l-4 border-yellow-400">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-yellow-600 mt-1" />
          <div className="flex-1">
            <p className="font-bold">8 Pending Approvals</p>
            <p className="text-sm text-gray-700">Review and approve actions before they execute</p>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {[1, 2, 3, 4, 5, 6, 7, 8].map(idx => (
          <Card key={idx} className="p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-bold mb-1">Send Outreach Email - Google HR</h4>
                <p className="text-sm text-gray-600 mb-2">To: jane.doe@google.com</p>
                <p className="text-xs text-gray-500 mb-3 max-h-12 overflow-hidden">Hi Jane, We have talented CSE graduates available...</p>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">Approve</Button>
                  <Button size="sm" variant="outline">Review</Button>
                  <Button size="sm" variant="outline" className="text-red-600">Reject</Button>
                </div>
              </div>
              <Badge variant="warning">Pending</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  // Analytics Tab
  const analyticsTab = (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <p className="font-bold mb-4">Hiring Timeline</p>
          <div className="space-y-3">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">{month}</span>
                  <span className="text-sm font-bold">{Math.floor(Math.random() * 40) + 10}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${Math.random() * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <p className="font-bold mb-4">Department Distribution</p>
          <div className="space-y-2">
            {['CSE', 'ECE', 'MECH', 'CIVIL', 'EEE'].map((dept, idx) => (
              <div key={idx} className="flex justify-between p-2 bg-gray-50 rounded">
                <span className="text-sm font-medium">{dept}</span>
                <span className="text-sm font-bold">{Math.floor(Math.random() * 50) + 10}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <p className="font-bold mb-4">Source of Hire</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { name: 'Direct Apply', value: 45 },
            { name: 'Referral', value: 28 },
            { name: 'Campus', value: 18 },
            { name: 'Alumni', value: 9 }
          ].map((source, idx) => (
            <div key={idx} className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
              <p className="font-bold text-xl">{source.value}%</p>
              <p className="text-xs text-gray-600">{source.name}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  // Settings Tab
  const settingsTab = (
    <div className="space-y-6 max-w-2xl">
      <Card className="p-6">
        <h3 className="font-bold mb-4">Notification Preferences</h3>
        <div className="space-y-3">
          {[
            { label: 'Email notifications for new leads', enabled: true },
            { label: 'SMS alerts for approvals', enabled: false },
            { label: 'Weekly performance reports', enabled: true },
            { label: 'Candidate updates', enabled: true },
          ].map((pref, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <span className="text-sm">{pref.label}</span>
              <input type="checkbox" defaultChecked={pref.enabled} className="w-4 h-4" />
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-bold mb-4">Team Members</h3>
        <div className="space-y-3">
          {[1, 2, 3].map(idx => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
                <div className="text-sm">
                  <p className="font-medium">Team Member #{idx}</p>
                  <p className="text-xs text-gray-600">member@college.edu</p>
                </div>
              </div>
              <Button size="sm" variant="outline">Remove</Button>
            </div>
          ))}
        </div>
        <Button className="w-full mt-4">Add Team Member</Button>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">TPO Dashboard</h1>
          <p className="text-gray-600">Manage placements, leads, and outreach</p>
        </div>

        {/* Tab Navigation - Single Row */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 bg-white rounded-lg p-4 shadow-sm">
          {[
            { id: 'dashboard', label: '📊 Dashboard', icon: Home },
            { id: 'companies', label: '🏢 Companies', icon: Building2 },
            { id: 'leads', label: '🎯 Leads', icon: Target },
            { id: 'outreach', label: '📧 Outreach', icon: Mail },
            { id: 'approvals', label: '✅ Approvals', icon: Check },
            { id: 'analytics', label: '📈 Analytics', icon: BarChart3 },
            { id: 'settings', label: '⚙️ Settings', icon: SettingsIcon },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'dashboard' && dashboardTab}
          {activeTab === 'companies' && companiesTab}
          {activeTab === 'leads' && leadsTab}
          {activeTab === 'outreach' && outreachTab}
          {activeTab === 'approvals' && approvalsTab}
          {activeTab === 'analytics' && analyticsTab}
          {activeTab === 'settings' && settingsTab}
        </motion.div>
      </div>
    </div>
  );
};
