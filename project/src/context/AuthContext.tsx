import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, name: string, role: 'admin' | 'client') => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: Array<User & { password: string }> = [
  {
    id: '1',
    email: 'admin@lms.com',
    name: 'Admin User',
    role: 'admin',
    password: 'admin123'
  },
  {
    id: '2',
    email: 'client@lms.com',
    name: 'John Doe',
    role: 'client',
    password: 'client123'
  }
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('lms_user');
    const savedUsers = localStorage.getItem('lms_users');
    
    if (!savedUsers) {
      localStorage.setItem('lms_users', JSON.stringify(mockUsers.map(({ password, ...user }) => user)));
    }
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('lms_user', JSON.stringify(userWithoutPassword));
      return { success: true };
    }
    
    return { success: false, error: 'Invalid email or password' };
  };

  const register = async (email: string, password: string, name: string, role: 'admin' | 'client'): Promise<{ success: boolean; error?: string }> => {
    const existingUser = mockUsers.find(u => u.email === email);
    
    if (existingUser) {
      return { success: false, error: 'User already exists' };
    }

    const newUser: User & { password: string } = {
      id: Date.now().toString(),
      email,
      name,
      role,
      password
    };

    mockUsers.push(newUser);
    const { password: _, ...userWithoutPassword } = newUser;
    
    // Update users list in localStorage
    const users = JSON.parse(localStorage.getItem('lms_users') || '[]');
    users.push(userWithoutPassword);
    localStorage.setItem('lms_users', JSON.stringify(users));
    
    setUser(userWithoutPassword);
    localStorage.setItem('lms_user', JSON.stringify(userWithoutPassword));
    
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lms_user');
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};