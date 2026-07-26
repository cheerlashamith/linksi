import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginScreen from './components/auth/LoginScreen';
import LinksiLayout from './components/layout/LinksiLayout';
import StudentDashboard from './components/dashboards/StudentDashboard';
import TPODashboard from './components/dashboards/TPODashboard';
import HODDashboard from './components/dashboards/HODDashboard';

function AppContent() {
  const { user, isAuthenticated } = useAuth();
  
  // default tab per role
  const getDefaultTab = () => {
    if (user?.role === 'student') return 'overview';
    if (user?.role === 'tpo') return 'overview';
    if (user?.role === 'hod') return 'overview';
    return 'overview';
  };

  const [activeModule, setActiveModule] = useState(getDefaultTab());

  // When role changes, reset tab
  React.useEffect(() => {
    setActiveModule(getDefaultTab());
  }, [user?.role]);

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  const renderDashboard = () => {
    if (user?.role === 'student') {
      return <StudentDashboard activeTab={activeModule} onTabChange={setActiveModule} />;
    }
    if (user?.role === 'tpo') {
      return <TPODashboard activeTab={activeModule} onTabChange={setActiveModule} />;
    }
    if (user?.role === 'hod') {
      return <HODDashboard activeTab={activeModule} onTabChange={setActiveModule} />;
    }
    return <div className="p-8 text-center">Unknown role</div>;
  };

  return (
    <LinksiLayout active={activeModule} onChange={setActiveModule}>
      {renderDashboard()}
    </LinksiLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
