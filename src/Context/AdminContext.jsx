import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);

  // Check for existing admin session on mount
  useEffect(() => {
    const adminStatus = localStorage.getItem('afghan_beauty_admin');
    if (adminStatus === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const login = (username, password) => {
    // Simple authentication - in production, use secure authentication
    if (username === 'Sohrab' && password === 'Ihabsd12m') {
      setIsAdmin(true);
      localStorage.setItem('afghan_beauty_admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('afghan_beauty_admin');
  };

  return (
    <AdminContext.Provider value={{ isAdmin, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};

