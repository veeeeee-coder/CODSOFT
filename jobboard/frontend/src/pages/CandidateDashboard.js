import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function CandidateDashboard() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('applications');
  const [profile, setProfile] = useState({ name: '', bio: '', skills: '' });
  const [profileMsg, setProfileMsg] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'candidate') { navigate('/login'); return; }
    setProfile({ name: user.name, bio: user.bio || '', skills: user.skills?.join(', ') || '' });
    fetchApplications();
  }, [user]);

  const fetchApplications = () => {
    axios.get('/api/applications/my')
      .then(res => setApplications(res.data))
      .finally(() => setLoading(false));
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await axios.put('/api/users/profile', {
        name: profile.name,
        bio: profile.bio,
        skills: profile.skills.split(',').map(s => s.trim()).filter(Boolean),
      });
      login({ ...user, ...res.data });
      setProfileMsg('✅ Profile updated successfully!');
    } catch (err) {
      setProfileMsg('❌ Failed to update profile');
    } finally {
      setSaving(false);
      setTimeout(() => setProfileMsg(''), 3000);
    }
  };

  const statusColors = {
    Pending: { bg: '#fffbeb', color: '#d97706' },
    Reviewed: { bg: '#eff6ff', color: '#2563eb' },
    Shortlisted: { bg: '#f5f3ff', color: '#7c3aed' },
    Rejected: { bg: '#fef2f2', color: '#dc2626' },
    Hired: { bg: '#ecfdf5', color: '#059669' },
  };

  return (
    <div className="page container">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 className="section-title" style={{ margin: 0 }}>Candidate Dashboard</h1>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Welcome back, {user?.name} 👋</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card"><div className="number">{applications.length}</div><div className="label">Applications Sent</div></div>
        <div className="stat-card"><div className="number">{applications.filter(a => a.status === 'Shortlisted').length}</div><div className="label">Shortlisted</div></div>
        <div className="stat-card"><div className="number">{applications.filter(a => a.status === 'Hired').length}</div><div className="label">Offers Received</div></div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <button onClick={() => setTab('applications')} className={`btn ${tab === 'applications' ? 'btn-primary' : 'btn-secondary'}`}>My Applications</button>
        <button onClick={() => setTab('profile')} className={`btn ${tab === 'profile' ? 'btn-primary' : 'btn-secondary'}`}>My Profile</button>
      </div>

      {tab === 'applications' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: '#64748b', fontSize: '0.9rem' }}>{applications.length} applications</span>
            <Link to="/jobs" className="btn btn-primary btn-sm">Browse More Jobs</Link>
          </div>
          {loading ? <div className="spinner"></div> :
           applications.length === 0 ? (
            <div className="empty-state">
              <h3>No applications yet</h3>
              <p>Start applying to jobs to see them here</p>
              <Link to="/jobs" className="btn btn-primary" style={{ marginTop: '1rem' }}>Find Jobs</Link>
            </div>
          ) : (
            applications.map(app => (
              <div key={app._id} className="card" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <div style={{ fontWeight: '600' }}>{app.job?.title || 'Job Deleted'}</div>
                  <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{app.job?.company} • {app.job?.location}</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '0.3rem' }}>Applied {new Date(app.createdAt).toLocaleDateString()}</div>
                </div>
                <div>
                  <span style={{
                    padding: '0.4rem 1rem', borderRadius: '20px', fontWeight: '600', fontSize: '0.85rem',
                    background: statusColors[app.status]?.bg || '#f1f5f9',
                    color: statusColors[app.status]?.color || '#64748b',
                  }}>
                    {app.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'profile' && (
        <div style={{ maxWidth: '600px' }}>
          <div className="card">
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Edit Profile</h2>
            {profileMsg && <div className={`alert ${profileMsg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{profileMsg}</div>}
            <form onSubmit={saveProfile}>
              <div className="form-group">
                <label>Full Name</label>
                <input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input value={user?.email} disabled style={{ background: '#f1f5f9', color: '#94a3b8' }} />
              </div>
              <div className="form-group">
                <label>Bio</label>
                <textarea rows="3" value={profile.bio} onChange={e => setProfile({...profile, bio: e.target.value})} placeholder="Tell employers about yourself..." />
              </div>
              <div className="form-group">
                <label>Skills (comma separated)</label>
                <input value={profile.skills} onChange={e => setProfile({...profile, skills: e.target.value})} placeholder="React, Node.js, Python, SQL" />
              </div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Save Profile'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CandidateDashboard;
