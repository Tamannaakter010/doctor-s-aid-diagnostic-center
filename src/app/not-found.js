import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold">404 - Page not found</h1>
      <Link href="/" className="underline">Go home</Link>
    </div>
  );
}
