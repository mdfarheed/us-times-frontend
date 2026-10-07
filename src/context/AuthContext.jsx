'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authService } from '@/services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = checking, false = signed out
  useEffect(() => { authService.me().then(setUser).catch(() => setUser(false)); }, []);
  const login = useCallback(async (email, password) => { const u = await authService.login(email, password); setUser(u); return u; }, []);
  const logout = useCallback(async () => { await authService.logout().catch(() => {}); setUser(false); }, []);
  return <AuthContext.Provider value={{ user, setUser, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
