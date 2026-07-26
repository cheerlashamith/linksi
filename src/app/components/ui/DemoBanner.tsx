import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { AlertTriangle } from 'lucide-react';

export const DemoBanner: React.FC = () => {
  const { user, login } = useAuth();

  const handleRoleSwitch = (role: 'student' | 'company' | 'tpo' | 'admin') => {
    // We use the mock users from AuthContext to switch roles
    const mockEmails = {
      student: 'student@university.edu',
      company: 'company@techcorp.com',
      tpo: 'tpo@university.edu',
      admin: 'admin@university.edu',
    };
    const mockPasswords = {
      student: 'student123',
      company: 'company123',
      tpo: 'tpo123',
      admin: 'admin123',
    };
    login(mockEmails[role], mockPasswords[role]);
  };

  return (
    <div className="bg-amber-500 text-amber-950 px-4 py-2 text-sm font-medium flex items-center justify-between z-[100] sticky top-0 shadow-sm">
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-4 h-4" />
        <span><strong>DEMO DATA</strong> — NOT CONNECTED TO LIVE SYSTEMS</span>
      </div>
      
      {user && (
        <div className="flex items-center gap-3">
          <span className="opacity-80 text-xs hidden sm:inline-block">Quick Switch Role:</span>
          <div className="flex bg-amber-600/20 rounded-md p-0.5">
            <button 
              onClick={() => handleRoleSwitch('student')}
              className={`px-3 py-1 rounded text-xs font-bold transition-colors ${user.role === 'student' ? 'bg-amber-100 text-amber-900 shadow-sm' : 'hover:bg-amber-600/30'}`}
            >
              Student
            </button>
            <button 
              onClick={() => handleRoleSwitch('tpo')}
              className={`px-3 py-1 rounded text-xs font-bold transition-colors ${user.role === 'tpo' ? 'bg-amber-100 text-amber-900 shadow-sm' : 'hover:bg-amber-600/30'}`}
            >
              TPO
            </button>
            <button 
              onClick={() => handleRoleSwitch('admin')}
              className={`px-3 py-1 rounded text-xs font-bold transition-colors ${user.role === 'admin' ? 'bg-amber-100 text-amber-900 shadow-sm' : 'hover:bg-amber-600/30'}`}
            >
              Executive
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
