import React from 'react';
import { Card, CardContent } from './card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatWidgetProps {
  title: string;
  value: string | number;
  trend?: 'up' | 'down' | 'flat';
  trendValue?: string;
  icon?: React.ReactNode;
}

export function StatWidget({ title, value, trend, trendValue, icon }: StatWidgetProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-medium text-slate-500 tracking-wide uppercase">{title}</h4>
          {icon && <div className="text-indigo-400 p-2 bg-indigo-50 rounded-lg">{icon}</div>}
        </div>
        
        <div className="flex items-baseline gap-4">
          <div className="text-3xl font-bold text-slate-800">{value}</div>
          
          {trend && trendValue && (
            <div className={`flex items-center text-sm font-medium ${
              trend === 'up' ? 'text-green-600' : 
              trend === 'down' ? 'text-red-600' : 'text-slate-500'
            }`}>
              {trend === 'up' && <TrendingUp className="w-4 h-4 mr-1" />}
              {trend === 'down' && <TrendingDown className="w-4 h-4 mr-1" />}
              {trend === 'flat' && <Minus className="w-4 h-4 mr-1" />}
              {trendValue}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
