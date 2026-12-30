// src/app/admin/career/[id]/applicants/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import { getJobById, getApplicantsByJob } from "@/services/job";
import ApplicantStatus from "@/components/jobs/ApplicantStatus";

export const metadata = { title: "Applicants – Admin" };

export default async function ApplicantsPage({ params }) {
  const { id } = await params;
  const job = await getJobById(id, { includeInactive: true });
  if (!job) notFound();
  const applicants = await getApplicantsByJob(id);

  return (
    <div className="p-6">
      <Link href="/admin/career" className="text-sm text-blue-600 hover:underline">← All jobs</Link>
      <h1 className="mt-3 text-2xl font-bold">{job.title}</h1>
      <p className="mb-6 text-sm text-gray-500">{applicants.length} applicant(s)</p>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Applied</th>
              <th className="px-4 py-3">Resume</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {applicants.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-gray-500">Ekhono kono application ashe ni.</td></tr>
            )}
            {applicants.map((a) => (
              <tr key={a._id} className="align-top">
                <td className="px-4 py-3">
                  <p className="font-medium">{a.name}</p>
                  {a.coverLetter && (
                    <details className="mt-1 text-xs text-gray-600">
                      <summary className="cursor-pointer">Cover letter</summary>
                      <p className="mt-1 whitespace-pre-line">{a.coverLetter}</p>
                    </details>
                  )}
                </td>
                <td className="px-4 py-3">
                  <p>{a.email}</p>
                  <p className="text-gray-500">{a.phone}</p>
                </td>
                <td className="px-4 py-3">{new Date(a.createdAt).toLocaleDateString("en-GB")}</td>
                <td className="px-4 py-3">
                  {a.resume ? (
                    <a href={a.resume} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">Open</a>
                  ) : "—"}
                </td>
                <td className="px-4 py-3"><ApplicantStatus id={a._id} status={a.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}