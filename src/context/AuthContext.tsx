import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { AuthUser } from '../types';
import { signIn as apiSignIn, signUp as apiSignUp, setAuthToken } from '../lib/api';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  signup: (
    email: string,
    firstname: string,
    lastname: string,
    password: string
  ) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY_TOKEN = 'vibecode_token';
const STORAGE_KEY_USER = 'vibecode_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem(STORAGE_KEY_TOKEN);
      const storedUser = localStorage.getItem(STORAGE_KEY_USER);

      if (storedToken && storedUser) {
        const parsed = JSON.parse(storedUser) as AuthUser;
        parsed.token = storedToken;
        setUser(parsed);
        setAuthToken(storedToken);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY_TOKEN);
      localStorage.removeItem(STORAGE_KEY_USER);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const data = await apiSignIn(email, password);

      if (data.token) {
        // Store token
        localStorage.setItem(STORAGE_KEY_TOKEN, data.token);
        setAuthToken(data.token);

        // Try to retrieve stored user info, otherwise use email
        const storedUser = localStorage.getItem(STORAGE_KEY_USER);
        let userInfo: AuthUser;

        if (storedUser) {
          const parsed = JSON.parse(storedUser);
          userInfo = { ...parsed, token: data.token, email };
        } else {
          userInfo = {
            firstname: email.split('@')[0],
            lastname: '',
            email,
            token: data.token,
          };
        }

        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(userInfo));
        setUser(userInfo);

        return { success: true, message: data.message };
      }

      return { success: false, message: data.message || 'Login failed' };
    } catch {
      return { success: false, message: 'Network error. Please try again.' };
    }
  }, []);

  const signup = useCallback(
    async (email: string, firstname: string, lastname: string, password: string) => {
      try {
        const data = await apiSignUp({ email, firstname, lastname, password });

        if (data.message === 'you are signed up as an user') {
          // Store user info for name display
          const userInfo = { firstname, lastname, email, token: '' };
          localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(userInfo));

          // Auto sign-in after successful signup
          const loginResult = await login(email, password);
          return loginResult;
        }

        return { success: false, message: data.message || 'Signup failed' };
      } catch {
        return { success: false, message: 'Network error. Please try again.' };
      }
    },
    [login]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY_TOKEN);
    localStorage.removeItem(STORAGE_KEY_USER);
    setAuthToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
