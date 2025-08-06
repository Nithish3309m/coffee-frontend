import { useEffect, useState } from 'react';
import axios from 'axios';
import AdminLayout from '../admin/adminlayout';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalUsers: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/admin/stats`);
        setStats(res.data);
      } catch (err) {
        console.error('Failed to fetch dashboard stats', err);
      }
    };

    fetchStats();
  }, []);

  return (
    <AdminLayout>
      <h2>Admin Dashboard</h2>
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <div style={{ flex: 1, padding: '20px', background: '#eee', borderRadius: '8px' }}>
          <h4>Total Orders</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.totalOrders}</p>
        </div>
        <div style={{ flex: 1, padding: '20px', background: '#eee', borderRadius: '8px' }}>
          <h4>Pending Orders</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.pendingOrders}</p>
        </div>
        <div style={{ flex: 1, padding: '20px', background: '#eee', borderRadius: '8px' }}>
          <h4>Total Users</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{stats.totalUsers}</p>
        </div>
      </div>
    </AdminLayout>
  );
}
