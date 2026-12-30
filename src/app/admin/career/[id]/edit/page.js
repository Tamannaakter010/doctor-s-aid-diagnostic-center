// src/app/admin/career/[id]/edit/page.js
import { notFound } from "next/navigation";
import { getJobById } from "@/services/job";
import JobForm from "@/components/forms/JobForm";

export const metadata = { title: "Edit Job – Admin" };

export default async function EditJobPage({ params }) {
  const { id } = await params;
  const job = await getJobById(id, { includeInactive: true });
  if (!job) notFound();

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Edit job</h1>
      <JobForm job={job} />
    </div>
  );
}