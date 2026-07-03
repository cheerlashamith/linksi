import React from 'react';
import { Card } from './Card';
import { LucideIcon } from 'lucide-react';

export interface StatsCardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: LucideIcon;
  iconColor?: string;
  iconBgColor?: string;
}

export function StatsCard({ 
  label, 
  value, 
  change, 
  trend, 
  icon: Icon, 
  iconColor,
  iconBgColor 
}: StatsCardProps) {
  const trendColors = {
    up: 'text-[rgb(var(--color-success))]',
    down: 'text-[rgb(var(--color-error))]',
    neutral: 'text-[rgb(var(--color-text-tertiary))]',
  };
  
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-2">
            {label}
          </p>
          <p className="text-2xl font-semibold text-[rgb(var(--color-text-primary))] mb-2">
            {value}
          </p>
          {change && trend && (
            <p className={`text-sm font-medium ${trendColors[trend]}`}>
              {change}
            </p>
          )}
        </div>
        {Icon && (
          <div 
            className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ 
              backgroundColor: iconBgColor || 'rgb(var(--color-border-subtle))'
            }}
          >
            <Icon 
              className="w-6 h-6" 
              style={{ 
                color: iconColor || 'rgb(var(--color-text-secondary))' 
              }} 
            />
          </div>
        )}
      </div>
    </Card>
  );
}
