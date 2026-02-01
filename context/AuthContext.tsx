'use client';

import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'admin' | 'staff' | 'student';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: UserRole): boolean => {
    // Mock authentication - in production, this would be a real API call
    if (password === 'password123') {
      const mockUsers: Record<UserRole, User> = {
        admin: {
          id: '1',
          name: 'Admin User',
          email: 'admin@library.com',
          role: 'admin',
        },
        staff: {
          id: '2',
          name: 'Staff Member',
          email: 'staff@library.com',
          role: 'staff',
        },
        student: {
          id: '3',
          name: 'John Student',
          email: 'student@library.com',
          role: 'student',
        },
      };

      setUser(mockUsers[role]);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
