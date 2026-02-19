import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function PostJobModal({ onClose, onSuccess, editJob }) {
  const { user } = useAuth();
  const [form, setForm] = useState(editJob || {
    title: '', location: '', type: 'Full-time', salary: '',
    description: '', requirements: '', skills: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        requirements: form.requirements ? form.requirements.split('\n').filter(r => r.trim()) : [],
        skills: form.skills ? form.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      };
      if (editJob) {
        await axios.put(`/api/jobs/${editJob._id}`, payload);
      } else {
        await axios.post('/api/jobs', payload);
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
        <h2>{editJob ? 'Edit Job' : 'Post New Job'}</h2>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Job Title *</label>
            <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. Senior React Developer" required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Location *</label>
              <input value={form.location} onChange={e => setForm({...form, location: e.target.value})} placeholder="e.g. New York, Remote" required />
            </div>
            <div className="form-group">
              <label>Job Type *</label>
              <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                <option>Full-time</option><option>Part-time</option>
                <option>Contract</option><option>Remote</option><option>Internship</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Salary Range (optional)</label>
            <input value={form.salary} onChange={e => setForm({...form, salary: e.target.value})} placeholder="e.g. $80,000 - $100,000" />
          </div>
          <div className="form-group">
            <label>Job Description *</label>
            <textarea rows="4" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Describe the role, responsibilities..." required />
          </div>
          <div className="form-group">
            <label>Requirements (one per line)</label>
            <textarea rows="3" value={form.requirements} onChange={e => setForm({...form, requirements: e.target.value})} placeholder="Bachelor's degree in CS&#10;3+ years experience&#10;Strong communication skills" />
          </div>
          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input value={form.skills} onChange={e => setForm({...form, skills: e.target.value})} placeholder="React, Node.js, MongoDB, AWS" />
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : editJob ? 'Update Job' : 'Post Job'}</button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EmployerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [tab, setTab] = useState('jobs');

  useEffect(() => {
    if (!user || user.role !== 'employer') { navigate('/login'); return; }
    fetchJobs();
  }, [user]);

  const fetchJobs = () => {
    axios.get('/api/jobs/my')
      .then(res => setJobs(res.data))
      .finally(() => setLoading(false));
  };

  const deleteJob = async (id) => {
    if (!window.confirm('Delete this job posting?')) return;
    await axios.delete(`/api/jobs/${id}`);
    fetchJobs();
  };

  const viewApplications = async (job) => {
    setSelectedJob(job);
    setTab('applications');
    const res = await axios.get(`/api/applications/job/${job._id}`);
    setApplications(res.data);
  };

  const updateStatus = async (appId, status) => {
    await axios.put(`/api/applications/${appId}/status`, { status });
    setApplications(apps => apps.map(a => a._id === appId ? { ...a, status } : a));
  };

  const statusColors = {
    Pending: '#f59e0b', Reviewed: '#3b82f6', Shortlisted: '#8b5cf6',
    Rejected: '#ef4444', Hired: '#10b981'
  };

  return (
    <div className="page container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="section-title" style={{ margin: 0 }}>Employer Dashboard</h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Welcome, {user?.name} 👋</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditJob(null); setShowModal(true); }}>
          + Post New Job
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card"><div className="number">{jobs.length}</div><div className="label">Jobs Posted</div></div>
        <div className="stat-card"><div className="number">{jobs.reduce((a, j) => a + (j.applicationsCount || 0), 0)}</div><div className="label">Total Applications</div></div>
        <div className="stat-card"><div className="number">{jobs.filter(j => j.isActive).length}</div><div className="label">Active Jobs</div></div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <button onClick={() => setTab('jobs')} className={`btn ${tab === 'jobs' ? 'btn-primary' : 'btn-secondary'}`}>My Jobs</button>
        {selectedJob && <button onClick={() => setTab('applications')} className={`btn ${tab === 'applications' ? 'btn-primary' : 'btn-secondary'}`}>Applications for: {selectedJob.title}</button>}
      </div>

      {tab === 'jobs' && (
        loading ? <div className="spinner"></div> :
        jobs.length === 0 ? (
          <div className="empty-state">
            <h3>No jobs posted yet</h3>
            <p>Click "Post New Job" to get started</p>
          </div>
        ) : (
          jobs.map(job => (
            <div key={job._id} className="card" style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <div style={{ fontWeight: '600', fontSize: '1rem' }}>{job.title}</div>
                <div style={{ color: '#64748b', fontSize: '0.85rem' }}>
                  {job.location} • {job.type} • {job.applicationsCount || 0} applications
                </div>
                <div style={{ marginTop: '0.3rem' }}>
                  <span className={`badge ${job.isActive ? 'badge-green' : 'badge-gray'}`}>{job.isActive ? 'Active' : 'Closed'}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button className="btn btn-secondary btn-sm" onClick={() => viewApplications(job)}>View Applications</button>
                <button className="btn btn-secondary btn-sm" onClick={() => { setEditJob({ ...job, requirements: job.requirements?.join('\n'), skills: job.skills?.join(', ') }); setShowModal(true); }}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteJob(job._id)}>Delete</button>
              </div>
            </div>
          ))
        )
      )}

      {tab === 'applications' && (
        <div>
          {applications.length === 0 ? (
            <div className="empty-state"><h3>No applications yet</h3></div>
          ) : (
            applications.map(app => (
              <div key={app._id} className="card" style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <strong>{app.candidate?.name}</strong>
                    <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{app.candidate?.email}</div>
                    {app.candidate?.skills?.length > 0 && (
                      <div style={{ marginTop: '0.5rem' }}>
                        {app.candidate.skills.map(s => <span key={s} className="badge" style={{ marginRight: '4px' }}>{s}</span>)}
                      </div>
                    )}
                    {app.coverLetter && <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#374151' }}>{app.coverLetter.substring(0, 200)}...</p>}
                    {app.resume && <a href={`/uploads/${app.resume}`} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ marginTop: '0.5rem', display: 'inline-flex' }}>📎 View Resume</a>}
                  </div>
                  <div>
                    <span style={{ display: 'inline-block', padding: '0.3rem 0.7rem', borderRadius: '20px', background: statusColors[app.status] + '20', color: statusColors[app.status], fontWeight: '600', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                      {app.status}
                    </span>
                    <select
                      value={app.status}
                      onChange={e => updateStatus(app._id, e.target.value)}
                      style={{ display: 'block', padding: '0.5rem', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontFamily: 'inherit', cursor: 'pointer' }}
                    >
                      {['Pending', 'Reviewed', 'Shortlisted', 'Rejected', 'Hired'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {showModal && (
        <PostJobModal
          editJob={editJob}
          onClose={() => setShowModal(false)}
          onSuccess={() => { setShowModal(false); fetchJobs(); }}
        />
      )}
    </div>
  );
}

export default EmployerDashboard;
