"use client";

export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", textAlign: "center", padding: "80px 16px" }}>
        <h2>Something went wrong</h2>
        <button onClick={() => reset()} style={{ padding: "8px 16px" }}>
          Try again
        </button>
      </body>
    </html>
  );
}