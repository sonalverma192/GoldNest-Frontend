import React, { createContext, useState, useEffect } from 'react';
import { api } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user') || sessionStorage.getItem('user');
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      return null;
    }
  });
  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || sessionStorage.getItem('token');
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!(localStorage.getItem('token') || sessionStorage.getItem('token'));
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token') || sessionStorage.getItem('token');
      const savedUser = localStorage.getItem('user') || sessionStorage.getItem('user');

      if (storedToken && savedUser) {
        try {
          const res = await api.get('/auth/profile');
          if (res.success) {
            setUser(res.data);
            if (localStorage.getItem('token')) {
              localStorage.setItem('user', JSON.stringify(res.data));
            } else {
              sessionStorage.setItem('user', JSON.stringify(res.data));
            }
            setToken(storedToken);
            setIsAuthenticated(true);
          } else {
            logout();
          }
        } catch (error) {
          console.error('Failed to verify profile token on initialize:', error.message);
          logout();
        }
      } else {
        logout();
      }
      setLoading(false);
    };

    initializeAuth();

    // Listen to global 401 auth failures from axios interceptors
    const handleAuthFailure = () => {
      logout();
    };
    window.addEventListener('auth_failure', handleAuthFailure);

    return () => {
      window.removeEventListener('auth_failure', handleAuthFailure);
    };
  }, []);

  const login = async (identifier, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { identifier, password });
      if (res.success && res.data) {
        const { token: userToken, ...userData } = res.data;
        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        setToken(userToken);
        setIsAuthenticated(true);
        setLoading(false);
        return { success: true };
      }
      throw new Error(res.message || 'Login failed');
    } catch (error) {
      setLoading(false);
      return { success: false, message: error.message };
    }
  };

  const register = async (fullName, email, phone, password, role = 'user') => {
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', { fullName, email, phone, password, role });
      if (res.success && res.data) {
        const { token: userToken, ...userData } = res.data;
        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        setToken(userToken);
        setIsAuthenticated(true);
        setLoading(false);
        return { success: true };
      }
      throw new Error(res.message || 'Registration failed');
    } catch (error) {
      setLoading(false);
      return { success: false, message: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
  };

  const updateProfile = async (formData) => {
    try {
      const res = await api.put('/auth/profile', formData, true);
      if (res.success && res.data) {
        const { token: userToken, ...userData } = res.data;
        if (userToken) {
          localStorage.setItem('token', userToken);
          setToken(userToken);
        }
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        setIsAuthenticated(true);
        return { success: true };
      }
      throw new Error(res.message || 'Failed to update profile');
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};
