import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Briefcase, 
  Users, 
  Calendar, 
  TrendingUp, 
  ChevronRight, 
  Sparkles, 
  Search,
  Compass,
  Building2,
  UserCircle,
  MapPin,
  Star,
  MessageSquare,
  GraduationCap,
  BookOpen,
  BarChart3,
  Zap,
  Target,
  Award,
  Network,
  Settings,
  FileText,
  Lightbulb,
  X,
  ShieldCheck,
  Send
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface NavModule {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  description: string;
}

interface NavSection {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  modules: NavModule[];
}

interface MainNavigationProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
}

export const MainNavigation: React.FC<MainNavigationProps> = ({ activeModule, onModuleChange }) => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [showSubmenu, setShowSubmenu] = useState(false);

  // Define navigation sections based on role - flattened to remove dropdowns
  const getNavigationSections = (): NavSection[] => {
    if (user?.role === 'student') {
      return [
        { id: 'home', label: 'Dashboard', icon: Home, modules: [{ id: 'overview', label: 'Dashboard', icon: Home, description: 'Overview and quick stats' }] },
        { id: 'jobs', label: 'Jobs', icon: Target, modules: [{ id: 'jobs', label: 'Placement Opportunities', icon: Target, description: 'Browse and apply for jobs' }] },
        { id: 'networking', label: 'Networking', icon: Sparkles, modules: [{ id: 'networking', label: 'Industry Connections', icon: Sparkles, description: 'Build professional network' }] },
        { id: 'student-offers', label: 'Offer Center', icon: Briefcase, modules: [{ id: 'student-offers', label: 'Offer Center', icon: Briefcase, description: 'Manage and accept offers' }] },
        { id: 'skills', label: 'Skills', icon: Award, modules: [{ id: 'skills', label: 'Skill Development', icon: Award, description: 'Enhance your skills' }] },
        { id: 'assessments', label: 'Assessments', icon: Target, modules: [{ id: 'assessments', label: 'Assessments', icon: Target, description: 'Test your knowledge' }] },
        { id: 'resume-score', label: 'Resume Score', icon: FileText, modules: [{ id: 'resume-score', label: 'Resume Score Checker', icon: FileText, description: 'Validate resume impact' }] },
        { id: 'resume', label: 'AI Profile', icon: Lightbulb, modules: [{ id: 'resume', label: 'AI Profile Analysis', icon: Lightbulb, description: 'AI-powered resume builder' }] },
        { id: 'insights', label: 'Insights', icon: BarChart3, modules: [{ id: 'insights', label: 'Insights & Analytics', icon: BarChart3, description: 'Performance & career trends' }] }
      ];
    } else if (user?.role === 'tpo') {
      return [
        { id: 'home', label: 'Dashboard', icon: Home, modules: [{ id: 'overview', label: 'TPO Dashboard', icon: Home, description: 'Placement overview and management' }] },
        { id: 'alumni', label: 'Alumni', icon: Users, modules: [{ id: 'alumni', label: 'Alumni Management', icon: Users, description: 'Track alumni across companies' }] },
        { id: 'students', label: 'Students', icon: GraduationCap, modules: [{ id: 'students', label: 'Students Management', icon: GraduationCap, description: 'Track student participation and analytics' }] },
        { id: 'companies', label: 'Companies', icon: Building2, modules: [{ id: 'companies', label: 'Companies Management', icon: Building2, description: 'Manage company partnerships and recruitment' }] },
        { id: 'jobs', label: 'Jobs', icon: Briefcase, modules: [{ id: 'jobs', label: 'Jobs Management', icon: Briefcase, description: 'Manage job postings and applications' }] },
        { id: 'tpo-schedule', label: 'Calendar', icon: Calendar, modules: [{ id: 'tpo-schedule', label: 'Schedule Manager', icon: Calendar, description: 'Manage drives and resolve conflicts' }] },
        { id: 'tpo-offers', label: 'Offers', icon: FileText, modules: [{ id: 'tpo-offers', label: 'Offer Validation', icon: FileText, description: 'Verify letters and feedback' }] },
        { id: 'campaigns', label: 'Campaigns', icon: MessageSquare, modules: [{ id: 'campaigns', label: 'Campaigns', icon: MessageSquare, description: 'Compose and preview mass communications' }] },
        { id: 'approval-queue', label: 'Approval Queue', icon: ShieldCheck, modules: [{ id: 'approval-queue', label: 'Approval Queue', icon: ShieldCheck, description: 'Review and authorize outbound emails' }] }
      ];
    } else if (user?.role === 'executive') {
      return [
        { id: 'home', label: 'Dashboard', icon: Home, modules: [{ id: 'overview', label: 'Executive Dashboard', icon: Home, description: 'High-level placement intelligence' }] },
        { id: 'compliance', label: 'Compliance', icon: ShieldCheck, modules: [{ id: 'compliance', label: 'Accreditation & Audits', icon: ShieldCheck, description: 'Institutional data readiness' }] },
        { id: 'analytics', label: 'Analytics', icon: BarChart3, modules: [{ id: 'analytics', label: 'Advanced Analytics', icon: BarChart3, description: 'Deep dive into cohort performance' }] }
      ];
    } else {
      return [
        { id: 'home', label: 'Dashboard', icon: Home, modules: [{ id: 'overview', label: 'Admin Dashboard', icon: Home, description: 'Placement metrics and insights' }] },
        { id: 'user-management', label: 'Users', icon: Users, modules: [{ id: 'user-management', label: 'User Management', icon: Users, description: 'Manage all platform users' }] },
        { id: 'role-management', label: 'Roles', icon: Settings, modules: [{ id: 'role-management', label: 'Role Management', icon: Settings, description: 'Configure roles and permissions' }] },
        { id: 'students-progress', label: 'Students', icon: GraduationCap, modules: [{ id: 'students-progress', label: 'Student Progress', icon: GraduationCap, description: 'Track student placement journey' }] },
        { id: 'companies', label: 'Companies', icon: Building2, modules: [{ id: 'companies', label: 'Companies Management', icon: Building2, description: 'Manage company partnerships' }] },
        { id: 'analytics', label: 'Analytics', icon: BarChart3, modules: [{ id: 'analytics', label: 'Analytics Dashboard', icon: BarChart3, description: 'Comprehensive placement insights' }] }
      ];
    }
  };

  const sections = getNavigationSections();

  const handleSectionClick = (sectionId: string) => {
    const section = sections.find(s => s.id === sectionId);
    if (section && section.modules.length === 1) {
      // If only one module, navigate directly
      onModuleChange(section.modules[0].id);
      setActiveSection(null);
      setShowSubmenu(false);
    } else {
      // Toggle submenu - if clicking the same section, close it
      if (activeSection === sectionId && showSubmenu) {
        setActiveSection(null);
        setShowSubmenu(false);
      } else {
        // Show submenu for new section
        setActiveSection(sectionId);
        setShowSubmenu(true);
      }
    }
  };

  const handleModuleClick = (moduleId: string) => {
    onModuleChange(moduleId);
    setShowSubmenu(false);
    setActiveSection(null);
  };

  const getCurrentSection = () => {
    // Map all modules to their parent sections for proper highlighting
    const moduleToSectionMap: Record<string, string> = {
      // Home
      'overview': 'home',
      
      // Students
      'jobs': 'jobs',
      'networking': 'networking',
      'student-offers': 'student-offers',
      'skills': 'skills',
      'assessments': 'assessments',
      'resume-score': 'resume-score',
      'resume': 'resume',
      'insights': 'insights',
      
      // TPO & Admin specific sections mapped directly to their module ID (since id === module ID in the flattened structure)
      'user-management': 'user-management',
      'role-management': 'role-management',
      'students-progress': 'students-progress',
      'companies': 'companies',
      'analytics': 'analytics',
      'admin-settings': 'admin-settings',
      'alumni': 'alumni',
      'students': 'students',
      'campaigns': 'campaigns',
      'approval-queue': 'approval-queue',
      'tpo-schedule': 'tpo-schedule',
      'tpo-offers': 'tpo-offers'
    };

    return moduleToSectionMap[activeModule] || 'home';
  };

  const currentSectionId = getCurrentSection();

  return (
    <>
      {/* Desktop - Left Sidebar */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="hidden lg:flex fixed left-0 top-16 bottom-0 w-64 bg-[rgb(var(--color-surface))]/80 backdrop-blur-xl border-r border-[rgb(var(--color-border))] z-40 flex-col shadow-xl"
      >
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isActive = currentSectionId === section.id;
            
            return (
              <div key={section.id}>
                <motion.button
                  onClick={() => handleSectionClick(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
                    isActive
                      ? 'text-[rgb(var(--color-primary))]'
                      : 'text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] hover:bg-[rgb(var(--color-border)/0.5)]'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="desktopNavBg"
                      className="absolute inset-0 bg-[rgb(var(--color-primary)/0.1)] rounded-xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <div className={`relative z-10 ${isActive ? 'text-[rgb(var(--color-primary))]' : ''}`}>
                    <motion.div
                      animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                  </div>
                  <span className="text-sm font-medium relative z-10 flex-1 text-left">{section.label}</span>
                  {section.modules.length > 1 && (
                    <motion.div
                      animate={{ rotate: showSubmenu && activeSection === section.id ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </motion.div>
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="desktopActiveIndicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-[rgb(var(--color-primary))]"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    />
                  )}
                </motion.button>

                {/* Desktop Submenu - Expandable */}
                <AnimatePresence>
                  {showSubmenu && activeSection === section.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-4 mt-1 space-y-1 border-l-2 border-[rgb(var(--color-border))] pl-4">
                        {section.modules.map((module, idx) => {
                          const ModuleIcon = module.icon;
                          const isActiveModule = activeModule === module.id;

                          return (
                            <motion.button
                              key={module.id}
                              onClick={() => handleModuleClick(module.id)}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              whileHover={{ scale: 1.02, x: 4 }}
                              whileTap={{ scale: 0.98 }}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-left ${
                                isActiveModule
                                  ? 'bg-[rgb(var(--color-primary)/0.1)] text-[rgb(var(--color-primary))]'
                                  : 'text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border)/0.5)]'
                              }`}
                            >
                              <ModuleIcon className="w-4 h-4" />
                              <div className="flex-1">
                                <div className="text-sm font-medium">{module.label}</div>
                                <div className="text-xs text-[rgb(var(--color-text-tertiary))]">
                                  {module.description}
                                </div>
                              </div>
                              {isActiveModule && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="w-2 h-2 rounded-full bg-[rgb(var(--color-primary))]"
                                />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Mobile - Bottom Navigation Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-[rgb(var(--color-surface))]/80 backdrop-blur-xl border-t border-[rgb(var(--color-border))] z-40 px-1 py-2.5 shadow-2xl"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-around gap-0.5">
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isActive = currentSectionId === section.id;
            
            return (
              <motion.button
                key={section.id}
                onClick={() => handleSectionClick(section.id)}
                className={`flex flex-col items-center gap-0.5 px-1.5 py-2 rounded-xl transition-all relative flex-1 max-w-[80px] ${
                  isActive
                    ? 'text-[rgb(var(--color-primary))]'
                    : 'text-[rgb(var(--color-text-tertiary))] hover:text-[rgb(var(--color-text-primary))]'
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobileNavBg"
                    className="absolute inset-0 bg-[rgb(var(--color-primary)/0.1)] rounded-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={`relative z-10 ${isActive ? 'text-[rgb(var(--color-primary))]' : ''}`}>
                  <motion.div
                    animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                  {isActive && (
                    <motion.div
                      layoutId="mobileActiveIndicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[rgb(var(--color-primary))]"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    />
                  )}
                </div>
                <span className="text-[10px] font-medium relative z-10 truncate w-full text-center leading-tight">{section.label}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Mobile Submenu Overlay */}
      <AnimatePresence>
        {showSubmenu && activeSection && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => {
                setShowSubmenu(false);
                setActiveSection(null);
              }}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="lg:hidden fixed bottom-0 left-0 right-0 bg-[rgb(var(--color-surface))] rounded-t-3xl z-50 pb-24 max-h-[80vh] overflow-y-auto shadow-2xl"
            >
              <div className="sticky top-0 bg-[rgb(var(--color-surface))] border-b border-[rgb(var(--color-border))] px-6 py-5 flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                  {(() => {
                    const section = sections.find(s => s.id === activeSection);
                    const Icon = section?.icon;
                    return Icon ? (
                      <>
                        <div className="w-10 h-10 rounded-xl bg-[rgb(var(--color-primary)/0.1)] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                        </div>
                        <h2>{section?.label}</h2>
                      </>
                    ) : null;
                  })()}
                </div>
                <motion.button
                  onClick={() => {
                    setShowSubmenu(false);
                    setActiveSection(null);
                  }}
                  className="w-10 h-10 rounded-full bg-[rgb(var(--color-border))] flex items-center justify-center hover:bg-[rgb(var(--color-primary)/0.1)] transition-colors"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sections
                  .find(s => s.id === activeSection)
                  ?.modules.map((module, index) => {
                    const ModuleIcon = module.icon;
                    const isActiveModule = activeModule === module.id;

                    return (
                      <motion.button
                        key={module.id}
                        onClick={() => handleModuleClick(module.id)}
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.03, translateY: -4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-6 rounded-2xl border-2 transition-all text-left relative overflow-hidden ${
                          isActiveModule
                            ? 'border-[rgb(var(--color-primary))] bg-[rgb(var(--color-primary)/0.05)]'
                            : 'border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary)/0.3)]'
                        }`}
                      >
                        {isActiveModule && (
                          <motion.div
                            layoutId="activeModuleBg"
                            className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--color-primary)/0.05)] to-transparent"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          />
                        )}
                        <div className="flex items-start gap-4 relative z-10">
                          <motion.div 
                            className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                              isActiveModule
                                ? 'bg-[rgb(var(--color-primary))] text-white'
                                : 'bg-[rgb(var(--color-border))] text-[rgb(var(--color-text-secondary))]'
                            }`}
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                          >
                            <ModuleIcon className="w-6 h-6" />
                          </motion.div>
                          <div className="flex-1">
                            <h3 className="mb-1">{module.label}</h3>
                            <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                              {module.description}
                            </p>
                          </div>
                          <motion.div
                            animate={isActiveModule ? { x: [0, 5, 0] } : {}}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                          >
                            <ChevronRight className={`w-5 h-5 transition-transform ${
                              isActiveModule ? 'text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-tertiary))]'
                            }`} />
                          </motion.div>
                        </div>
                      </motion.button>
                    );
                  })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};