import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Home, Briefcase, Users } from 'lucide-react';

export const SimpleNavigation: React.FC = () => {
  const { currentRole, toggleRole, user } = useAuth();
  const [activePage, setActivePage] = React.useState<'student' | 'tpo'>(currentRole);

  React.useEffect(() => {
    setActivePage(currentRole);
  }, [currentRole]);

  const navItems = [
    {
      id: 'student-dashboard',
      label: '🎓 Student Dashboard',
      role: 'student',
      icon: Home
    },
    {
      id: 'tpo-dashboard',
      label: '💼 TPO Dashboard',
      role: 'tpo',
      icon: Briefcase
    }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg border-b-4 border-blue-900">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-blue-600">
              LS
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">LinkSi</h1>
              <p className="text-blue-100 text-xs">2 Ultimate Dashboards</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activePage === item.role;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.role as 'student' | 'tpo')}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-white text-blue-600 shadow-md'
                      : 'text-white hover:bg-blue-700 hover:shadow-md'
                  }`}
                >
                  <IconComponent size={18} />
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sm:hidden text-sm">{item.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* User Info and Toggle Role Button */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-white font-semibold text-sm">{user?.name || 'User'}</p>
              <p className="text-blue-100 text-xs capitalize">{currentRole}</p>
            </div>

            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40'}
              alt={user?.name || 'User'}
              className="w-10 h-10 rounded-full border-2 border-white"
            />

            <button
              onClick={() => {
                toggleRole();
                setActivePage(currentRole === 'student' ? 'tpo' : 'student');
              }}
              className="ml-3 px-3 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-lg font-semibold transition-colors flex items-center gap-2 text-sm"
              title="Switch between Student and TPO roles"
            >
              <Users size={16} />
              <span className="hidden sm:inline">Switch Role</span>
              <span className="sm:hidden">Role</span>
            </button>
          </div>
        </div>

        {/* Sub-navigation info */}
        <div className="mt-3 text-blue-100 text-xs">
          <span className="bg-blue-700 px-2 py-1 rounded inline-block">
            {activePage === 'student'
              ? '📊 Manage your career journey, applications, and professional growth'
              : '🎯 Oversee student placements, companies, and recruitment pipeline'}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default SimpleNavigation;
