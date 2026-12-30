// src/app/admin/career/new/page.js
import JobForm from "@/components/forms/JobForm";

export const metadata = { title: "New Job – Admin" };

export default function NewJobPage() {
  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">New job</h1>
      <JobForm />
    </div>
  );
}