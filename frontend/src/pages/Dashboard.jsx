import React from 'react';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, icon: Icon, color, to }) => (
  <Link to={to} className="card" style={{ 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '1rem',
    flex: 1,
    textDecoration: 'none',
    transition: 'transform 0.3s ease'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div style={{ background: `${color}20`, padding: '12px', borderRadius: '12px' }}>
        <Icon size={24} color={color} />
      </div>
      <ArrowRight size={20} color="var(--text-muted)" />
    </div>
    <div>
      <h3 style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: 500 }}>{title}</h3>
      <p style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '0.25rem' }}>Manage Data</p>
    </div>
  </Link>
);

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div style={{ padding: '2rem 0' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Hello, <span style={{ color: 'var(--primary)' }}>{user?.first_name}</span>!
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>Welcome to your teacher management command center.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <StatCard 
          title="User Directory" 
          icon={Users} 
          color="#6366f1" 
          to="/users"
        />
        <StatCard 
          title="Teacher Records" 
          icon={GraduationCap} 
          color="#ec4899" 
          to="/teachers"
        />
      </div>

      <div className="card" style={{ marginTop: '3rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Quick Actions</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Jump straight to the data you need to manage or review.</p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/teachers" style={{ 
            background: 'var(--text-main)', 
            color: 'var(--bg-dark)', 
            padding: '10px 20px', 
            borderRadius: '8px', 
            fontWeight: 600,
            fontSize: '0.875rem'
          }}>
            View All Teachers
          </Link>
          <Link to="/users" style={{ 
            border: '1px solid var(--border)', 
            color: 'var(--text-main)', 
            padding: '10px 20px', 
            borderRadius: '8px', 
            fontWeight: 600,
            fontSize: '0.875rem'
          }}>
            View Users
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
