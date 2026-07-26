import React from 'react';
import { Card } from '../ui/Card';
import { Shield, Clock, AlertTriangle, CheckCircle, FileText } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { motion } from 'motion/react';

export const AuditReports = () => {
  const auditLogs = [
    { id: '1', action: 'Login from new device', location: 'Hyderabad, India', time: '2 hours ago', status: 'warning' },
    { id: '2', action: 'Resume updated (Version 3)', location: 'System', time: '1 day ago', status: 'success' },
    { id: '3', action: 'Applied to Google SDE Role', location: 'System', time: '2 days ago', status: 'success' },
    { id: '4', action: 'Password changed successfully', location: 'System', time: '1 week ago', status: 'success' },
    { id: '5', action: 'Failed login attempt', location: 'Unknown IP', time: '2 weeks ago', status: 'error' },
  ];

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">Audit Reports</h1>
        <p className="text-[rgb(var(--color-text-secondary))]">Monitor your account security and system activity logs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glossy-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[rgb(var(--color-success-light))]">
              <Shield className="w-5 h-5 text-[rgb(var(--color-success))]" />
            </div>
            <h2 className="text-lg font-bold text-black">Security Score</h2>
          </div>
          <h3 className="text-3xl font-black text-[rgb(var(--color-text-primary))] mt-2">98%</h3>
          <p className="text-sm text-[rgb(var(--color-text-tertiary))] mt-1">Excellent account health</p>
        </Card>

        <Card className="glossy-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[rgb(var(--color-info-light))]">
              <FileText className="w-5 h-5 text-[rgb(var(--color-info))]" />
            </div>
            <h2 className="text-lg font-bold text-black">Total Actions</h2>
          </div>
          <h3 className="text-3xl font-black text-[rgb(var(--color-text-primary))] mt-2">1,245</h3>
          <p className="text-sm text-[rgb(var(--color-text-tertiary))] mt-1">Logged this month</p>
        </Card>

        <Card className="glossy-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[rgb(var(--color-warning-light))]">
              <AlertTriangle className="w-5 h-5 text-[rgb(var(--color-warning))]" />
            </div>
            <h2 className="text-lg font-bold text-black">Active Alerts</h2>
          </div>
          <h3 className="text-3xl font-black text-[rgb(var(--color-text-primary))] mt-2">1</h3>
          <p className="text-sm text-[rgb(var(--color-text-tertiary))] mt-1">Requires your attention</p>
        </Card>
      </div>

      <Card className="glossy-card p-6">
        <h2 className="text-xl font-bold text-black mb-6">Recent Activity Log</h2>
        <div className="space-y-4">
          {auditLogs.map((log, index) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4">
                {log.status === 'success' && <CheckCircle className="w-5 h-5 text-[rgb(var(--color-success))]" />}
                {log.status === 'warning' && <AlertTriangle className="w-5 h-5 text-[rgb(var(--color-warning))]" />}
                {log.status === 'error' && <AlertTriangle className="w-5 h-5 text-[rgb(var(--color-error))]" />}
                <div>
                  <h4 className="font-bold text-[rgb(var(--color-text-primary))]">{log.action}</h4>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">{log.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-[rgb(var(--color-text-tertiary))]">
                <Clock className="w-4 h-4" />
                {log.time}
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
};
