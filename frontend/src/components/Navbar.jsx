import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, GraduationCap, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="nav-glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'rgba(15, 23, 42, 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '0 2rem',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <Link to="/dashboard" style={{ fontWeight: 800, fontSize: '1.25rem', color: '#fff', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <GraduationCap size={24} color="#6366f1" />
          TMS
        </Link>
        
        <div style={{ display: 'flex', gap: '1.5rem', marginLeft: '2rem' }}>
          <Link to="/dashboard" className="nav-link" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link to="/users" className="nav-link" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Users size={18} /> Users
          </Link>
          <Link to="/teachers" className="nav-link" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <GraduationCap size={18} /> Teachers
          </Link>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          {user?.first_name} {user?.last_name}
        </span>
        <button onClick={handleLogout} style={{ 
          background: 'rgba(239, 68, 68, 0.1)', 
          color: '#ef4444',
          padding: '8px 12px',
          fontSize: '0.875rem'
        }}>
          <LogOut size={16} /> Logout
        </button>
      </div>

      <style>{`
        .nav-link {
          color: var(--text-muted);
          font-weight: 500;
          font-size: 0.9375rem;
        }
        .nav-link:hover {
          color: #fff;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
