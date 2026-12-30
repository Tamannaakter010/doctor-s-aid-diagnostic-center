
import Link from 'next/link';
import { notFound } from 'next/navigation';
import connectDB from '@/lib/mongodb';
import Test from '@/models/Test';

export const dynamic = 'force-dynamic';

export default async function TestDetailsPage({ params }) {
  const { slug } = await params;

  await connectDB();
  const test = await Test.findOne({ slug, isActive: true }).lean();

  if (!test) notFound();

  const finalPrice = test.discountPrice || test.price;
  const hasDiscount = !!test.discountPrice;

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-white px-4 py-10 md:py-16">

      <div className="mx-auto max-w-4xl">

        {/* Breadcrumb */}
        <Link
          href="/tests"
          className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-600 shadow-sm transition hover:bg-blue-50"
        >
          ← Back to All Tests
        </Link>

        {/* Details Card */}
        <div className="mt-7 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-100/50">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-10 text-white md:px-10">
            <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold tracking-wider">
              LABORATORY TEST
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
              {test.name}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-50 md:text-base">
              {test.description ||
                'Get reliable laboratory testing with accurate results and professional service.'}
            </p>
          </div>

          <div className="p-6 md:p-10">

            {/* Test Information */}
            <h2 className="text-xl font-bold text-gray-800">
              Test Information
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
                <p className="text-sm font-medium text-gray-500">
                  Sample Type
                </p>
                <p className="mt-2 text-lg font-semibold text-gray-800">
                  {test.sampleType}
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-100 bg-cyan-50/60 p-5">
                <p className="text-sm font-medium text-gray-500">
                  Report Delivery
                </p>
                <p className="mt-2 text-lg font-semibold text-gray-800">
                  {test.reportTime}
                </p>
              </div>

              <div className="rounded-2xl border border-green-100 bg-green-50/60 p-5 sm:col-span-2">
                <p className="text-sm font-medium text-gray-500">
                  Fasting Requirement
                </p>
                <p className="mt-2 font-semibold text-gray-800">
                  {test.fasting ? 'Required before testing' : 'Not required'}
                </p>
              </div>

            </div>

            {/* Pricing */}
            <div className="mt-8 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-cyan-50 p-6">

              <p className="text-sm font-medium text-gray-500">
                Test Price
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="text-3xl font-extrabold text-blue-700">
                  ৳{finalPrice}
                </span>

                {hasDiscount && (
                  <>
                    <span className="text-lg text-gray-400 line-through">
                      ৳{test.price}
                    </span>
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-purple-700">
                      Discount Available
                    </span>
                  </>
                )}
              </div>

            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Link
                href="/cart"
                className="flex flex-1 items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl"
              >
                Add to Cart →
              </Link>

              <Link
                href="/tests"
                className="flex items-center justify-center rounded-full border border-gray-200 px-7 py-3.5 text-sm font-semibold text-gray-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
              >
                Browse More Tests
              </Link>

            </div>

          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Your health matters. Choose reliable diagnostic services.
        </p>

      </div>
    </main>
  );
}
