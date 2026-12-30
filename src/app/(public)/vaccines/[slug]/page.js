
import Link from "next/link";
import { notFound } from "next/navigation";

import { getVaccineBySlug } from "@/services/vaccine";

// Contact information
const PHONE = "01772556551";
const PHONE_INTL = "+8801772556551";

// Generate SEO metadata
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const vaccine = await getVaccineBySlug(slug);

  return {
    title: vaccine ? `${vaccine.name} Vaccine` : "Vaccine",
  };
}

// Vaccine details page
export default async function VaccineDetailsPage({ params }) {
  const { slug } = await params;
  const vaccine = await getVaccineBySlug(slug);

  // Handle unavailable vaccine
  if (!vaccine) notFound();

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">

      {/* Back Navigation */}
      <Link
        href="/vaccines"
        className="text-sm text-teal-700 hover:underline"
      >
        ← All vaccines
      </Link>

      {/* Main Content */}
      <div className="mt-6 grid gap-8 md:grid-cols-[320px_1fr]">

        {/* Vaccine Image */}
        <div className="overflow-hidden rounded-xl border bg-teal-50">
          {vaccine.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={vaccine.image}
              alt={vaccine.name}
              className="w-full object-cover"
            />
          ) : (
            // Default Image Placeholder
            <div className="flex aspect-square items-center justify-center text-teal-300">
              <svg
                width="96"
                height="96"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m18 2 4 4M17 7l3-3M19 9l-8.7 8.7a2.1 2.1 0 0 1-3 0l-1-1a2.1 2.1 0 0 1 0-3L15 5M9 11l4 4M5 19l-3 3M14 4l6 6" />
              </svg>
            </div>
          )}
        </div>

        {/* Vaccine Information */}
        <div>

          {/* Category */}
          {vaccine.category && (
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
              {vaccine.category}
            </span>
          )}

          {/* Vaccine Name */}
          <h1 className="mt-3 text-3xl font-bold">
            {vaccine.name}
          </h1>

          {/* Vaccine Overview */}
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">

            {/* Price */}
            <div className="rounded-lg border p-3">
              <dt className="text-gray-500">Price</dt>
              <dd className="text-lg font-bold">
                ৳{vaccine.price}
              </dd>
            </div>

            {/* Doses */}
            <div className="rounded-lg border p-3">
              <dt className="text-gray-500">Doses</dt>
              <dd className="font-semibold">
                {vaccine.doses}
              </dd>
            </div>

            {/* Age Group */}
            {vaccine.ageGroup && (
              <div className="rounded-lg border p-3">
                <dt className="text-gray-500">Age group</dt>
                <dd className="font-semibold">
                  {vaccine.ageGroup}
                </dd>
              </div>
            )}
          </dl>

          {/* Vaccine Description */}
          {vaccine.description && (
            <div className="mt-6">
              <h2 className="mb-2 text-lg font-semibold">
                About this vaccine
              </h2>

              <p className="whitespace-pre-line text-gray-700">
                {vaccine.description}
              </p>
            </div>
          )}

          {/* Dose Schedule */}
          {vaccine.schedule && (
            <div className="mt-6">
              <h2 className="mb-2 text-lg font-semibold">
                Dose schedule
              </h2>

              <p className="whitespace-pre-line text-gray-700">
                {vaccine.schedule}
              </p>
            </div>
          )}

          {/* Precautions */}
          {vaccine.precautions && (
            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4">
              <h2 className="mb-1 font-semibold text-amber-900">
                Precautions
              </h2>

              <p className="whitespace-pre-line text-sm text-amber-900">
                {vaccine.precautions}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">

            {/* Call */}
            <a
              href={`tel:${PHONE_INTL}`}
              className="rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Call {PHONE}
            </a>

            {/* Contact */}
            <Link
              href="/contact"
              className="rounded-lg border px-6 py-3 text-sm font-semibold hover:bg-gray-50"
            >
              Contact us
            </Link>

            {/* Appointment */}
            <Link
              href="/appointment"
              className="rounded-lg border px-6 py-3 text-sm font-semibold hover:bg-gray-50"
            >
              Book a doctor
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}
