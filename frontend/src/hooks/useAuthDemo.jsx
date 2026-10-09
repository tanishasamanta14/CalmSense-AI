import React, { createContext, useContext, useState } from 'react';
import { mockUser } from '../data/mockUser';

const AuthDemoContext = createContext(null);

export function AuthDemoProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(mockUser);
  const [isDemoAuthenticated, setIsDemoAuthenticated] = useState(true);

  const loginDemo = (email) => {
    setCurrentUser({
      ...mockUser,
      email: email || mockUser.email,
    });
    setIsDemoAuthenticated(true);
  };

  const logoutDemo = () => {
    setIsDemoAuthenticated(false);
  };

  return (
    <AuthDemoContext.Provider
      value={{
        currentUser,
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
