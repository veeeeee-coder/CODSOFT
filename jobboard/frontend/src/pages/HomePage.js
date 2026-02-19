import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function JobCard({ job, onClick }) {
  const typeColors = {
    'Full-time': 'badge-green',
    'Remote': 'badge',
    'Part-time': 'badge-orange',
    'Contract': 'badge-orange',
    'Internship': 'badge-gray',
  };

  return (
    <div className="job-card" onClick={onClick}>
      <div style={{ flex: 1 }}>
        <div className="job-card-title">{job.title}</div>
        <div className="job-card-company">🏢 {job.company}</div>
        <div className="job-card-meta">
          <span className={`badge ${typeColors[job.type] || 'badge-gray'}`}>{job.type}</span>
          <span className="badge badge-gray">📍 {job.location}</span>
          {job.salary && <span className="badge badge-green">💰 {job.salary}</span>}
        </div>
      </div>
      <div style={{ textAlign: 'right', color: '#94a3b8', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
        {new Date(job.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
}

function HomePage() {
  const [search, setSearch] = useState('');
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/jobs')
      .then(res => setFeaturedJobs(res.data.slice(0, 6)))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${search}`);
  };

  const stats = [
    { number: '500+', label: 'Jobs Posted' },
    { number: '200+', label: 'Companies' },
    { number: '1000+', label: 'Candidates' },
    { number: '98%', label: 'Success Rate' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <h1>Find Your <span>Dream Job</span><br />Today</h1>
        <p>Connect with top employers and discover opportunities that match your skills and ambitions.</p>
        <form onSubmit={handleSearch}>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search jobs, companies, skills..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit">🔍 Search Jobs</button>
          </div>
        </form>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {['React Developer', 'Product Manager', 'UI Designer', 'Data Analyst'].map(tag => (
            <button
              key={tag}
              onClick={() => navigate(`/jobs?search=${tag}`)}
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#94a3b8', padding: '0.3rem 0.8rem', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontFamily: 'inherit' }}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* Stats */}
      <div className="container" style={{ marginTop: '-2rem', position: 'relative', zIndex: 1 }}>
        <div className="stats-grid">
          {stats.map(s => (
            <div key={s.label} className="stat-card">
              <div className="number">{s.number}</div>
              <div className="label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Jobs */}
      <div className="container" style={{ padding: '2rem 1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 className="section-title" style={{ margin: 0 }}>Featured Jobs</h2>
          <Link to="/jobs" className="btn btn-secondary btn-sm">View All →</Link>
        </div>

        {loading ? (
          <div className="spinner"></div>
        ) : featuredJobs.length === 0 ? (
          <div className="empty-state">
            <h3>No jobs yet</h3>
            <p>Be the first to post a job!</p>
          </div>
        ) : (
          featuredJobs.map(job => (
            <JobCard key={job._id} job={job} onClick={() => navigate(`/jobs/${job._id}`)} />
          ))
        )}
      </div>

      {/* CTA Section */}
      <div style={{ background: '#1e293b', color: '#fff', padding: '3rem 1.5rem', textAlign: 'center', marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Are You an Employer?</h2>
        <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>Post jobs and find the best talent for your company.</p>
        <Link to="/register" className="btn btn-primary btn-lg">Post a Job →</Link>
      </div>
    </div>
  );
}

export { JobCard };
export default HomePage;
