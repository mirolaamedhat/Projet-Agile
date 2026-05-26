import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { initialUsers } from '../data/users';

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string, password: string) => { success: boolean; message?: string };
  register: (email: string, name: string, password: string) => { success: boolean; message?: string };
  addUser: (email: string, name: string, role: 'admin' | 'user') => { success: boolean; message?: string };
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper to simulate a database in localStorage
const getDB = (): User[] => {
  const db = localStorage.getItem('user_db');
  if (!db) {
    localStorage.setItem('user_db', JSON.stringify(initialUsers));
    return initialUsers;
  }
  return JSON.parse(db);
};

const saveDB = (users: User[]) => {
  localStorage.setItem('user_db', JSON.stringify(users));
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(getDB);
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('current_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    saveDB(users);
  }, [users]);

  const login = (email: string, password: string) => {
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword as User);
      localStorage.setItem('current_user', JSON.stringify(userWithoutPassword));
      return { success: true };
    }
    return { success: false, message: 'Email ou mot de passe incorrect' };
  };

  const register = (email: string, name: string, password: string) => {
    if (users.some(u => u.email === email)) {
      return { success: false, message: 'Cet email est déjà utilisé' };
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      password,
      role: 'user'
    };

    setUsers(prev => [...prev, newUser]);
    
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword as User);
    localStorage.setItem('current_user', JSON.stringify(userWithoutPassword));
    return { success: true };
  };

  const addUser = (email: string, name: string, role: 'admin' | 'user') => {
    if (users.some(u => u.email === email)) {
      return { success: false, message: 'Cet email est déjà utilisé' };
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      password: 'password123', // Default password for new registrations by admin
      role
    };

    setUsers(prev => [...prev, newUser]);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('current_user');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      users,
      login, 
      register, 
      addUser,
      logout, 
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin'
    }}>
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
