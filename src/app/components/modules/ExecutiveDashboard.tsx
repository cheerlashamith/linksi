import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, Users, Briefcase, GraduationCap, TrendingUp, 
  Target, AlertTriangle, ShieldCheck, CheckCircle, Clock, 
  BarChart3, FileText, Download, ChevronRight, Activity, 
  AlertCircle, ShieldAlert
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const ExecutiveDashboard: React.FC = () => {
  const [activeView, setActiveView] = useState<'overview' | 'departments' | 'compliance'>('overview');

  // Top Metrics Data
  const metrics = [
    { label: 'Eligible Students', value: '1,240', target: '1,300', icon: Users, color: 'text-blue-500', bg: 'bg-blue-100' },
    { label: 'Total Applications', value: '8,450', target: '10,000', icon: Briefcase, color: 'text-indigo-500', bg: 'bg-indigo-100' },
    { label: 'Active Companies', value: '142', target: '150', icon: Building2, color: 'text-orange-500', bg: 'bg-orange-100' },
    { label: 'Offers Extended', value: '890', target: '1,000', icon: Target, color: 'text-green-500', bg: 'bg-green-100' },
    { label: 'Median Package', value: '₹14.5L', target: '₹12L', icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-100' }
  ];

  // Department Risk Data
  const departments = [
    { name: 'Computer Science', eligible: 450, placed: 380, pending: 70, risk: 'low', package: '₹18.5L' },
    { name: 'Electronics', eligible: 320, placed: 210, pending: 110, risk: 'medium', package: '₹12.0L' },
    { name: 'Mechanical', eligible: 280, placed: 120, pending: 160, risk: 'high', package: '₹8.5L' },
    { name: 'Information Tech', eligible: 190, placed: 175, pending: 15, risk: 'low', package: '₹16.0L' }
  ];

  // Compliance & Readiness Data
  const readinessReports = [
    { metric: 'NIRF Data Format', status: 'Ready', lastRefresh: '2 hours ago', owner: 'Placement Cell' },
    { metric: 'NBA Accreditation', status: 'Pending Review', lastRefresh: '1 day ago', owner: 'IQAC Cell' },
    { metric: 'NAAC Documentation', status: 'Exceptions Found', lastRefresh: '3 days ago', owner: 'Dean Academics' }
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[rgb(var(--color-surface))] p-6 rounded-xl border border-[rgb(var(--color-border))] shadow-sm">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-1">
            Executive Command Center
          </h1>
          <p className="text-[rgb(var(--color-text-secondary))] flex items-center gap-2">
            <Building2 className="w-4 h-4" /> University of Technology Campus • AY 2025-26
          </p>
        </div>
        <div className="flex gap-3">
          <Badge variant="success" className="px-3 py-1.5 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> Data Validated
          </Badge>
          <Button variant="primary">
            <Download className="w-4 h-4 mr-2" /> Export Review Pack
          </Button>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 p-1 bg-[rgb(var(--color-background-secondary))] rounded-lg w-fit border border-[rgb(var(--color-border))]">
        {['overview', 'departments', 'compliance'].map((view) => (
          <button 
            key={view}
            onClick={() => setActiveView(view as any)}
            className={`px-4 py-2 text-sm font-bold rounded-md capitalize transition-colors ${
              activeView === view 
                ? 'bg-[rgb(var(--color-surface))] text-[rgb(var(--color-primary))] shadow-sm' 
                : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))]'
            }`}
          >
            {view}
          </button>
        ))}
      </div>

      {/* TOP METRICS (Overview) */}
      {activeView === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {metrics.map((m, idx) => (
              <Card key={idx} className="p-4 glossy-card">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${m.bg}`}>
                    <m.icon className={`w-5 h-5 ${m.color}`} />
                  </div>
                  <h3 className="text-xs font-bold text-[rgb(var(--color-text-tertiary))] uppercase tracking-wider">{m.label}</h3>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-black text-[rgb(var(--color-text-primary))]">{m.value}</span>
                  <span className="text-xs font-medium text-[rgb(var(--color-text-secondary))]">Target: {m.target}</span>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[rgb(var(--color-primary))]" /> Placement Health Index
                </h3>
                <span className="text-2xl font-black text-green-500">92/100</span>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold">Pipeline Volume</span>
                    <span className="text-green-600 font-bold">Excellent</span>
                  </div>
                  <div className="w-full bg-[rgb(var(--color-border))] h-2 rounded-full"><div className="bg-green-500 h-2 rounded-full w-[95%]"></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold">Offer Conversion Rate</span>
                    <span className="text-yellow-600 font-bold">Needs Attention</span>
                  </div>
                  <div className="w-full bg-[rgb(var(--color-border))] h-2 rounded-full"><div className="bg-yellow-500 h-2 rounded-full w-[65%]"></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-semibold">Data Completeness</span>
                    <span className="text-green-600 font-bold">Optimal</span>
                  </div>
                  <div className="w-full bg-[rgb(var(--color-border))] h-2 rounded-full"><div className="bg-green-500 h-2 rounded-full w-[98%]"></div></div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-red-600">
                <ShieldAlert className="w-5 h-5" /> Executive Alerts
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-red-900 text-sm">Mechanical Dept Conversion Drop</h4>
                    <p className="text-xs text-red-700 mt-1">Interview-to-offer ratio dropped 15% WoW. Core company demand pacing below target.</p>
                  </div>
                </div>
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-yellow-900 text-sm">Pending Sign-offs</h4>
                    <p className="text-xs text-yellow-700 mt-1">NAAC mid-year placement report requires Dean approval within 48 hours.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* DEPARTMENT RISK VIEW */}
      {activeView === 'departments' && (
        <Card className="p-0 overflow-hidden">
          <div className="p-6 border-b border-[rgb(var(--color-border))]">
            <h3 className="text-lg font-bold">Department Risk & Performance</h3>
            <p className="text-sm text-[rgb(var(--color-text-secondary))]">Granular breakdown of cohort health by department.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[rgb(var(--color-background-secondary))]">
                <tr>
                  <th className="p-4 font-bold text-[rgb(var(--color-text-tertiary))]">Department</th>
                  <th className="p-4 font-bold text-[rgb(var(--color-text-tertiary))]">Eligible</th>
                  <th className="p-4 font-bold text-[rgb(var(--color-text-tertiary))]">Placed</th>
                  <th className="p-4 font-bold text-[rgb(var(--color-text-tertiary))]">Pending</th>
                  <th className="p-4 font-bold text-[rgb(var(--color-text-tertiary))]">Median CTC</th>
                  <th className="p-4 font-bold text-[rgb(var(--color-text-tertiary))]">Risk Level</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgb(var(--color-border))]">
                {departments.map((dept, idx) => (
                  <tr key={idx} className="hover:bg-[rgb(var(--color-background-secondary))] transition-colors">
                    <td className="p-4 font-bold">{dept.name}</td>
                    <td className="p-4">{dept.eligible}</td>
                    <td className="p-4 text-green-600 font-medium">{dept.placed}</td>
                    <td className="p-4 text-orange-600 font-medium">{dept.pending}</td>
                    <td className="p-4 font-bold">{dept.package}</td>
                    <td className="p-4">
                      <Badge variant={dept.risk === 'low' ? 'success' : dept.risk === 'medium' ? 'warning' : 'destructive'} className="capitalize">
                        {dept.risk} Risk
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <Button variant="ghost" size="sm" className="h-8">Details <ChevronRight className="w-3 h-3 ml-1" /></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* COMPLIANCE & READINESS */}
      {activeView === 'compliance' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Accreditation Readiness</h3>
            <div className="space-y-4">
              {readinessReports.map((report, idx) => (
                <div key={idx} className="p-4 border border-[rgb(var(--color-border))] rounded-xl flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-[rgb(var(--color-text-primary))]">{report.metric}</h4>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Owner: {report.owner} • Last refreshed: {report.lastRefresh}</p>
                  </div>
                  <Badge variant={report.status === 'Ready' ? 'success' : report.status === 'Exceptions Found' ? 'destructive' : 'warning'}>
                    {report.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
          
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Governance Audit</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-[rgb(var(--color-border))]">
                <span className="text-[rgb(var(--color-text-secondary))]">Unresolved Score Disputes</span>
                <span className="font-bold">0</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[rgb(var(--color-border))]">
                <span className="text-[rgb(var(--color-text-secondary))]">Consent Exceptions</span>
                <span className="font-bold text-orange-500">2</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[rgb(var(--color-border))]">
                <span className="text-[rgb(var(--color-text-secondary))]">Integration Failures (24h)</span>
                <span className="font-bold text-green-500">0</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[rgb(var(--color-border))]">
                <span className="text-[rgb(var(--color-text-secondary))]">Pending Executive Sign-offs</span>
                <span className="font-bold text-[#C8102E]">1</span>
              </div>
            </div>
            <Button variant="primary" className="w-full mt-6">
              Review Pending Sign-offs
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
};
