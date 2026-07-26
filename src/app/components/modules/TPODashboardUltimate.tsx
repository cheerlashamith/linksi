import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart3, Users, Briefcase, TrendingUp, Send, Check, X, Clock, AlertCircle,
  Settings, DollarSign, Calendar, FileText, Download, Share2, MoreVertical,
  ChevronDown, Filter, Search, Building2, Eye, Edit, Trash2, Plus, Bell, Mail,
  MessageSquare, Phone, Globe, Github, Linkedin, BarChart2, PieChart, LineChart,
  TrendingDown, Activity, Home, Box, Layers, Map, Navigation, Shield, Key,
  CreditCard, HelpCircle, Copy, RefreshCw, Save, Upload, ZoomIn, ZoomOut,
  Maximize2, Minimize2, Lock, Unlock, Archive, Inbox, Star, Heart, Flag, Eye as EyeIcon,
  EyeOff, CheckCircle, AlertTriangle, Info, Trash
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../ui/Toast';
import { companies, leads } from '../../data/dummy';

export const TPODashboardUltimate: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Training & Placement Officer Dashboard</h1>
          <p className="text-blue-100">Manage placements, leads, and track student success</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        
        {/* Quick Stats - 4 Cards */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">Total Placements</p>
                <p className="text-3xl font-bold text-green-700">243</p>
                <p className="text-xs text-green-600">+18 this week</p>
              </div>
              <Briefcase className="w-8 h-8 text-green-600" />
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">Active Leads</p>
                <p className="text-3xl font-bold text-blue-700">47</p>
                <p className="text-xs text-blue-600">+5 this week</p>
              </div>
              <Building2 className="w-8 h-8 text-blue-600" />
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">Pending Approvals</p>
                <p className="text-3xl font-bold text-purple-700">8</p>
                <p className="text-xs text-purple-600">Review now</p>
              </div>
              <AlertCircle className="w-8 h-8 text-purple-600" />
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-600">Avg Package</p>
                <p className="text-3xl font-bold text-orange-700">12.5 LPA</p>
                <p className="text-xs text-orange-600">+2% vs last year</p>
              </div>
              <DollarSign className="w-8 h-8 text-orange-600" />
            </div>
          </Card>
        </div>

        {/* Single List - All Features Below */}
        <div className="space-y-4">

          {/* Section 1: Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🚀 Quick Actions</h2>
            <div className="grid md:grid-cols-5 gap-3">
              <Button className="flex items-center justify-center gap-2 py-6"><Plus className="w-5 h-5" /> New Lead</Button>
              <Button className="flex items-center justify-center gap-2 py-6" variant="outline"><Mail className="w-5 h-5" /> Send Email</Button>
              <Button className="flex items-center justify-center gap-2 py-6" variant="outline"><Upload className="w-5 h-5" /> Upload Jobs</Button>
              <Button className="flex items-center justify-center gap-2 py-6" variant="outline"><Check className="w-5 h-5" /> Review Approvals</Button>
              <Button className="flex items-center justify-center gap-2 py-6" variant="outline"><BarChart3 className="w-5 h-5" /> View Analytics</Button>
            </div>
          </div>

          {/* Section 2: Placement Funnel */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">📊 Placement Funnel</h2>
            <div className="space-y-4">
              {[
                { stage: 'Eligible Students', count: 450, pct: 100 },
                { stage: 'Applied', count: 280, pct: 62 },
                { stage: 'Shortlisted', count: 98, pct: 22 },
                { stage: 'Interviewed', count: 72, pct: 16 },
                { stage: 'Offered', count: 28, pct: 6 }
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold">{item.stage}</span>
                    <span className="text-sm text-gray-600">{item.count} students</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-blue-600 h-3 rounded-full" style={{ width: `${item.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Active Companies */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">🏢 Active Companies</h2>
              <Button variant="outline" size="sm">View All {companies.length}</Button>
            </div>
            <div className="space-y-2">
              {companies.slice(0, 8).map((company, idx) => (
                <motion.div key={idx} whileHover={{ x: 4 }} className="p-4 border rounded-lg hover:bg-blue-50 cursor-pointer flex justify-between items-center">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {company.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold">{company.name}</p>
                      <p className="text-xs text-gray-600">{company.industry} • {company.size}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm"><span className="font-bold">{company.recent_hires_count}</span> recent hires</p>
                    <p className="text-xs text-gray-500">{company.active_job_postings_count} open positions</p>
                  </div>
                  <Button size="sm" className="ml-2">Contact</Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Section 4: Lead Pipeline */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🎯 Lead Pipeline (4 Stages)</h2>
            <div className="grid md:grid-cols-4 gap-3 mb-6">
              {['Proposed', 'Contacted', 'Responding', 'Active'].map((stage, idx) => (
                <div key={idx} className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-gray-200">
                  <p className="font-bold text-center text-lg">{stage}</p>
                  <p className="text-center text-2xl font-bold text-blue-600 mt-2">{Math.floor(Math.random() * 15) + 3}</p>
                  <p className="text-center text-xs text-gray-500">leads</p>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {leads.slice(0, 6).map((lead, idx) => (
                <div key={idx} className="p-4 border rounded-lg flex justify-between items-center hover:bg-blue-50">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                      {lead.company.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold">{lead.company}</p>
                      <p className="text-xs text-gray-600">Last contact: 3 days ago</p>
                    </div>
                  </div>
                  <Badge variant={lead.status === 'ACTIVE_PARTNER' ? 'success' : 'warning'}>
                    {lead.status.replace('_', ' ')}
                  </Badge>
                  <Button size="sm" className="ml-2">Next Step</Button>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Email Campaigns */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">📧 Email Campaigns</h2>
            <div className="grid md:grid-cols-3 gap-3 mb-6">
              <Card className="p-4 bg-blue-50">
                <Mail className="w-6 h-6 text-blue-600 mb-2" />
                <p className="font-bold">12</p>
                <p className="text-sm text-gray-600">Active Campaigns</p>
              </Card>
              <Card className="p-4 bg-green-50">
                <Send className="w-6 h-6 text-green-600 mb-2" />
                <p className="font-bold">3,421</p>
                <p className="text-sm text-gray-600">Emails Sent</p>
              </Card>
              <Card className="p-4 bg-purple-50">
                <MessageSquare className="w-6 h-6 text-purple-600 mb-2" />
                <p className="font-bold">428</p>
                <p className="text-sm text-gray-600">Responses</p>
              </Card>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Tech Companies Q1', sent: 450, opened: 156, clicked: 32, response: 12 },
                { name: 'Startup Outreach', sent: 320, opened: 104, clicked: 21, response: 8 },
                { name: 'Fortune 500 Connect', sent: 80, opened: 42, clicked: 15, response: 5 },
              ].map((campaign, idx) => (
                <div key={idx} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold">{campaign.name}</p>
                    <Button size="sm" variant="outline">Stats</Button>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    <div className="bg-blue-50 p-2 rounded text-center">
                      <p className="font-bold text-blue-600">{campaign.sent}</p>
                      <p className="text-gray-600">Sent</p>
                    </div>
                    <div className="bg-green-50 p-2 rounded text-center">
                      <p className="font-bold text-green-600">{campaign.opened}</p>
                      <p className="text-gray-600">Opened</p>
                    </div>
                    <div className="bg-purple-50 p-2 rounded text-center">
                      <p className="font-bold text-purple-600">{campaign.clicked}</p>
                      <p className="text-gray-600">Clicked</p>
                    </div>
                    <div className="bg-orange-50 p-2 rounded text-center">
                      <p className="font-bold text-orange-600">{campaign.response}</p>
                      <p className="text-gray-600">Response</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 6: Pending Approvals */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">✅ Pending Approvals (8)</h2>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(idx => (
                <div key={idx} className="p-4 border-2 border-yellow-400 rounded-lg bg-yellow-50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-bold">Send Outreach Email #{idx} - Google HR</p>
                      <p className="text-sm text-gray-600 mt-1">To: jane.doe@google.com</p>
                      <p className="text-xs text-gray-500 mt-2 max-h-12 overflow-hidden">Hi Jane, We have 23 talented CSE graduates available for placement...</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">Approve</Button>
                      <Button size="sm" variant="outline">Review</Button>
                      <Button size="sm" variant="outline" className="text-red-600">Reject</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 7: Analytics & Reports */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">📈 Analytics & Reports</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="font-bold mb-3">Hiring Timeline (6 Months)</p>
                <div className="space-y-2">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{month}</span>
                        <span className="font-bold">{Math.floor(Math.random() * 40) + 10}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${Math.random() * 100}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-bold mb-3">Department Distribution</p>
                <div className="space-y-2">
                  {['CSE', 'ECE', 'MECH', 'CIVIL', 'EEE'].map((dept, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="text-sm font-medium">{dept}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${Math.random() * 100}%` }}></div>
                        </div>
                        <span className="text-sm font-bold">{Math.floor(Math.random() * 30) + 5}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="font-bold mb-2">Source of Hire</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-center">
                {[
                  { name: 'Direct Apply', value: 45 },
                  { name: 'Referral', value: 28 },
                  { name: 'Campus', value: 18 },
                  { name: 'Alumni', value: 9 }
                ].map((source, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-lg border">
                    <p className="font-bold text-lg text-blue-600">{source.value}%</p>
                    <p className="text-xs text-gray-600">{source.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 8: Department Performance */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🎓 Department Performance</h2>
            <div className="space-y-3">
              {[
                { dept: 'CSE', placed: 145, rate: 96.7, pkg: 14.2 },
                { dept: 'ECE', placed: 98, rate: 81.7, pkg: 11.8 },
                { dept: 'MECH', placed: 72, rate: 75.0, pkg: 10.5 },
                { dept: 'CIVIL', placed: 45, rate: 68.2, pkg: 9.2 },
                { dept: 'EEE', placed: 83, rate: 79.8, pkg: 12.1 }
              ].map((dept, idx) => (
                <div key={idx} className="p-4 border rounded-lg flex justify-between items-center">
                  <div className="flex-1">
                    <p className="font-bold">{dept.dept} Department</p>
                    <p className="text-sm text-gray-600">{dept.placed} placements • {dept.rate}% placement rate</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{dept.pkg} LPA</p>
                    <p className="text-xs text-gray-500">avg package</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 9: Team Management */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">👥 Team Management</h2>
            <div className="space-y-2">
              {[1, 2, 3].map(idx => (
                <div key={idx} className="p-4 border rounded-lg flex justify-between items-center">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
                    <div>
                      <p className="font-bold">Team Member #{idx}</p>
                      <p className="text-sm text-gray-600">member{idx}@college.edu</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">Edit</Button>
                    <Button size="sm" variant="outline" className="text-red-600">Remove</Button>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4">Add Team Member</Button>
          </div>

          {/* Section 10: Notifications & Settings */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">🔔 Notifications & Settings</h2>
            <div className="space-y-3">
              {[
                { label: 'Email notifications for new leads', enabled: true },
                { label: 'SMS alerts for approvals', enabled: false },
                { label: 'Weekly performance reports', enabled: true },
                { label: 'Candidate updates', enabled: true },
                { label: 'Campaign performance alerts', enabled: false },
              ].map((notif, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <span className="text-sm font-medium">{notif.label}</span>
                  <input type="checkbox" defaultChecked={notif.enabled} className="w-4 h-4 cursor-pointer" />
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <Button className="flex-1">Save Preferences</Button>
              <Button className="flex-1" variant="outline">Reset</Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
