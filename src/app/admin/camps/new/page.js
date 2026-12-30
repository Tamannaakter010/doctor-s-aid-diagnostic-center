// src/app/admin/camps/new/page.js
import CampForm from "@/components/forms/CampForm";

export default function NewCampPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">New camp</h1>
      <CampForm />
    </div>
  );
}