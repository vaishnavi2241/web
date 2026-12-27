import React, { createContext, useContext, useEffect, useState } from 'react';
import type { UserProfile } from '@/types';

interface AuthContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, name?: string) => void;
  register: (data: Omit<UserProfile, 'id' | 'joinedAt'>) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

const AUTH_STORAGE_KEY = 'propverse_demo_user';

const DEFAULT_DEMO_USER: UserProfile = {
  id: 'user-demo-1',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@propverse.example',
  phone: '+91 98450 00112',
  city: 'Bengaluru',
  role: 'Buyer / Tenant',
  joinedAt: '2026-12-01',
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const login = (email: string, name?: string) => {
    const derivedName =
      name ||
      email
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

    setUser({
      ...DEFAULT_DEMO_USER,
      name: derivedName || DEFAULT_DEMO_USER.name,
      email,
    });
  };

  const register = (data: Omit<UserProfile, 'id' | 'joinedAt'>) => {
    setUser({
      ...data,
      id: `user-${Date.now()}`,
      joinedAt: new Date().toISOString().split('T')[0],
    });
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
