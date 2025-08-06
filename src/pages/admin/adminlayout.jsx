import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin');
  };

  const linkStyle = (path) => ({
    color: location.pathname === path ? '#ffc107' : 'white',
    textDecoration: 'none',
    marginBottom: '15px',
    fontWeight: location.pathname === path ? 'bold' : 'normal',
    display: 'block' // 🔥 this ensures links behave like block elements (stacked vertically)
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{
        width: '220px',
        backgroundColor: '#343a40',
        color: 'white',
        padding: '20px 15px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}>
        {/* Nav Links Container */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ marginBottom: '30px' }}>Admin Panel</h4>

          <Link to="/admin/dashboard" style={linkStyle('/admin/dashboard')}>
            Dashboard
          </Link>
          <Link to="/admin/products" style={linkStyle('/admin/products')}>
            Products
          </Link>
          <Link to="/admin/orders" style={linkStyle('/admin/orders')}>
            Orders
          </Link>
          <Link to="/admin/customers" style={linkStyle('/admin/customers')}>
            Customers
          </Link>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '30px', backgroundColor: '#f8f9fa' }}>
        {children}
      </div>
    </div>
  );
}
