
import Link from "next/link";
import { notFound } from "next/navigation";
import { getJobById } from "@/services/job";
import ApplyForm from "@/components/jobs/ApplyForm";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const job = await getJobById(id);

  return {
    title: job ? `${job.title} | Career Opportunities` : "Career",
    description: job?.description || "Explore career opportunities with us.",
  };
}

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
};

function InfoCard({ label, value }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </p>
      <p className="mt-2 text-sm font-bold text-gray-900">
        {value || "Not specified"}
      </p>
    </div>
  );
}

function DetailSection({ title, children }) {
  if (!children) return null;

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-lg font-bold text-gray-900">
        {title}
      </h2>
      <div className="text-sm leading-7 text-gray-600">
        {children}
      </div>
    </section>
  );
}

function ContentList({ items }) {
  if (!items) return null;

  const values = Array.isArray(items)
    ? items
    : typeof items === "string"
      ? items.split("\n").filter(Boolean)
      : [];

  if (!values.length) return null;

  return (
    <ul className="space-y-2">
      {values.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs text-teal-700">
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function JobDetailsPage({ params }) {
  const { id } = await params;
  const job = await getJobById(id);

  if (!job) notFound();

  const expired =
    job.deadline &&
    new Date(job.deadline).getTime() < Date.now();

  const jobType = job.type || job.employmentType;

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Top Banner */}
      <div className="border-b border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <Link
            href="/career"
            className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-900"
          >
            ← Back to all openings
          </Link>

          <div className="mt-6">
            <span className="inline-flex rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700">
              CAREER OPPORTUNITY
            </span>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {job.title}
            </h1>

            <p className="mt-3 text-sm text-gray-600 sm:text-base">
              {job.department || "General Department"}
              {job.location && ` · ${job.location}`}
            </p>

            <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-gray-600">
              {jobType && (
                <span className="rounded-lg border border-gray-200 bg-white px-3 py-2 capitalize">
                  {jobType}
                </span>
              )}

              {job.experience && (
                <span className="rounded-lg border border-gray-200 bg-white px-3 py-2">
                  {job.experience}
                </span>
              )}

              {job.education && (
                <span className="rounded-lg border border-gray-200 bg-white px-3 py-2">
                  {job.education}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_350px]">

        {/* Left Column */}
        <div>

          {/* Job Overview */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-gray-900">
              Job Overview
            </h2>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <InfoCard
                label="Employment Type"
                value={jobType}
              />

              <InfoCard
                label="Vacancies"
                value={job.vacancies}
              />

              <InfoCard
                label="Monthly Salary"
                value={job.salary}
              />

              <InfoCard
                label="Application Deadline"
                value={formatDate(job.deadline)}
              />
            </div>
          </section>

          {/* Description */}
          <DetailSection title="Job Description">
            {job.description && (
              <p className="whitespace-pre-line">
                {job.description}
              </p>
            )}
          </DetailSection>

          {/* Responsibilities */}
          {job.responsibilities && (
            <DetailSection title="Key Responsibilities">
              <ContentList items={job.responsibilities} />
            </DetailSection>
          )}

          {/* Requirements */}
          {job.requirements && (
            <DetailSection title="Requirements & Qualifications">
              <ContentList items={job.requirements} />
            </DetailSection>
          )}

          {/* Education */}
          {job.education && (
            <DetailSection title="Educational Requirements">
              <p>{job.education}</p>
            </DetailSection>
          )}

          {/* Experience */}
          {job.experience && (
            <DetailSection title="Experience">
              <p>{job.experience}</p>
            </DetailSection>
          )}

          {/* Additional Information */}
          <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="text-lg font-bold text-gray-900">
              Additional Information
            </h2>

            <div className="mt-4 space-y-3 text-sm text-gray-600">
              <p>
                <strong className="text-gray-900">Department:</strong>{" "}
                {job.department || "Not specified"}
              </p>

              <p>
                <strong className="text-gray-900">Location:</strong>{" "}
                {job.location || "Not specified"}
              </p>

              <p>
                <strong className="text-gray-900">Application Deadline:</strong>{" "}
                {formatDate(job.deadline)}
              </p>
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-5">

          {/* Application Card */}
          <div className="sticky top-6 space-y-5">

            {expired ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <span className="text-xl">!</span>
                </div>

                <h2 className="mt-4 text-lg font-bold text-red-800">
                  Applications Closed
                </h2>

                <p className="mt-2 text-sm leading-6 text-red-700">
                  The application deadline for this position has passed.
                  Please explore our other available opportunities.
                </p>

                <Link
                  href="/career"
                  className="mt-5 inline-flex w-full justify-center rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Explore Other Jobs
                </Link>
              </div>
            ) : (
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900">
                  Interested in this position?
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Submit your application and take the next step
                  in your healthcare career.
                </p>

                <div className="mt-5">
                  <ApplyForm jobId={job._id} />
                </div>
              </div>
            )}

            {/* Deadline Information */}
            <div className="rounded-xl border border-teal-100 bg-teal-50 p-5">
              <h3 className="font-bold text-teal-900">
                Application Information
              </h3>

              <p className="mt-2 text-sm leading-6 text-teal-800">
                Please review the job requirements carefully before
                submitting your application.
              </p>

              <p className="mt-3 text-xs text-teal-700">
                Deadline: {formatDate(job.deadline)}
              </p>
            </div>

          </div>
        </aside>
      </div>
    </main>
  );
}
