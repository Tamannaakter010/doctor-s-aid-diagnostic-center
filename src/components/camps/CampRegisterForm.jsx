// src/components/camps/CampRegisterForm.jsx
"use client";

import { useState, useTransition } from "react";
import { registerForCamp } from "@/actions/camp.actions";

const input = "w-full rounded-md border border-gray-300 px-3 py-2";

export default function CampRegisterForm({ campId }) {
  const [pending, start] = useTransition();
  const [result, setResult] = useState(null);

  function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    start(async () => setResult(await registerForCamp(campId, data)));
  }

  if (result?.success) {
    return (
      <p className="mt-8 rounded-lg bg-green-50 p-4 text-green-800">
        Registration completed successfully.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-3 rounded-xl border p-5">
      <h2 className="text-xl font-semibold">Register for free</h2>

      {result?.error && (
        <p className="text-sm text-red-600">{result.error}</p>
      )}

      <input
        name="name"
        placeholder="Full Name"
        required
        className={input}
      />

      <input
        name="phone"
        placeholder="Mobile Number (01XXXXXXXXX)"
        required
        className={input}
      />

      <input
        name="age"
        type="number"
        min="1"
        max="130"
        placeholder="Age"
        required
        className={input}
      />

      <input
        name="address"
        placeholder="Address (optional)"
        className={input}
      />

      <button
        disabled={pending}
        className="rounded-lg bg-teal-600 px-6 py-3 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Saving…" : "Register"}
      </button>
    </form>
  );
}