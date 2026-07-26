import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'student' | 'tpo' | 'hod';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  rollNumber?: string;
  cgpa?: number;
  skills?: string[];
  phone?: string;
  designation?: string;
  office?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role?: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

// Static Prototype Users - HERITAGE
const mockUsers: (User & { password: string })[] = [
  {
    id: 'std-001',
    email: 'student@linksi.edu',
    password: 'student123',
    name: 'Aarav Sharma',
    role: 'student',
    department: 'Computer Science',
    rollNumber: 'CS2021001',
    cgpa: 8.7,
    skills: ['React', 'Node.js', 'Python', 'SQL', 'AWS', 'TypeScript'],
    phone: '+91 98765 43210',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  {
    id: 'std-002',
    email: 'ananya@linksi.edu',
    password: 'student123',
    name: 'Ananya Patel',
    role: 'student',
    department: 'Electronics',
    rollNumber: 'EC2021008',
    cgpa: 9.1,
    skills: ['Embedded C', 'IoT', 'PCB Design'],
    avatar: 'https://i.pravatar.cc/150?img=32',
  },
  {
    id: 'tpo-001',
    email: 'tpo@linksi.edu',
    password: 'tpo123',
    name: 'Prof. Ramesh Kumar',
    role: 'tpo',
    designation: 'Training & Placement Officer',
    department: 'Placement Cell',
    office: 'Placement Cell, Block A, Linksi',
    avatar: 'https://i.pravatar.cc/150?img=15',
  },
  {
    id: 'hod-001',
    email: 'hod@linksi.edu',
    password: 'hod123',
    name: 'Dr. Kavya Reddy',
    role: 'hod',
    designation: 'Head of Department - CSE',
    department: 'Computer Science & Engineering',
    office: 'HOD Cabin, Academic Block C',
    avatar: 'https://i.pravatar.cc/150?img=26',
  },
  {
    id: 'hod-002',
    email: 'hod-ece@linksi.edu',
    password: 'hod123',
    name: 'Dr. Suresh Iyer',
    role: 'hod',
    designation: 'HOD - ECE',
    department: 'Electronics & Communication',
    avatar: 'https://i.pravatar.cc/150?img=53',
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('linksi_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        setIsAuthenticated(true);
      } catch { localStorage.removeItem('linksi_user'); }
    }
  }, []);

  const login = async (email: string, password: string, role?: UserRole): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 600));
    let found = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found && role) {
      // allow role based quick login even if email not exact but role matches
      found = mockUsers.find(u => u.role === role);
      // if user typed any email with role selected, log them as that role's primary
      if (!found) return false;
      // if email doesn't match password but role selected, still allow prototype login if password is generic like 123
      if (password.length >= 3) {
        const primary = mockUsers.find(u => u.role === role);
        if (primary) found = primary;
      }
    }
    if (!found) {
      // fallback: check if email contains role keyword
      if (email.includes('hod')) found = mockUsers.find(u => u.role === 'hod');
      else if (email.includes('tpo')) found = mockUsers.find(u => u.role === 'tpo');
      else if (email.includes('student') || email.includes('std')) found = mockUsers.find(u => u.role === 'student');
    }
    if (found) {
      const { password: _, ...safe } = found;
      setUser(safe);
      setIsAuthenticated(true);
      localStorage.setItem('linksi_user', JSON.stringify(safe));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('linksi_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
