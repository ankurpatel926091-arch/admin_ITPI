import React, { createContext, useContext, useState, useEffect } from 'react';
import { ADMIN_USER } from '../data/adminMockData';

const DEFAULT_USER = ADMIN_USER || {
  name: 'TPr. Pushpendra Kumar',
  role: 'Organizing Secretary & Super Admin',
  email: 'admin.sports27@itpi.org.in',
  badge: 'Secretariat Admin'
};

const AdminAuthContext = createContext();

export function AdminAuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('itpi_admin_user');
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch (e) {
      return DEFAULT_USER;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      return localStorage.getItem('itpi_admin_auth') === 'true';
    } catch (e) {
      return true;
    }
  });

  const login = (email, password) => {
    // Demo authentication check
    if (email && password) {
      setIsAuthenticated(true);
      localStorage.setItem('itpi_admin_auth', 'true');
      localStorage.setItem('itpi_admin_user', JSON.stringify(DEFAULT_USER));
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials. Please provide email and password.' };
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('itpi_admin_auth');
  };

  return (
    <AdminAuthContext.Provider value={{ currentUser, isAuthenticated, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
