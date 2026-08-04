import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios.js';
import assetUrl from '../api/assetUrl.js';

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/courses/${id}`)
      .then((res) => setCourse(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load course'));
  }, [id]);

  if (error) {
    return (
      <div className="container">
        <p className="error">{error}</p>
        <Link to="/">&larr; Back to courses</Link>
      </div>
    );
  }
  if (!course) return <div className="container muted">Loading…</div>;

  return (
    <div className="container" style={{ maxWidth: 720 }}>
      <Link to="/" className="muted">&larr; Back to courses</Link>

      {course.thumbnailPath && (
        <div className="detail-thumb-wrap">
          <img src={assetUrl(course.thumbnailPath)} alt={course.title} className="detail-thumb" />
        </div>
      )}

      <div className="hero" style={{ marginTop: 12 }}>
        <h1>{course.title}</h1>
        <p className="muted">
          By {course.instructor?.name} · <span className="price-tag">${course.price}</span>
        </p>
      </div>
      <div className="card">
        <h3>About this course</h3>
        <p style={{ lineHeight: 1.6 }}>{course.instructions}</p>
        {course.filePath && (
          <p style={{ marginTop: 16 }}>
            <a
              className="btn"
              style={{ textDecoration: 'none', display: 'inline-block' }}
              href={assetUrl(course.filePath)}
              target="_blank"
              rel="noreferrer"
            >
              Download attached file{course.fileOriginalName ? ` (${course.fileOriginalName})` : ''}
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
