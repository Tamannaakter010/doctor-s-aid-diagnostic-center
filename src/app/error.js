"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h2 className="text-2xl font-semibold">Something went wrong</h2>
      <p>Please try again.</p>
      <div className="flex gap-3">
        <button onClick={() => reset()} className="rounded-lg bg-blue-600 px-4 py-2 text-white">
          Try again
        </button>
        <Link href="/" className="rounded-lg border px-4 py-2">
          Go home
        </Link>
      </div>
    </div>
  );
}