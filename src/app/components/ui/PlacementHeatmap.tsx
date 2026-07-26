import React from 'react';
import { DepartmentStats } from '../../types/domain';
import { Card, CardHeader, CardContent, CardTitle } from './card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface PlacementHeatmapProps {
  stats: DepartmentStats;
}

export function PlacementHeatmap({ stats }: PlacementHeatmapProps) {
  // Mock color scale for heatmap simulation
  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'bg-emerald-100 border-emerald-200 text-emerald-800';
      case 'down': return 'bg-red-100 border-red-200 text-red-800';
      default: return 'bg-slate-100 border-slate-200 text-slate-800';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-emerald-600" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Minus className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <Card className="border-slate-200">
      <CardHeader className="bg-slate-50 border-b border-slate-100">
        <CardTitle className="text-lg text-slate-800">Skill Demand Heatmap</CardTitle>
        <p className="text-sm text-slate-500 font-normal">Real-time industry demand for verified skills in this department.</p>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.topSkills.map(skill => (
            <div 
              key={skill.name} 
              className={`p-4 rounded-lg border flex flex-col items-center justify-center text-center space-y-2 transition-colors ${getTrendColor(skill.demandTrend)}`}
            >
              <div className="font-semibold text-lg">{skill.name}</div>
              <div className="flex items-center gap-1.5 text-sm bg-white/50 px-2 py-1 rounded-full">
                {getTrendIcon(skill.demandTrend)}
                <span className="capitalize">{skill.demandTrend} Trend</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
