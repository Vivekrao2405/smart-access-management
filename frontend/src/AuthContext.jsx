import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('sams_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (username, password) => {
    // Mock login logic
    if (username === 'admin' && password === 'admin') {
      const adminUser = { id: 1, name: 'Admin', role: 'admin', username };
      setUser(adminUser);
      localStorage.setItem('sams_user', JSON.stringify(adminUser));
      return true;
    } else if (username === 'user' && password === 'user') {
      const regularUser = { id: 2, name: 'Employee User', role: 'user', username };
      setUser(regularUser);
      localStorage.setItem('sams_user', JSON.stringify(regularUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sams_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
