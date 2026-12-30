'use client';
import { useState } from 'react';

export default function EmailButton({ bookingId }) {
  const [msg, setMsg] = useState('');

  async function send() {
    setMsg('Sending...');
    try {
      const res = await fetch('/api/bookings/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId }),
      });
      const data = await res.json();
      setMsg(res.ok ? 'Email sent' : data.error || 'Email failed');
    } catch {
      setMsg('Email failed');
    }
  }

  return (
    <div>
      <button onClick={send} className="w-full rounded border border-red-600 py-3 text-red-600">Send email</button>
      {msg && <p className="mt-2">{msg}</p>}
    </div>
  );
}