import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { GraduationCap, School, Users as GenderIcon, Calendar, User, Loader2 } from 'lucide-react';

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { API_URL } = useAuth();

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await axios.get(`${API_URL}/v1/teachers`);
        setTeachers(response.data);
      } catch (error) {
        console.error('Error fetching teachers:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, [API_URL]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
      <Loader2 size={40} className="spin" color="var(--primary)" />
    </div>
  );

  return (
    <div style={{ padding: '2rem 0' }}>
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '12px', borderRadius: '12px' }}>
          <GraduationCap size={24} color="#ec4899" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Teacher Records</h1>
          <p style={{ color: 'var(--text-muted)' }}>Detailed list of academic staff and their affiliations</p>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th><User size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Teacher Name</th>
                <th><School size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> University</th>
                <th><GenderIcon size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Gender</th>
                <th><Calendar size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Year Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map(teacher => (
                <tr key={teacher.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{teacher.first_name} {teacher.last_name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{teacher.email}</div>
                  </td>
                  <td>{teacher.university_name}</td>
                  <td>
                    <span className={`badge ${teacher.gender === 'Female' ? 'badge-secondary' : 'badge-primary'}`}>
                      {teacher.gender}
                    </span>
                  </td>
                  <td>{teacher.year_joined}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
                      <span style={{ fontSize: '0.875rem' }}>Active</span>
                    </div>
                  </td>
                </tr>
              ))}
              {teachers.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    No teacher records found in the database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Teachers;
