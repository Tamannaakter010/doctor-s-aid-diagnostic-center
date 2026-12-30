
// src/app/admin/reports/page.js

import dbConnect from "@/lib/mongodb";
import Report from "@/models/Report";
import User from "@/models/User";
import ReportUploadForm from "@/components/reports/ReportUploadForm";
import {
  FileText,
  Users,
  ClipboardList,
  Download,
  CalendarDays,
  ShieldCheck,
  FileCheck2,
} from "lucide-react";

export const metadata = {
  title: "Reports – Admin",
};

export default async function AdminReportsPage() {
  await dbConnect();

  const [users, reports] = await Promise.all([
    User.find({ role: "patient" })
      .select("name phone email")
      .sort({ name: 1 })
      .lean(),

    Report.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .populate("patient", "name phone")
      .lean(),
  ]);

  const patients = users.map((u) => ({
    id: String(u._id),
    label: `${u.name} (${u.phone || u.email})`,
  }));

  const totalPatients = users.length;
  const totalReports = reports.length;

  const stats = [
    {
      label: "Total Patients",
      value: totalPatients,
      description: "Registered patients",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Recent Reports",
      value: totalReports,
      description: "Latest 50 reports",
      icon: FileText,
      color: "bg-violet-50 text-violet-600",
    },
    {
      label: "Available Downloads",
      value: totalReports,
      description: "Reports ready to access",
      icon: Download,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
          <span>Dashboard</span>
          <span>/</span>
          <span className="font-medium text-blue-600">Reports</span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200">
            <FileText size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
              Medical Reports
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Upload, manage and access patient medical reports.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-800">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={22} />
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Upload Section */}
      <section className="mb-8 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <FileCheck2 size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Upload Patient Report
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Add a medical report and assign it to a patient.
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <ReportUploadForm patients={patients} />
        </div>
      </section>

      {/* Reports List */}
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        {/* Section Header */}
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Recent Reports
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              View and download recently uploaded patient reports.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            {totalReports} Reports
          </span>
        </div>

        {reports.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
              <ClipboardList size={30} />
            </div>

            <h3 className="text-lg font-bold text-slate-700">
              No reports available
            </h3>

            <p className="mt-2 max-w-sm text-sm text-slate-400">
              No patient reports have been uploaded yet. Upload your first
              report using the form above.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {reports.map((r) => (
              <div
                key={String(r._id)}
                className="group flex flex-col gap-4 px-5 py-5 transition-colors duration-200 hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                {/* Report Information */}
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 transition-colors group-hover:from-blue-100 group-hover:to-indigo-100">
                    <FileText size={22} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-slate-800 transition-colors group-hover:text-blue-600 sm:text-base">
                      {r.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={13} />
                        {r.patient?.name || "Patient not available"}
                      </span>

                      {r.createdAt && (
                        <>
                          <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />

                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={13} />
                            {new Date(r.createdAt).toLocaleDateString(
                              "en-GB"
                            )}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Download Action */}
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
                    <ShieldCheck size={13} />
                    Available
                  </span>

                  <a
                    href={`/api/reports/${r._id}/download`}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-blue-200 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
                  >
                    <Download size={14} />
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        {reports.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span>
              Showing{" "}
              <span className="font-semibold text-slate-600">
                {totalReports}
              </span>{" "}
              recent reports
            </span>

            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Patient report management
            </span>
          </div>
        )}
      </section>
    </div>
  );
}
