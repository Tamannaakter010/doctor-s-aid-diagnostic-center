'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import PayButton from '@/components/PayButton';
import EmailButton from '@/components/EmailButton';

const idOf = (i) => i._id || i.id;
const priceOf = (i) => Number(i.discountPrice ?? i.price ?? 0);

export default function Cart() {
  const { items, removeItem, clear } = useCart();
  const [booked, setBooked] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const cart = booked ? booked.items : items;
  const total = cart.reduce((sum, i) => sum + priceOf(i), 0);

  async function book() {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testIds: items.map(idOf) }),
      });
      if (res.status === 401) return window.location.assign('/login');
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.id) return setError(data.error || 'Booking failed');
      setBooked({ id: data.id, items });
      clear();
    } catch {
      setError('Booking failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-4 text-2xl font-bold text-red-600">My Cart ({cart.length})</h1>

      {cart.length === 0 ? (
        <div className="rounded-lg border p-8 text-center">
          <p className="mb-4">Your cart is empty.</p>
          <Link href="/tests" className="rounded bg-red-600 px-5 py-2 text-white">Browse tests</Link>
        </div>
      ) : (
        <>
          {cart.map((i) => (
            <div key={idOf(i)} className="mb-3 flex items-center justify-between rounded-lg border p-4 shadow-sm">
              <div>
                <p className="font-semibold">{i.name}</p>
                <p>৳{priceOf(i)}</p>
              </div>
              {!booked && (
                <button onClick={() => removeItem(idOf(i))} className="text-red-600 underline">Remove</button>
              )}
            </div>
          ))}

          <div className="mt-6 rounded-lg border-2 border-red-600 p-4">
            <p className="mb-4 flex justify-between text-xl font-bold">
              <span>Total</span><span>৳{total}</span>
            </p>
            {booked ? (
              <div className="space-y-3">
                <p className="text-green-700">Booking confirmed</p>
                <PayButton bookingId={booked.id} />
                <EmailButton bookingId={booked.id} />
              </div>
            ) : (
              <button onClick={book} disabled={busy} className="w-full rounded bg-red-600 py-3 text-white disabled:opacity-50">
                {busy ? 'Booking...' : 'Confirm booking'}
              </button>
            )}
            {error && <p className="mt-2 text-red-600">{error}</p>}
          </div>
        </>
      )}
    </main>
  );
}