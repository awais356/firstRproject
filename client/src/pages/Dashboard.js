import React, { useState, useEffect } from 'react';
import { FiUsers, FiUserCheck, FiUser, FiShare2 } from 'react-icons/fi';
import { getDashboardStats } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (!stats) {
    return <div className="error">Failed to load dashboard data</div>;
  }

  const { overview, recent } = stats;

  const statCards = [
    { 
      label: 'Total Clients', 
      value: overview.totalClients, 
      active: overview.activeClients,
      icon: FiUsers,
      color: '#3b82f6'
    },
    { 
      label: 'Total Volunteers', 
      value: overview.totalVolunteers, 
      active: overview.activeVolunteers,
      icon: FiUserCheck,
      color: '#10b981'
    },
    { 
      label: 'Staff Members', 
      value: overview.totalStaff, 
      active: overview.activeStaff,
      icon: FiUser,
      color: '#f59e0b'
    },
    { 
      label: 'Referrals', 
      value: overview.totalReferrals, 
      active: overview.pendingReferrals,
      icon: FiShare2,
      color: '#8b5cf6'
    },
  ];

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      
      <div className="stats-grid">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: `${card.color}20`, color: card.color }}>
                <Icon />
              </div>
              <div className="stat-content">
                <div className="stat-value">{card.value}</div>
                <div className="stat-label">{card.label}</div>
                {card.active !== undefined && (
                  <div className="stat-active">{card.active} active</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section">
          <h3>Recent Clients</h3>
          <div className="recent-list">
            {recent.clients.length > 0 ? (
              recent.clients.map((client) => (
                <div key={client._id} className="recent-item">
                  <div className="recent-item-main">
                    <strong>{client.firstName} {client.lastName}</strong>
                    <span className={`status-badge status-${client.status.toLowerCase()}`}>
                      {client.status}
                    </span>
                  </div>
                  <div className="recent-item-meta">
                    Intake: {new Date(client.intakeDate).toLocaleDateString()}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">No recent clients</div>
            )}
          </div>
        </div>

        <div className="dashboard-section">
          <h3>Recent Referrals</h3>
          <div className="recent-list">
            {recent.referrals.length > 0 ? (
              recent.referrals.map((referral) => (
                <div key={referral._id} className="recent-item">
                  <div className="recent-item-main">
                    <strong>{referral.client.firstName} {referral.client.lastName}</strong>
                    <span className={`status-badge status-${referral.status.toLowerCase()}`}>
                      {referral.status}
                    </span>
                  </div>
                  <div className="recent-item-meta">
                    {referral.referralType} - {new Date(referral.referralDate).toLocaleDateString()}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">No recent referrals</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

