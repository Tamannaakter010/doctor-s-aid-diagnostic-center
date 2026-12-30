'use client';
import { useState } from 'react';

export default function ImageUpload({ onUpload }) {
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function change(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const body = new FormData();
      body.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setUrl(data.url);
      onUpload?.(data.url);
    } catch (err) {
      setError(err.message || 'Upload hoy ni');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={change} disabled={busy}
        className="file:mr-3 file:rounded file:border-0 file:bg-red-600 file:px-4 file:py-2 file:text-white" />
      {busy && <p>Uploading…</p>}
      {error && <p className="text-red-600">{error}</p>}
      {url && <img src={url} alt="Uploaded" className="h-32 rounded object-cover" />}
    </div>
  );
}