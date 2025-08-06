import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/authcontext';
import { useContext } from 'react';

export default function Logout() {
  const navigate = useNavigate();
  const [showMessage, setShowMessage] = useState(true);
   const { logout } = useContext(AuthContext);

  useEffect(() => {
    // Clear user data
   
    logout();

    // Show message for 2 seconds, then redirect
    const timer = setTimeout(() => {
      setShowMessage(false);
      navigate('/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    showMessage && (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <h3>You have been logged out successfully.</h3>
      </div>
    )
  );
}
