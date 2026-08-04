import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';
import assetUrl from '../api/assetUrl.js';

export default function Home() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/courses')
      .then((res) => setCourses(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load courses'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <div className="hero">
        <h1>Learn something new.</h1>
        <p>Browse courses built and shared by instructors on this platform.</p>
      </div>

      {error && <p className="error">{error}</p>}

      {loading && <p className="muted">Loading courses…</p>}

      {!loading && !error && courses.length === 0 && (
        <div className="empty-state">
          <p style={{ margin: 0 }}>No courses have been published yet.</p>
        </div>
      )}

      <div className="course-grid">
        {courses.map((c) => (
          <Link to={`/courses/${c._id}`} className="course-card-link" key={c._id}>
            <div className="card course-card">
              <div className="thumb-wrap">
                {c.thumbnailPath ? (
                  <img src={assetUrl(c.thumbnailPath)} alt={c.title} className="thumb-img" />
                ) : (
                  <div className="thumb-fallback">{c.title.charAt(0).toUpperCase()}</div>
                )}
              </div>
              <div className="course-card-body">
                <h3>{c.title}</h3>
                <p className="muted">
                  By {c.instructor?.name || 'Unknown'} · <span className="price-tag">${c.price}</span>
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
