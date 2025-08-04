import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay un usuario logueado al inicializar
    const storedUser = localStorage.getItem('storyai_user');
    const sessionToken = localStorage.getItem('storyai_session_token');
    
    if (storedUser && sessionToken) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setIsAuthenticated(true);
        console.log('✅ Usuario cargado desde localStorage:', userData);
      } catch (error) {
        console.error('❌ Error al parsear datos de usuario:', error);
        localStorage.removeItem('storyai_user');
        localStorage.removeItem('storyai_session_token');
      }
    } else {
      console.log('ℹ️ No hay usuario logueado previamente');
    }
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('storyai_user', JSON.stringify(userData));
    localStorage.setItem('storyai_session_token', token);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('storyai_user');
    localStorage.removeItem('storyai_session_token');
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
