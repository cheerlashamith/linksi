import React, { useState, useEffect } from 'react';
import { StatWidget } from '../ui/StatWidget';
import { PlacementHeatmap } from '../ui/PlacementHeatmap';
import { DepartmentStats } from '../../types/domain';
import { mockApi } from '../../data/syntheticData';
import { BarChart3, Users, Briefcase, GraduationCap, Loader2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface HODDashboardModuleProps {
  departmentId: string;
}

export function HODDashboardModule({ departmentId }: HODDashboardModuleProps) {
  const [stats, setStats] = useState<DepartmentStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    mockApi.getDepartmentStats(departmentId)
      .then(data => {
        if (data) setStats(data);
      })
      .finally(() => setIsLoading(false));
  }, [departmentId]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-indigo-600">
        <Loader2 className="w-10 h-10 animate-spin mb-4" />
        <p className="font-medium text-slate-500">Loading Department Analytics...</p>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-20 bg-slate-50 rounded-lg border border-dashed border-slate-300">
        <p className="text-slate-500">Analytics not available for this department.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-6 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <BarChart3 className="w-8 h-8 text-indigo-600" />
            Executive Dashboard
          </h2>
          <p className="text-slate-500 mt-2 text-lg">
            Real-time insights for <span className="font-semibold text-slate-700">{stats.name}</span>
          </p>
        </div>
        <div className="text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1.5 rounded-full">
          Last updated: {formatDistanceToNow(new Date(stats.lastUpdated))} ago
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <StatWidget 
          title="Active Placement Pool" 
          value={stats.activeStudents} 
          icon={<Users className="w-6 h-6" />}
          trend="up"
          trendValue="+12% YoY"
        />
        <StatWidget 
          title="Current Placement Rate" 
          value={`${stats.placementRate}%`} 
          icon={<GraduationCap className="w-6 h-6" />}
          trend="up"
          trendValue="+4.5% vs Last Year"
        />
        <StatWidget 
          title="Average CTC Offered" 
          value={stats.averageSalary} 
          icon={<Briefcase className="w-6 h-6" />}
          trend="up"
          trendValue="+15% Industry Avg"
        />
      </div>

      <div className="mt-8">
        <PlacementHeatmap stats={stats} />
      </div>
      
      <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-6 mt-8">
        <h3 className="text-lg font-bold text-indigo-900 mb-2">AI Predictive Insight</h3>
        <p className="text-indigo-700">
          Based on current hiring velocity and historic data, the LinkSi Match Agent predicts that the {stats.name} department will hit <strong>92% placement</strong> by the end of the Fall cycle. We recommend organizing targeted workshops for <strong className="bg-white/50 px-1.5 py-0.5 rounded">Java</strong> to reverse the downward demand trend.
        </p>
      </div>
    </div>
  );
}
