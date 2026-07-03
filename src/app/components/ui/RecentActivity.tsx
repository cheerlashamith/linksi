import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Briefcase, User, FileText, Award, TrendingUp, MessageSquare, Calendar, Bell, Settings, X, ChevronRight } from 'lucide-react';

interface RecentActivityItem {
  id: string;
  label: string;
  module: string;
  timestamp: Date;
  icon?: React.ReactNode;
}

interface RecentActivityProps {
  onNavigate?: (module: string) => void;
  maxItems?: number;
}

export const RecentActivity: React.FC<RecentActivityProps> = ({ 
  onNavigate,
  maxItems = 5 
}) => {
  const [activities, setActivities] = useState<RecentActivityItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load from localStorage
    const stored = localStorage.getItem('recentActivity');
    if (stored) {
      const parsed = JSON.parse(stored);
      setActivities(parsed.map((item: any) => ({
        ...item,
        timestamp: new Date(item.timestamp)
      })));
    }
  }, []);

  const addActivity = (activity: Omit<RecentActivityItem, 'id' | 'timestamp'>) => {
    const newActivity: RecentActivityItem = {
      ...activity,
      id: Date.now().toString(),
      timestamp: new Date()
    };

    const updated = [newActivity, ...activities.filter(a => a.module !== activity.module)]
      .slice(0, maxItems);
    
    setActivities(updated);
    localStorage.setItem('recentActivity', JSON.stringify(updated));
  };

  const clearActivity = (id: string) => {
    const updated = activities.filter(a => a.id !== id);
    setActivities(updated);
    localStorage.setItem('recentActivity', JSON.stringify(updated));
  };

  const clearAll = () => {
    setActivities([]);
    localStorage.removeItem('recentActivity');
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (activities.length === 0) return null;

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Clock className="w-4 h-4 text-[rgb(var(--color-text-secondary))]" />
        <span className="text-sm font-medium text-[rgb(var(--color-text-primary))]">
          Recent
        </span>
        {activities.length > 0 && (
          <span className="px-2 py-0.5 bg-[rgb(var(--color-primary))] text-white text-xs rounded-full">
            {activities.length}
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute top-full right-0 mt-2 w-80 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="p-4 border-b border-[rgb(var(--color-border))] flex items-center justify-between">
                <h3 className="font-bold text-[rgb(var(--color-text-primary))]">Recently Viewed</h3>
                {activities.length > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-xs text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-error))] transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="max-h-96 overflow-y-auto">
                {activities.map((activity, index) => (
                  <motion.button
                    key={activity.id}
                    onClick={() => {
                      onNavigate?.(activity.module);
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center gap-3 p-4 hover:bg-[rgb(var(--color-border-subtle))] transition-colors group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-[rgb(var(--color-text-primary))] mb-1">
                        {activity.label}
                      </p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        {formatTimestamp(activity.timestamp)}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        clearActivity(activity.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[rgb(var(--color-border))] rounded-full transition-all"
                    >
                      <X className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                    </button>
                    <ChevronRight className="w-4 h-4 text-[rgb(var(--color-text-tertiary))] group-hover:text-[rgb(var(--color-primary))] transition-colors" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

// Hook to add activity from any component
export const useRecentActivity = () => {
  const addActivity = (activity: Omit<RecentActivityItem, 'id' | 'timestamp'>) => {
    const stored = localStorage.getItem('recentActivity');
    const activities = stored ? JSON.parse(stored) : [];
    
    const newActivity = {
      ...activity,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };

    const updated = [newActivity, ...activities.filter((a: any) => a.module !== activity.module)]
      .slice(0, 5);
    
    localStorage.setItem('recentActivity', JSON.stringify(updated));
  };

  return { addActivity };
};