'use client';
import { useState } from 'react';

export default function PayButton({ bookingId }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function pay() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/payment/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      window.location.assign(data.url);
    } catch (err) {
      setError(err.message || 'Payment failed');
      setBusy(false);
    }
  }

  return (
    <div>
      <button onClick={pay} disabled={busy} className="w-full rounded bg-red-600 py-3 text-white disabled:opacity-50">
        {busy ? 'Opening payment...' : 'Pay now'}
      </button>
      {error && <p className="mt-2 text-red-600">{error}</p>}
    </div>
  );
}