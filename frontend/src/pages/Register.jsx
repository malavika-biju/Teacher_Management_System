import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { UserPlus, Mail, Lock, User, School, Hash, Users as UsersIcon } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    university_name: '',
    gender: 'Other',
    year_joined: new Date().getFullYear().toString()
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { API_URL } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      // Using the combined API as requested in task #6
      await axios.post(`${API_URL}/v1/teachers`, formData);
      navigate('/login');
    } catch (error) {
      console.error('Registration Error:', error.response?.data);
      const msg = error.response?.data?.messages 
        ? Object.values(error.response.data.messages).join(' ') 
        : (error.response?.data?.message || 'Registration failed. Check network or database.');
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh', padding: '2rem 0' }}>
      <div className="card" style={{ width: '100%', maxWidth: '600px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 800, marginBottom: '0.5rem' }}>Create Teacher Account</h1>
          <p style={{ color: 'var(--text-muted)' }}>Complete the form below to join the system</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '12px', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.875rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="form-group">
              <label htmlFor="first_name">First Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input id="first_name" type="text" placeholder="John" value={formData.first_name} onChange={handleChange} required style={{ paddingLeft: '40px' }} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="last_name">Last Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input id="last_name" type="text" placeholder="Doe" value={formData.last_name} onChange={handleChange} required style={{ paddingLeft: '40px' }} />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input id="email" type="email" placeholder="john.doe@university.com" value={formData.email} onChange={handleChange} required style={{ paddingLeft: '40px' }} />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input id="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required style={{ paddingLeft: '40px' }} />
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '1.5rem 0' }} />

          <div className="form-group">
            <label htmlFor="university_name">University Name</label>
            <div style={{ position: 'relative' }}>
              <School size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input id="university_name" type="text" placeholder="Harvard University" value={formData.university_name} onChange={handleChange} required style={{ paddingLeft: '40px' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="form-group">
              <label htmlFor="gender">Gender</label>
              <div style={{ position: 'relative' }}>
                <UsersIcon size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <select id="gender" value={formData.gender} onChange={handleChange} style={{ width: '100%', background: 'var(--glass-bg)', color: 'var(--text-main)', border: '1px solid var(--border)', padding: '12px 16px 12px 40px', borderRadius: '8px', cursor: 'pointer' }}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="year_joined">Year Joined</label>
              <div style={{ position: 'relative' }}>
                <Hash size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input id="year_joined" type="number" min="1900" max="2099" value={formData.year_joined} onChange={handleChange} required style={{ paddingLeft: '40px' }} />
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} style={{ width: '100%', marginTop: '1.5rem' }}>
            {loading ? 'Creating Account...' : <><UserPlus size={20} /> Register & Join</>}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Already have an account? <Link to="/login" style={{ fontWeight: 600 }}>Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
