import { createContext, useContext, useState, useCallback } from 'react';
import * as authApi from '../api/auth';
import { extractErrorMessage } from '../utils/errors';

const AuthContext = createContext(null);

function loadStoredUser() {
  const raw = localStorage.getItem('rs_user');
  return raw ? JSON.parse(raw) : null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const persist = (authResponse) => {
    const u = {
      userId: authResponse.userId,
      email: authResponse.email,
      firstName: authResponse.firstName,
      role: authResponse.role
    };
    localStorage.setItem('rs_token', authResponse.accessToken);
    localStorage.setItem('rs_user', JSON.stringify(u));
    setUser(u);
    return u;
  };

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.login({ email, password });
      return persist(res);
    } catch (e) {
      const msg = extractErrorMessage(e, 'Could not sign in. Check your email and password.');
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.register(payload);
      return persist(res);
    } catch (e) {
      const msg = extractErrorMessage(e, 'Could not create your account. Try a different email.');
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('rs_token');
    localStorage.removeItem('rs_user');
    localStorage.removeItem('rs_driver_registered');
    setUser(null);
  }, []);

  const value = { user, isAuthenticated: !!user, isDriver: user?.role === 'DRIVER', isRider: user?.role === 'RIDER', loading, error, login, register, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
