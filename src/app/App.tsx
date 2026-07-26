import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginScreen from './components/auth/LoginScreen';
import LinksiLayout, { NAV } from './components/layout/LinksiLayout';
import StudentDashboard from './components/dashboards/StudentDashboard';
import TPODashboard from './components/dashboards/TPODashboard';
import HODDashboard from './components/dashboards/HODDashboard';

function AppContent() {
  const { user, isAuthenticated } = useAuth();
  const role = user?.role ?? 'student';
  const [tab, setTab] = useState('overview');

  // reset to the first tab whenever the role changes
  useEffect(() => {
    setTab('overview');
  }, [role]);

  if (!isAuthenticated) return <LoginScreen />;

  // guard against a tab that doesn't exist for the current role
  const valid = (NAV[role] ?? NAV.student).some((n) => n.id === tab);
  const active = valid ? tab : 'overview';

  return (
    <LinksiLayout active={active} onChange={setTab}>
      {role === 'student' ? (
        <StudentDashboard activeTab={active} onTabChange={setTab} />
      ) : role === 'tpo' ? (
        <TPODashboard activeTab={active} onTabChange={setTab} />
      ) : (
        <HODDashboard activeTab={active} onTabChange={setTab} />
      )}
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
