import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { JobCard } from './HomePage';

function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const initialSearch = searchParams.get('search') || '';
    setSearch(initialSearch);
    fetchJobs(initialSearch, '', '');
  }, []);

  const fetchJobs = (s = search, l = location, t = type) => {
    setLoading(true);
    const params = {};
    if (s) params.search = s;
    if (l) params.location = l;
    if (t) params.type = t;
    axios.get('/api/jobs', { params })
      .then(res => setJobs(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div className="page container">
      <h1 className="section-title">Find Jobs</h1>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
          <input
            className="form-group"
            style={{ flex: '2', minWidth: '200px', padding: '0.7rem 1rem', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontFamily: 'inherit', fontSize: '0.95rem' }}
            type="text"
            placeholder="Search jobs, skills, companies..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <input
            style={{ flex: '1', minWidth: '150px', padding: '0.7rem 1rem', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontFamily: 'inherit', fontSize: '0.95rem' }}
            type="text"
            placeholder="Location"
            value={location}
            onChange={e => setLocation(e.target.value)}
          />
          <select
            value={type}
            onChange={e => { setType(e.target.value); fetchJobs(search, location, e.target.value); }}
            style={{ padding: '0.7rem 1rem', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontFamily: 'inherit', fontSize: '0.9rem', background: '#fff' }}
          >
            <option value="">All Types</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Remote</option>
            <option>Internship</option>
          </select>
          <button type="submit" className="btn btn-primary">Search</button>
        </div>
      </form>

      <p style={{ color: '#64748b', marginBottom: '1rem', fontSize: '0.9rem' }}>
        {jobs.length} jobs found
      </p>

      {loading ? (
        <div className="spinner"></div>
      ) : jobs.length === 0 ? (
        <div className="empty-state">
          <h3>No jobs found</h3>
          <p>Try adjusting your search filters</p>
        </div>
      ) : (
        jobs.map(job => (
          <JobCard key={job._id} job={job} onClick={() => navigate(`/jobs/${job._id}`)} />
        ))
      )}
    </div>
  );
}

export default JobsPage;
