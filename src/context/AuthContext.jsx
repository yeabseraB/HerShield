import { createContext, useCallback, useContext, useMemo, useState } from 'react';

// Frontend-only mock auth for local demonstration.
// Backend authorization MUST enforce real permissions; this context
// is a usability layer only and stores no sensitive data.

const AuthContext = createContext(null);
const STORAGE_KEY = 'tila.demo-session';

export const ROLES = {
  ADMIN: 'Administrator',
  COORDINATOR: 'Organization Coordinator',
  PROVIDER: 'Service Provider',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((email) => {
    // Demo: any credentials sign in as an administrator.
    const demoUser = {
      name: 'Demo Administrator',
      email: email || 'admin@tila.demo',
      role: ROLES.ADMIN,
      org: 'TILA Coordination',
    };
    setUser(demoUser);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(demoUser));
    } catch {
      /* storage unavailable */
    }
    return demoUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const hasRole = useCallback(
    (...roles) => !user || roles.includes(user.role),
    [user]
  );

  const value = useMemo(
    () => ({ user, login, logout, hasRole, roles: ROLES }),
    [user, login, logout, hasRole]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
