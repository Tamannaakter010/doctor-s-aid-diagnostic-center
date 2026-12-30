
'use client';

import { useEffect, useState } from 'react';

export default function VisitPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Already shown হলে আর দেখাবে না
    if (document.cookie.includes('visitPopupSeen=1')) return;

    const timer = setTimeout(() => {
      // Browser session পর্যন্ত cookie থাকবে
      document.cookie = 'visitPopupSeen=1; path=/; SameSite=Lax';
      setOpen(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 p-4">

      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-sm rounded-2xl border border-white/20 bg-white/10 p-6 text-center text-white shadow-2xl backdrop-blur-md"
      >
        <h2 className="text-2xl font-bold">
          5% Discount 🎉
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-white/90">
          Visit us more than 3 times and enjoy a 5% discount!
        </p>

        <button
          onClick={() => setOpen(false)}
          className="mt-5 rounded-full border border-white/30 bg-white/20 px-7 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/30"
        >
          OK
        </button>
      </div>

    </div>
  );
}
