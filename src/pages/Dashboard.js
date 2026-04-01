import React, { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import './Dashboard.css';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Simulate data fetching
    setTimeout(() => {
      setStats({
        totalProducts: 156,
        activeOrders: 23,
        revenue: '$12,450',
        farmers: 45
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card card">
          <h3>Total Products</h3>
          <p className="stat-value">{stats.totalProducts}</p>
        </div>
        <div className="stat-card card">
          <h3>Active Orders</h3>
          <p className="stat-value">{stats.activeOrders}</p>
        </div>
        <div className="stat-card card">
          <h3>Revenue</h3>
          <p className="stat-value">{stats.revenue}</p>
        </div>
        <div className="stat-card card">
          <h3>Partner Farmers</h3>
          <p className="stat-value">{stats.farmers}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
