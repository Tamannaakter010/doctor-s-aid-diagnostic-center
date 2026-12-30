// src/app/(public)/packages/[slug]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export default async function PackageDetailsPage({ params }) {
  const { slug } = await params;
  await dbConnect();
  const pkg = await mongoose.connection.db.collection("packages").findOne({ slug });

  if (!pkg) notFound();

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/packages" className="text-sm text-blue-600 hover:underline">
          ← All packages
        </Link>

        <article className="mt-4 overflow-hidden rounded-2xl bg-white shadow-lg">
          <header className="bg-gradient-to-r from-blue-700 to-cyan-500 p-8 text-white">
            <p className="text-sm uppercase tracking-widest opacity-80">Health Package</p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">{pkg.name ?? pkg.title}</h1>
          </header>

          <div className="space-y-6 p-8 text-gray-700">
            {pkg.price != null && (
              <div className="flex items-baseline gap-2 rounded-xl bg-blue-50 p-4">
                <span className="text-3xl font-bold text-blue-700">৳{pkg.price}</span>
                <span className="text-sm">per person</span>
              </div>
            )}

            {pkg.description && <p className="leading-relaxed">{pkg.description}</p>}

            <div className="flex flex-wrap gap-3">
              <Link
                href="/appointment"
                className="rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
              >
                Book Appointment
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-blue-600 px-6 py-3 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
