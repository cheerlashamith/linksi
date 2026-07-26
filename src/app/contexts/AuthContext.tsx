import React, { createContext, useContext, useMemo, useState } from 'react';
import { alumni, currentStudents, networkSummary } from '../data/linkedin';
import type { Alumni } from '../data/linkedin';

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
  login: (role: UserRole, email?: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  /** Students can browse the portal as any profile in the export. */
  switchProfile: (profileId: string) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

const STORAGE_KEY = 'linksi.session.v2';

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('') || '?';

/**
 * The signed-in student is a real profile from the LinkedIn export — chosen
 * deterministically as the most recent cohort member who has both a skill list
 * and a reachable public profile, so the portal always has genuine data to work
 * with. Nothing about them is invented.
 */
export const defaultStudent: Alumni =
  currentStudents
    .filter((a) => a.skills.length >= 3 && a.linkedin)
    .sort((a, b) => Number(b.batch || 0) - Number(a.batch || 0) || a.name.localeCompare(b.name))[0] ||
  currentStudents[0] ||
  alumni[0];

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

const buildStudent = (profile: Alumni): User => ({
  id: profile.id,
  email: profile.linkedin ? `linkedin.com/in/${profile.linkedin}` : 'profile@linksi.edu',
  name: profile.name,
  initials: profile.initials,
  role: 'student',
  title: profile.title || (profile.batch ? `Batch of ${profile.batch}` : 'Student'),
  profile,
});

const buildStaff = (role: Exclude<UserRole, 'student'>): User => {
  const s = STAFF[role];
  return {
    id: `${role}-session`,
    email: s.email,
    name: s.name,
    initials: initialsOf(s.name),
    role,
    title: s.title,
  };
};

/**
 * Restore synchronously during the first render. Doing this in an effect
 * instead would paint the login screen for a frame on every reload.
 */
const restore = (): User | null => {
  if (typeof localStorage === 'undefined') return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const { role, profileId } = JSON.parse(stored) as { role: UserRole; profileId?: string };
    if (role === 'student') {
      return buildStudent(alumni.find((a) => a.id === profileId) || defaultStudent);
    }
    if (role === 'tpo' || role === 'hod') return buildStaff(role);
    return null;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(restore);
  const [loading, setLoading] = useState(false);

  const persist = (u: User) => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ role: u.role, profileId: u.profile?.id })
    );
  };

  const login: AuthContextValue['login'] = async (role) => {
    setLoading(true);
    // brief pause so the CTA's loading state is perceivable
    await new Promise((r) => setTimeout(r, 260));
    const next = role === 'student' ? buildStudent(defaultStudent) : buildStaff(role);
    setUser(next);
    persist(next);
    setLoading(false);
    return true;
  };

  const switchProfile: AuthContextValue['switchProfile'] = (profileId) => {
    const p = alumni.find((a) => a.id === profileId);
    if (!p) return;
    const next = buildStudent(p);
    setUser(next);
    persist(next);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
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
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { networkSummary };
