import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LoginScreen } from './components/auth/LoginScreen';
import { SignupScreen } from './components/auth/SignupScreen';
import { Navbar } from './components/layout/Navbar';
import { MainNavigation } from './components/layout/MainNavigation';
import { OverviewDashboard } from './components/modules/OverviewDashboard';
import { AlumniIntelligence } from './components/modules/AlumniIntelligence';
import { CompaniesModule } from './components/modules/CompaniesModule';
import { PlacementAnalytics } from './components/modules/PlacementAnalytics';
import { StudentHub } from './components/modules/StudentHub';
import { AITools } from './components/modules/AITools';
import { Notifications } from './components/modules/Notifications';
import { Settings } from './components/modules/Settings';
import { AIResumeBuilder } from './components/modules/AIResumeBuilder';
import { StudentManagement } from './components/modules/StudentManagementEnhanced';
import { JobListings } from './components/modules/JobListingsEnhanced';
import { SkillDevelopment } from './components/modules/SkillDevelopment';
import { Networking } from './components/modules/Networking';
import { SearchDashboard } from './components/modules/SearchDashboard';
import { ExploreDashboard } from './components/modules/ExploreDashboard';
import { ProfilePage } from './components/modules/ProfilePageEnhanced';
import { AIMockInterview } from './components/modules/AIMockInterview';
import { ResumeScoreChecker } from './components/modules/ResumeScoreChecker';
import { InsightsIntelligenceHub } from './components/modules/InsightsIntelligenceHub';
import { DashboardViewEnhanced } from './components/modules/DashboardViewEnhanced';
import { ExecutiveDashboard } from './components/modules/ExecutiveDashboard';
import { AdminDashboard } from './components/modules/AdminDashboard';
import { ApplicationKanban } from './components/modules/ApplicationKanban';
import { CalendarView } from './components/modules/CalendarView';
import { UserManagement } from './components/admin/UserManagement';
import { RoleManagement } from './components/admin/RoleManagement';
import { SavedJobs } from './components/modules/SavedJobs';
import { JobComparison } from './components/modules/JobComparison';
import { Achievements } from './components/modules/Achievements';
import { AdvancedAnalytics } from './components/modules/AdvancedAnalytics';
import { TPODashboard } from './components/modules/TPODashboard';
import { TPOAlumniManagement } from './components/modules/TPOAlumniManagement';
import { TPOStudentsManagement } from './components/modules/TPOStudentsManagement';
import { TPOCompaniesManagement } from './components/modules/TPOCompaniesManagement';
import { TPOJobsManagement } from './components/modules/TPOJobsManagement';
import { TPOApplicationKanban } from './components/modules/TPOApplicationKanban';
import { AdminStudentsProgress } from './components/admin/AdminStudentsProgress';
import { AdminCompaniesManagement } from './components/admin/AdminCompaniesManagement';
import { AdminAnalytics } from './components/admin/AdminAnalytics';
import { TPOOutreachCampaigns } from './components/modules/TPOOutreachCampaigns';
import { TPOApprovalQueue } from './components/modules/TPOApprovalQueue';
import { TPOScheduleManager } from './components/modules/TPOScheduleManager';
import { StudentOfferCenter } from './components/modules/StudentOfferCenter';
import { TPOOfferValidation } from './components/modules/TPOOfferValidation';
import { CompanyFeedbackForm } from './components/modules/CompanyFeedbackForm';
import { ToastProvider } from './components/ui/Toast';
import { HelpCenter } from './components/ui/HelpCenter';
import { OnboardingTour } from './components/ui/OnboardingTour';
import { GlobalSearch } from './components/ui/GlobalSearch';
import { DemoBanner } from './components/ui/DemoBanner';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const { user, isAuthenticated } = useAuth();
  const [authView, setAuthView] = useState<'login' | 'signup'>('signup');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeModule, setActiveModule] = useState('overview');
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  
  useEffect(() => {
    document.title = 'Linksi - Where Expertise Meets Connectivity';
  }, []);
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  const handleModuleChange = (module: string) => {
    setActiveModule(module);
  };

  // Show auth screens if not authenticated
  if (!isAuthenticated) {
    return authView === 'login' ? (
      <LoginScreen onSwitchToSignup={() => setAuthView('signup')} />
    ) : (
      <SignupScreen onSwitchToLogin={() => setAuthView('login')} />
    );
  }
  
  const renderModule = () => {
    // Admin modules
    if (user?.role === 'admin') {
      switch (activeModule) {
        case 'overview':
          return <AdminDashboard />;
        case 'user-management':
          return <UserManagement />;
        case 'role-management':
          return <RoleManagement />;
        case 'students-progress':
          return <AdminStudentsProgress />;
        case 'companies':
          return <AdminCompaniesManagement />;
        case 'analytics':
          return <AdminAnalytics />;
        case 'admin-settings':
          return <Settings />;
        default:
          return <AdminDashboard />;
      }
    }

    // TPO modules
    if (user?.role === 'tpo') {
      switch (activeModule) {
        case 'overview':
          return <TPODashboard onNavigate={handleModuleChange} />;
        case 'alumni':
          return <TPOAlumniManagement />;
        case 'students':
          return <TPOStudentsManagement />;
        case 'companies':
          return <TPOCompaniesManagement />;
        case 'jobs':
          return <TPOJobsManagement />;
        case 'applications':
          return <TPOApplicationKanban />;
        case 'campaigns':
          return <TPOOutreachCampaigns />;
        case 'approval-queue':
          return <TPOApprovalQueue />;
        case 'tpo-schedule':
          return <TPOScheduleManager />;
        case 'tpo-offers':
          return <TPOOfferValidation />;
        case 'company-feedback':
          return <CompanyFeedbackForm />;
        case 'settings':
          return <Settings />;
        case 'notifications':
          return <Notifications />;
        default:
          return <TPODashboard />;
      }
    }

    // Executive modules
    if (user?.role === 'executive') {
      switch (activeModule) {
        case 'overview':
          return <ExecutiveDashboard />;
        case 'settings':
          return <Settings />;
        case 'notifications':
          return <Notifications />;
        default:
          return <ExecutiveDashboard />;
      }
    }

    // Student modules (default)
    switch (activeModule) {
      case 'overview':
        return <DashboardViewEnhanced onNavigate={handleModuleChange} />;
      case 'profile':
        return <ProfilePage />;
      
      // Placement Nexus modules
      case 'jobs':
        return <JobListings />;
      case 'applications':
        return <ApplicationKanban />;
      case 'saved-jobs':
        return <SavedJobs />;
      case 'job-comparison':
        return <JobComparison />;
      case 'calendar':
        return <CalendarView />;
      case 'alumni':
        return <AlumniIntelligence />;
      case 'companies':
        return <CompaniesModule />;
      case 'recruiter-opportunities':
        return <JobListings />; // Using JobListings as placeholder
      case 'networking':
        return <Networking />;
      
      // Talent & Training Hub modules
      case 'training-programs':
        return <SkillDevelopment />; // Using SkillDevelopment as placeholder
      case 'students':
        return <StudentHub />;
      case 'skills':
        return <SkillDevelopment />;
      case 'assessments':
        return <AITools />; // Using AITools as placeholder for assessments
      case 'activities':
        return <StudentHub />; // Using StudentHub as placeholder
      
      // Insight & Intelligence modules
      case 'resume-score':
        return <ResumeScoreChecker />;
      case 'resume':
        return <AIResumeBuilder />;
      case 'student-offers':
        return <StudentOfferCenter />;
      case 'company-feedback':
        return <CompanyFeedbackForm />;
      case 'resume-builder':
        return <AIResumeBuilder />;
      case 'ai-tools':
        return <AITools />;
      case 'insights':
        return <InsightsIntelligenceHub />;
      case 'analytics':
        return <AdvancedAnalytics />;
      case 'placement':
        return <InsightsIntelligenceHub />;
      
      case 'achievements':
        return <Achievements />;
      case 'notifications':
        return <Notifications />;
      case 'settings':
        return <Settings />;
      default:
        return <OverviewDashboard />;
    }
  };
  
  return (
    <div className="min-h-screen bg-[rgb(var(--color-background))]">
      <DemoBanner />
      <div className="w-full max-w-[1920px] mx-auto">
        <Navbar theme={theme} onThemeToggle={toggleTheme} onNavigate={handleModuleChange}>
          <GlobalSearch onNavigate={handleModuleChange} />
        </Navbar>
        
        <main className="min-h-[calc(100vh-4rem)] pb-24 lg:pb-0 lg:pl-64 pt-14 md:pt-16">
          <div className="px-4 sm:px-6 md:px-8 py-4 md:py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              >
                {renderModule()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
        
        <MainNavigation activeModule={activeModule} onModuleChange={handleModuleChange} />
        
        {/* Global Components */}
        <HelpCenter />
        <OnboardingTour />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AuthProvider>
  );
}