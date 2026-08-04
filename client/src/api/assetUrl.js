const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');

export default function assetUrl(path) {
  if (!path) return null;
  // If the stored value is already an absolute URL (an instructor pasted
  // one in instead of uploading a file), use it as-is instead of prefixing
  // our own API origin in front of it.
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_ORIGIN}${path}`;
}
