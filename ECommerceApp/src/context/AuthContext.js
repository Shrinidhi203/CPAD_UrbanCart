import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // Simulated authentication - in production, this calls the backend API
    if (email && password) {
      const mockUser = {
        id: 1,
        email: email,
        firstName: 'John',
        lastName: 'Doe',
        token: 'mock-jwt-token-' + Date.now(),
      };
      setUser(mockUser);
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const register = (firstName, lastName, email, password) => {
    if (firstName && lastName && email && password) {
      const mockUser = {
        id: 2,
        email: email,
        firstName: firstName,
        lastName: lastName,
        token: 'mock-jwt-token-' + Date.now(),
      };
      setUser(mockUser);
      return { success: true };
    }
    return { success: false, error: 'All fields are required' };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
