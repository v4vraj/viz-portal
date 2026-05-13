'use client';

import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password, lob) => {
    // Mock authentication - in real app, this would call an API
    const isManager = email.includes('manager');
    const mockUser = {
      id: Math.random().toString(),
      email,
      name: email.split('@')[0],
      role: isManager ? 'LOB_MANAGER' : 'END_USER',
      lobs: isManager ? ['BHPS', 'APPS', '4 PICS', 'End Consumer Data'] : [lob],
      selectedLob: lob,
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const selectLob = (lob) => {
    if (user && user.lobs.includes(lob)) {
      setUser({ ...user, selectedLob: lob });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, selectLob }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
