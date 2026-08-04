import React, { useEffect, useState } from 'react';
import api from '../api/axios.js';
import assetUrl from '../api/assetUrl.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function InstructorDashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState('');
  const [instructions, setInstructions] = useState('');
  const [price, setPrice] = useState(0);

  const [file, setFile] = useState(null);
  const [fileUrl, setFileUrl] = useState('');

  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [thumbPreview, setThumbPreview] = useState(null);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadMyCourses = () => {
    api.get('/courses').then((res) => {
      setCourses(res.data.filter((c) => c.instructor?._id === user.id || c.instructor === user.id));
    });
  };

  useEffect(() => {
    loadMyCourses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleThumbnailFileChange = (e) => {
    const f = e.target.files[0];
    setThumbnail(f || null);
    setThumbPreview(f ? URL.createObjectURL(f) : null);
    if (f) setThumbnailUrl(''); // uploading a file clears any pasted URL
  };

  const handleThumbnailUrlChange = (e) => {
    const value = e.target.value;
    setThumbnailUrl(value);
    if (value) {
      setThumbnail(null); // pasting a URL clears any chosen file
      setThumbPreview(value);
    } else {
      setThumbPreview(null);
    }
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    setFile(f || null);
    if (f) setFileUrl('');
  };

  const handleFileUrlChange = (e) => {
    const value = e.target.value;
    setFileUrl(value);
    if (value) setFile(null);
  };

  const resetForm = () => {
    setTitle('');
    setInstructions('');
    setPrice(0);
    setFile(null);
    setFileUrl('');
    setThumbnail(null);
    setThumbnailUrl('');
    setThumbPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('instructions', instructions);
      formData.append('price', price);

      if (file) formData.append('file', file);
      else if (fileUrl) formData.append('fileUrl', fileUrl);

      if (thumbnail) formData.append('thumbnail', thumbnail);
      else if (thumbnailUrl) formData.append('thumbnailUrl', thumbnailUrl);

      await api.post('/courses', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccess('Course created!');
      resetForm();
      loadMyCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create course');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/courses/${id}`);
    loadMyCourses();
  };

  return (
    <div className="container">
      <h1>Instructor Dashboard <span className="role-badge">Instructor</span></h1>
      <p className="muted" style={{ marginBottom: 20 }}>Create and manage the courses you publish.</p>

      <div className="form-card">
        <h3>Create a new course</h3>
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />

          <label>Description</label>
          <textarea rows="4" value={instructions} onChange={(e) => setInstructions(e.target.value)} required />

          <label>Price ($)</label>
          <input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} />

          <label>Thumbnail image</label>
          {thumbPreview && <img src={thumbPreview} alt="Thumbnail preview" className="thumb-preview" />}
          <input type="file" accept="image/*" onChange={handleThumbnailFileChange} disabled={!!thumbnailUrl} />
          <p className="field-divider">or paste an image URL</p>
          <input
            type="url"
            placeholder="https://example.com/thumbnail.jpg"
            value={thumbnailUrl}
            onChange={handleThumbnailUrlChange}
            disabled={!!thumbnail}
          />

          <label>Course file (optional)</label>
          <input type="file" onChange={handleFileChange} disabled={!!fileUrl} />
          <p className="field-divider">or paste a file URL</p>
          <input
            type="url"
            placeholder="https://example.com/course-notes.pdf"
            value={fileUrl}
            onChange={handleFileUrlChange}
            disabled={!!file}
          />

          <button type="submit" disabled={submitting}>{submitting ? 'Creating…' : 'Create Course'}</button>
        </form>
      </div>

      <div className="section-heading">
        <h3>My Courses</h3>
      </div>
      {courses.length === 0 && (
        <div className="empty-state"><p style={{ margin: 0 }}>You haven't published any courses yet.</p></div>
      )}
      {courses.map((c) => (
        <div className="card course-card dashboard-course-card" key={c._id}>
          <div className="thumb-wrap thumb-wrap-sm">
            {c.thumbnailPath ? (
              <img src={assetUrl(c.thumbnailPath)} alt={c.title} className="thumb-img" />
            ) : (
              <div className="thumb-fallback">{c.title.charAt(0).toUpperCase()}</div>
            )}
          </div>
          <div>
            <strong>{c.title}</strong>
            <p className="muted"><span className="price-tag">${c.price}</span></p>
            <button className="btn-danger" onClick={() => handleDelete(c._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
