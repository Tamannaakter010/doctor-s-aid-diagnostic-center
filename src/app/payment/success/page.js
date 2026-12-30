// path: src/app/payment/success/page.jsx
import Link from 'next/link';

export default function Page() {
  return (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="text-2xl font-semibold text-red-600">Payment successful</h1>
      <p className="my-4">Apnar booking paid hoyeche.</p>
      <Link href="/dashboard" className="underline">Go to dashboard</Link>
    </main>
  );
}