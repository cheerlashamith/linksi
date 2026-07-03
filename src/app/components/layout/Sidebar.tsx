import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  TrendingUp, 
  GraduationCap,
  BookOpen,
  Network,
  Sparkles,
  Bell,
  Settings,
  Briefcase,
  FileText,
  UserCircle,
  BarChart3,
  Stars
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../../contexts/AuthContext';

export interface SidebarProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
  isSidebarOpen?: boolean;
  setIsSidebarOpen?: (open: boolean) => void;
}

// Student modules
const studentModules = [
  { id: 'overview', label: 'Overview Dashboard', icon: LayoutDashboard },
  { id: 'jobs', label: 'Job Opportunities', icon: Briefcase },
  { id: 'companies', label: 'Companies & Industry', icon: Building2 },
  { id: 'alumni', label: 'Alumni Network', icon: Users },
  { id: 'resume', label: 'AI Resume Builder', icon: FileText },
  { id: 'skills', label: 'Skill Development', icon: BookOpen },
  { id: 'networking', label: 'Networking & Contacts', icon: Network },
  { id: 'placement', label: 'Placement Analytics', icon: TrendingUp },
  { id: 'ai-tools', label: 'AI Tools', icon: Sparkles },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

// Company modules
const companyModules = [
  { id: 'overview', label: 'Overview Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Company Profile', icon: UserCircle },
  { id: 'students', label: 'Student Database', icon: GraduationCap },
  { id: 'analytics', label: 'Recruitment Analytics', icon: TrendingUp },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

// TPO modules
const tpoModules = [
  { id: 'overview', label: 'TPO Dashboard', icon: LayoutDashboard },
  { id: 'alumni', label: 'Alumni Management', icon: Users },
  { id: 'students', label: 'Students Management', icon: GraduationCap },
  { id: 'companies', label: 'Companies', icon: Building2 },
  { id: 'jobs', label: 'Jobs Management', icon: Briefcase },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

// Admin modules
const adminModules = [
  { id: 'overview', label: 'Admin Dashboard', icon: LayoutDashboard },
  { id: 'user-management', label: 'User Management', icon: Users },
  { id: 'role-management', label: 'Role Management', icon: Settings }
];

export function Sidebar({ activeModule, onModuleChange }: SidebarProps) {
  const { user } = useAuth();

  // Select modules based on user role
  const modules = 
    user?.role === 'company' ? companyModules :
    user?.role === 'tpo' ? tpoModules :
    user?.role === 'admin' ? adminModules :
    studentModules;

  return (
    <aside className="glossy-sidebar hidden lg:block w-64 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
      <div className="p-4">
        <nav className="space-y-1">
          {modules.map((module) => {
            const Icon = module.icon;
            const isActive = activeModule === module.id;
            
            return (
              <motion.button
                key={module.id}
                onClick={() => onModuleChange(module.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary))] glossy-glow'
                    : 'text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] hover:text-[rgb(var(--color-text-primary))]'
                }`}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="w-5 h-5" />
                <span>{module.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}