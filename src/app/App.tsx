import { useCallback, useEffect } from 'react';
import { DataProvider, useDataState } from './data/DataContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider, LoadingScreen, ErrorScreen } from './components/ui/overlay';
import LoginScreen from './components/auth/LoginScreen';
import LinksiLayout, { NAV } from './components/layout/LinksiLayout';
import StudentDashboard from './components/dashboards/StudentDashboard';
import TPODashboard from './components/dashboards/TPODashboard';
import HODDashboard from './components/dashboards/HODDashboard';
import { useHashRoute } from './hooks';

function Shell() {
  const { user, isAuthenticated } = useAuth();
  const role = user?.role ?? 'student';
  const { route, navigate } = useHashRoute();

  const tabs = NAV[role] ?? NAV.student;
  const requested = route.role === role ? route.tab : undefined;
  const active = tabs.some((t) => t.id === requested) ? (requested as string) : tabs[0].id;

  // keep the address bar in step with what's on screen, so refresh and Back work
  useEffect(() => {
    if (!isAuthenticated) return;
    if (route.role !== role || route.tab !== active) navigate(role, active, true);
  }, [isAuthenticated, role, active, route.role, route.tab, navigate]);

  const onChange = useCallback((tab: string) => navigate(role, tab), [navigate, role]);

  if (!isAuthenticated) return <LoginScreen />;

  const Dashboard =
    role === 'student' ? StudentDashboard : role === 'tpo' ? TPODashboard : HODDashboard;

  return (
    <LinksiLayout active={active} onChange={onChange}>
      <Dashboard activeTab={active} onTabChange={onChange} />
    </LinksiLayout>
  );
}

/** Auth depends on the dataset, so it can only mount once data is ready. */
function Gate() {
  const state = useDataState();

  if (state.status === 'loading') return <LoadingScreen label="Linksi" />;
  if (state.status === 'error') return <ErrorScreen message={state.message} onRetry={state.retry} />;

  return (
    <AuthProvider>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </AuthProvider>
  );
}

export default function App() {
  return (
    <DataProvider>
      <Gate />
    </DataProvider>
  );
}
