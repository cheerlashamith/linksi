import React, { createContext, useContext, useMemo, useState } from 'react';
import { useData } from '../data/DataContext';
import type { Alumni } from '../data/schema';

export type UserRole = 'student' | 'tpo' | 'hod';

export interface User {
  id: string;
  email: string;
  name: string;
  initials: string;
  role: UserRole;
  /** Role subtitle shown in chrome. */
  title: string;
  /** Student-only: the LinkedIn profile this session is signed in as. */
  profile?: Alumni;
}

interface AuthContextValue {
  user: User | null;
  role: UserRole;
  login: (role: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  /** Students can browse the portal as any profile in the export. */
  switchProfile: (profileId: string) => void;
  loading: boolean;
  defaultStudent: Alumni;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

const STORAGE_KEY = 'linksi.session.v3';

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('') || '?';

/**
 * Staff sessions. A LinkedIn export contains alumni, not institutional staff,
 * so these two are portal roles rather than people — labelled as such in the UI
 * instead of being dressed up as named faculty the data cannot vouch for.
 */
const STAFF: Record<Exclude<UserRole, 'student'>, { name: string; title: string; email: string }> = {
  tpo: {
    name: 'Placement Office',
    title: 'Training & Placement — Command Center',
    email: 'tpo@linksi.edu',
  },
  hod: {
    name: 'Head of Department',
    title: 'Departmental Executive Suite',
    email: 'hod@linksi.edu',
  },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const data = useData();

  /**
   * The signed-in student is a real profile from the export — the most recent
   * cohort member with both a skill list and a reachable public profile, so the
   * portal always has genuine data to work with.
   */
  const defaultStudent = useMemo<Alumni>(() => {
    const pool = data.currentStudents.filter((a) => a.skills.length >= 3 && a.linkedin);
    const ranked = (pool.length ? pool : data.currentStudents.length ? data.currentStudents : data.alumni)
      .slice()
      .sort((a, b) => Number(b.batch || 0) - Number(a.batch || 0) || a.name.localeCompare(b.name));
    return ranked[0];
  }, [data]);

  const buildStudent = useMemo(
    () =>
      (profile: Alumni): User => ({
        id: profile.id,
        email: profile.linkedin ? `linkedin.com/in/${profile.linkedin}` : 'profile@linksi.edu',
        name: profile.name,
        initials: profile.initials,
        role: 'student',
        title: profile.title || (profile.batch ? `Batch of ${profile.batch}` : 'Student'),
        profile,
      }),
    []
  );

  const buildStaff = useMemo(
    () =>
      (role: Exclude<UserRole, 'student'>): User => {
        const s = STAFF[role];
        return {
          id: `${role}-session`,
          email: s.email,
          name: s.name,
          initials: initialsOf(s.name),
          role,
          title: s.title,
        };
      },
    []
  );

  /**
   * Restore synchronously on first render. Doing this in an effect instead
   * would paint the login screen for a frame on every reload.
   */
  const [user, setUser] = useState<User | null>(() => {
    if (typeof localStorage === 'undefined') return null;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return null;
      const { role, profileId } = JSON.parse(stored) as { role: UserRole; profileId?: string };
      if (role === 'student') {
        const p = data.alumni.find((a) => a.id === profileId) || defaultStudent;
        return p ? buildStudent(p) : null;
      }
      if (role === 'tpo' || role === 'hod') return buildStaff(role);
      return null;
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  const persist = (u: User) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ role: u.role, profileId: u.profile?.id }));
    } catch {
      /* private mode — session simply won't persist */
    }
  };

  const login: AuthContextValue['login'] = async (role) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 240));
    const next = role === 'student' ? buildStudent(defaultStudent) : buildStaff(role);
    setUser(next);
    persist(next);
    setLoading(false);
    return true;
  };

  const switchProfile: AuthContextValue['switchProfile'] = (profileId) => {
    const p = data.alumni.find((a) => a.id === profileId);
    if (!p) return;
    const next = buildStudent(p);
    setUser(next);
    persist(next);
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      role: user?.role ?? 'student',
      login,
      logout,
      switchProfile,
      isAuthenticated: Boolean(user),
      loading,
      defaultStudent,
    }),
    [user, loading, defaultStudent]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
