import React, { createContext, useContext, useState } from 'react';
import { mockUser } from '../data/mockUser';

const AuthDemoContext = createContext(null);

export function AuthDemoProvider({ children }) {
  // Check localStorage for saved auth state. Defaults to false so unauthenticated users cannot enter.
  const [isDemoAuthenticated, setIsDemoAuthenticated] = useState(() => {
    return localStorage.getItem('calmsense_auth') === 'true';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('calmsense_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return mockUser;
      }
    }
    return localStorage.getItem('calmsense_auth') === 'true' ? mockUser : null;
  });

  const loginDemo = (email, name) => {
    const user = {
      ...mockUser,
      email: email || mockUser.email,
      name: name || mockUser.name,
    };
    setCurrentUser(user);
    setIsDemoAuthenticated(true);
    localStorage.setItem('calmsense_auth', 'true');
    localStorage.setItem('calmsense_user', JSON.stringify(user));
  };

  const logoutDemo = () => {
    setIsDemoAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('calmsense_auth');
    localStorage.removeItem('calmsense_user');
  };

  return (
    <AuthDemoContext.Provider
      value={{
        currentUser: currentUser || mockUser,
        isDemoAuthenticated,
        loginDemo,
        logoutDemo,
        isPhase1Demo: true,
      }}
    >
      {children}
    </AuthDemoContext.Provider>
  );
}

export function useAuthDemo() {
  const context = useContext(AuthDemoContext);
  if (!context) {
    throw new Error('useAuthDemo must be used within an AuthDemoProvider');
  }
  return context;
}
