import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '../types';
import { fetchMe, loginRequest, signupRequest, tokenStore } from '../api';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: 'investor' | 'startup') => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const USER_KEY = 'lbInvestmentsUser';

function readCachedUser(): User | null {
  if (!tokenStore.get()) return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // The cached user avoids a redirect flash on refresh; the token is verified with the API below.
  const [user, setUser] = useState<User | null>(readCachedUser);
  const [loading, setLoading] = useState(false);

  const persist = (u: User) => {
    setUser(u);
    localStorage.setItem(USER_KEY, JSON.stringify(u));
  };

  const clear = () => {
    setUser(null);
    tokenStore.clear();
    localStorage.removeItem(USER_KEY);
  };

  useEffect(() => {
    if (!tokenStore.get()) return;
    fetchMe()
      .then(persist)
      .catch((err: { status?: number }) => {
        // Only drop the session when the server rejects the token, not when it is unreachable.
        if (err.status === 401) clear();
      });
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      persist(await loginRequest(email, password));
    } finally {
      setLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string, role: 'investor' | 'startup') => {
    setLoading(true);
    try {
      persist(await signupRequest(name, email, password, role));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout: clear, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
