import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

function JobDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get(`/api/jobs/${id}`)
      .then(res => setJob(res.data))
      .catch(() => navigate('/jobs'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    setApplying(true);
    try {
      const formData = new FormData();
      formData.append('jobId', id);
      formData.append('coverLetter', coverLetter);
      if (resume) formData.append('resume', resume);

      await axios.post('/api/applications', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage('✅ Application submitted successfully! Check your email for confirmation.');
      setShowApplyModal(false);
    } catch (err) {
      setMessage('❌ ' + (err.response?.data?.message || 'Failed to apply'));
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="spinner"></div>;
  if (!job) return null;

  return (
    <div className="page container">
      {message && (
        <div className={`alert ${message.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>
          {message}
        </div>
      )}

      <button onClick={() => navigate('/jobs')} className="btn btn-secondary btn-sm" style={{ marginBottom: '1.5rem' }}>
        ← Back to Jobs
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
        {/* Main Content */}
        <div>
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h1 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '0.5rem' }}>{job.title}</h1>
                <p style={{ color: '#2563eb', fontWeight: '600', fontSize: '1.1rem' }}>🏢 {job.company}</p>
                <div style={{ display: 'flex', gap: '0.7rem', marginTop: '0.8rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-green">{job.type}</span>
                  <span className="badge badge-gray">📍 {job.location}</span>
                  {job.salary && <span className="badge badge-orange">💰 {job.salary}</span>}
                </div>
              </div>
              {user?.role === 'candidate' && (
                <button className="btn btn-primary btn-lg" onClick={() => setShowApplyModal(true)}>
                  Apply Now
                </button>
              )}
              {!user && (
                <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
                  Login to Apply
                </button>
              )}
            </div>
          </div>

          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Job Description</h2>
            <p style={{ color: '#374151', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>{job.description}</p>
          </div>

          {job.requirements?.length > 0 && (
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Requirements</h2>
              <ul style={{ paddingLeft: '1.2rem', color: '#374151', lineHeight: '2' }}>
                {job.requirements.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          )}

          {job.skills?.length > 0 && (
            <div className="card">
              <h2 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Required Skills</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {job.skills.map((s, i) => <span key={i} className="badge">{s}</span>)}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <div className="card" style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '1rem', fontSize: '0.95rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Job Overview</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div><span style={{ color: '#64748b', fontSize: '0.85rem' }}>Posted</span><br /><strong>{new Date(job.createdAt).toLocaleDateString()}</strong></div>
              <div><span style={{ color: '#64748b', fontSize: '0.85rem' }}>Job Type</span><br /><strong>{job.type}</strong></div>
              <div><span style={{ color: '#64748b', fontSize: '0.85rem' }}>Location</span><br /><strong>{job.location}</strong></div>
              {job.salary && <div><span style={{ color: '#64748b', fontSize: '0.85rem' }}>Salary</span><br /><strong>{job.salary}</strong></div>}
              <div><span style={{ color: '#64748b', fontSize: '0.85rem' }}>Applications</span><br /><strong>{job.applicationsCount || 0}</strong></div>
            </div>
          </div>

          {job.employer && (
            <div className="card">
              <h3 style={{ fontWeight: '600', marginBottom: '1rem', fontSize: '0.95rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>About the Company</h3>
              <strong>{job.employer.company || job.employer.name}</strong>
              {job.employer.companyDescription && (
                <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.5rem' }}>{job.employer.companyDescription}</p>
              )}
              {job.employer.website && (
                <a href={job.employer.website} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', fontSize: '0.9rem', display: 'block', marginTop: '0.5rem' }}>
                  🌐 Visit Website
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Apply for {job.title}</h2>
            <form onSubmit={handleApply}>
              <div className="form-group">
                <label>Cover Letter</label>
                <textarea
                  rows="5"
                  placeholder="Tell the employer why you're a great fit..."
                  value={coverLetter}
                  onChange={e => setCoverLetter(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Resume (PDF/DOC - Max 5MB)</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={e => setResume(e.target.files[0])}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-primary" disabled={applying}>
                  {applying ? 'Submitting...' : 'Submit Application'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowApplyModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobDetailPage;
