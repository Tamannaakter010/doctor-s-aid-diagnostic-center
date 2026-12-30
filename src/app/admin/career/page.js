
// src/app/admin/career/page.js

import Link from "next/link";
import {
  Briefcase,
  Plus,
  Users,
  UserCheck,
  UserX,
  CalendarDays,
  ArrowUpRight,
  Activity,
} from "lucide-react";

import { getJobsPage } from "@/services/job";
import { summaryText } from "@/lib/queryUtils";
import { Pager } from "@/components/common/PageFrame";
import JobRowActions from "@/components/jobs/JobRowActions";

export const metadata = { title: "Career – Admin" };

export default async function AdminCareerPage({ searchParams }) {
  const sp = await searchParams;

  const {
    jobs,
    total,
    page,
    pages,
    pageSize,
  } = await getJobsPage(sp, { includeInactive: true });

  const activeJobs = jobs.filter((j) => j.isActive).length;
  const closedJobs = jobs.filter((j) => !j.isActive).length;

  const totalApplicants = jobs.reduce(
    (sum, j) => sum + Number(j.applicantCount || 0),
    0
  );

  const stats = [
    {
      label: "Total Job Openings",
      value: total,
      description: "Published job records",
      icon: Briefcase,
      color: "blue",
    },
    {
      label: "Open Positions",
      value: activeJobs,
      description: "Currently accepting applications",
      icon: UserCheck,
      color: "emerald",
    },
    {
      label: "Closed Positions",
      value: closedJobs,
      description: "Currently unavailable",
      icon: UserX,
      color: "amber",
    },
    {
      label: "Total Applicants",
      value: totalApplicants,
      description: "Applicants on this page",
      icon: Users,
      color: "violet",
    },
  ];

  const colorStyles = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    amber: "bg-amber-50 text-amber-600 ring-amber-100",
    violet: "bg-violet-50 text-violet-600 ring-violet-100",
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-6 sm:px-6 lg:px-8">

      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
            <Briefcase size={16} />
            Healthcare Management
            <span className="text-slate-300">/</span>
            <span className="text-slate-400">Career</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
            Career Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage job openings, applicants and recruitment activities.
          </p>
        </div>

        <Link
          href="/admin/career/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-600 hover:shadow-blue-500/30"
        >
          <Plus size={18} />
          Add New Job
        </Link>
      </div>

      {/* Statistics Cards */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_2px_15px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(15,23,42,0.07)]"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ring-1 ${colorStyles[stat.color]}`}
                >
                  <Icon size={22} />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-slate-300 transition-colors group-hover:text-blue-500"
                />
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.label}
              </p>

              <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-800">
                {stat.value}
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Job Listings Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_4px_25px_rgba(15,23,42,0.035)]">

        {/* Table Header */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Activity size={19} />
              </div>

              <h2 className="text-lg font-bold text-slate-800">
                All Job Openings
              </h2>
            </div>

            <p className="mt-2 text-xs text-slate-400">
              {summaryText({
                total,
                page,
                pageSize,
                label: "jobs",
              })}
            </p>
          </div>

          <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600">
            {total} Total Jobs
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">

            <thead>
              <tr className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Job Information</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Deadline</th>
                <th className="px-6 py-4">Applicants</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {jobs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                      <Briefcase size={28} />
                    </div>

                    <h3 className="mt-4 text-base font-bold text-slate-700">
                      No job openings found
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      Start by adding a new job opportunity.
                    </p>

                    <Link
                      href="/admin/career/new"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      <Plus size={16} />
                      Add New Job
                    </Link>
                  </td>
                </tr>
              )}

              {jobs.map((j) => (
                <tr
                  key={j._id}
                  className="group transition-colors duration-200 hover:bg-blue-50/30"
                >
                  {/* Job Title */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-cyan-50 text-blue-600">
                        <Briefcase size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-800 transition-colors group-hover:text-blue-600">
                          {j.title}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-400">
                          Career Opportunity
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Department */}
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                      {j.department || "Not specified"}
                    </span>
                  </td>

                  {/* Deadline */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <CalendarDays size={15} className="text-slate-400" />

                      <span className="text-xs font-medium">
                        {j.deadline
                          ? new Date(j.deadline).toLocaleDateString("en-GB")
                          : "—"}
                      </span>
                    </div>
                  </td>

                  {/* Applicants */}
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
                      <Users size={14} />
                      {j.applicantCount ?? 0}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        j.isActive
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
                          : "bg-slate-100 text-slate-500 ring-1 ring-slate-200"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          j.isActive ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                      />

                      {j.isActive ? "Open" : "Closed"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end">
                      <JobRowActions
                        id={j._id}
                        isActive={j.isActive}
                      />
                    </div>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
          <Pager
            base="/admin/career"
            params={sp}
            page={page}
            pages={pages}
          />
        </div>
      </div>

      {/* Bottom Note */}
      <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
        <Activity size={14} className="text-blue-500" />
        Career and recruitment management workspace.
      </div>

    </div>
  );
}
