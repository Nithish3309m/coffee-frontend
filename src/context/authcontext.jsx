import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isTokenValid = (token) => {
    try {
      const decoded = jwtDecode(token);
      return decoded.exp * 1000 > Date.now();
    } catch (err) {
      return false;
    }
  };

  const login = (token) => {
    localStorage.setItem('token', token);
    setIsLoggedIn(true);
    fetchUserProfile();
  };

  const logout = () => {
    localStorage.removeItem('token');

    setIsLoggedIn(false);
    setUser(null);

  };

  const fetchUserProfile = async () => {
    const token = localStorage.getItem('token');
    if (!token || !isTokenValid(token)) {
      logout();
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        setUser(res.data.user);
        setIsLoggedIn(true);
      } else {
        logout();
      }
    } catch (err) {
      console.error('AuthContext: Error fetching user', err);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();

    // Periodic check every 60 seconds
    const interval = setInterval(() => {
      const token = localStorage.getItem('token');
      if (!token || !isTokenValid(token)) {
        logout();
      }
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        login,
        logout,
        user,
        setUser,
        fetchUserProfile,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
