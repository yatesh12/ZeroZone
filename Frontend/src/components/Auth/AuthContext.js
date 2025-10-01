import React, { createContext, useState, useEffect } from 'react';
import { useAuth0 } from 'react-native-auth0';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { authorize, clearSession, user, getCredentials } = useAuth0();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check session or credentials on app load
    (async () => {
      try {
        const credentials = await getCredentials();
        setIsAuthenticated(!!credentials.accessToken);
      } catch (err) {
        console.error("Error fetching credentials", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async () => {
    try {
      await authorize();
      setIsAuthenticated(true);
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  const logout = async () => {
    try {
      await clearSession();
      setIsAuthenticated(false);
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, loading, user }}>
      {children}
    </AuthContext.Provider>
  );
};
