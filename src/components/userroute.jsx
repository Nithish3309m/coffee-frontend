// components/UserRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const UserRoute = ({ children }) => {
  const token = localStorage.getItem('token');

  if (!token) return <Navigate to="/login" />;

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    // Check if expired
    if (decoded.exp < currentTime) {
      localStorage.removeItem('token'); // Optional: clean up expired token
      return <Navigate to="/login" />;
    }

    if (decoded.role !== 'user') {
      return <Navigate to="/" />;
    }

    return children;
  } catch (err) {
    return <Navigate to="/login" />;
  }
};

export default UserRoute;
