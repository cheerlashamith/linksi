import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'student' | 'company' | 'tpo' | 'admin' | 'executive';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  // Student specific
  rollNumber?: string;
  department?: string;
  graduationYear?: number;
  cgpa?: number;
  skills?: string[];
  phone?: string;
  experience?: { title: string; company: string; duration: string }[];
  qualifications?: { degree: string; institution: string; year: number }[];
  interestedCompanies?: string[];
  careerInterests?: string[];
  resumeText?: string;
  // Company specific
  companyName?: string;
  industry?: string;
  companySize?: string;
  location?: string;
  website?: string;
  logo?: string;
  // TPO specific
  designation?: string;
  officeLocation?: string;
  // Admin specific
  adminLevel?: string;
  department?: string;
  // Executive specific
  executiveLevel?: string;
  institutionName?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  signup: (data: SignupData) => Promise<boolean>;
  updateProfile: (data: Partial<User>) => void;
  isAuthenticated: boolean;
}

interface SignupData {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  [key: string]: any;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Mock users database
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    email: 'student@university.edu',
    password: 'student123',
    name: 'Alex Johnson',
    role: 'student',
    rollNumber: 'CS2021001',
    department: 'Computer Science',
    graduationYear: 2025,
    cgpa: 8.5,
    skills: ['React', 'Node.js', 'Python', 'Machine Learning', 'SQL', 'MongoDB', 'TypeScript', 'AWS'],
    phone: '+1 234 567 8900',
    experience: [
      { title: 'Software Engineering Intern', company: 'TechCorp', duration: '3 months' },
      { title: 'Web Development Freelancer', company: 'Self-Employed', duration: '6 months' }
    ],
    qualifications: [
      { degree: 'B.Tech Computer Science', institution: 'University Name', year: 2025 }
    ],
    interestedCompanies: ['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple'],
    careerInterests: ['Full Stack Developer', 'Software Engineer', 'Machine Learning Engineer'],
    resumeText: 'Passionate computer science student with hands-on experience in full-stack development and machine learning. Built multiple projects using React, Node.js, and Python. Strong problem-solving skills and eager to contribute to innovative tech solutions.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
  },
  {
    id: '2',
    email: 'company@techcorp.com',
    password: 'company123',
    name: 'HR Manager',
    role: 'company',
    companyName: 'TechCorp Solutions',
    industry: 'Information Technology',
    companySize: '500-1000',
    location: 'San Francisco, CA',
    website: 'https://techcorp.com',
    logo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=150'
  },
  {
    id: '3',
    email: 'tpo@university.edu',
    password: 'tpo123',
    name: 'Prof. Ramesh Kumar',
    role: 'tpo',
    designation: 'Training & Placement Officer',
    officeLocation: 'Placement Cell, Block A',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
  },
  {
    id: '4',
    email: 'admin@university.edu',
    password: 'admin123',
    name: 'Dr. Sarah Mitchell',
    role: 'admin',
    adminLevel: 'Chief Placement Administrator',
    department: 'Career Services',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
  },
  {
    id: '5',
    email: 'executive@university.edu',
    password: 'exec',
    name: 'Dr. William Chen',
    role: 'executive',
    executiveLevel: 'Dean of Placements',
    institutionName: 'University of Technology',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      return true;
    }
    
    return false;
  };

  const signup = async (data: SignupData): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === data.email);
    if (existingUser) {
      return false;
    }
    
    // Create new user
    const newUser: User & { password: string } = {
      id: Date.now().toString(),
      email: data.email,
      password: data.password,
      name: data.name,
      role: data.role,
      ...data
    };
    
    mockUsers.push(newUser);
    
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      
      // Update in mock database
      const userIndex = mockUsers.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
        mockUsers[userIndex] = { ...mockUsers[userIndex], ...data };
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, updateProfile, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};