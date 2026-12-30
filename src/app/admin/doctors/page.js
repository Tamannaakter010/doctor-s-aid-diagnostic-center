
// src/app/admin/doctors/page.js

import Link from "next/link";
import {
  Stethoscope,
  Plus,
  Search,
  Users,
  UserCheck,
  UserX,
  Wallet,
  ArrowUpRight,
  Activity,
} from "lucide-react";

import { getDoctorsPage } from "@/services/doctor";
import { summaryText } from "@/lib/queryUtils";
import { Pager } from "@/components/common/PageFrame";
import DoctorRowActions from "@/components/doctors/DoctorRowActions";

export const metadata = { title: "Doctors – Admin" };

export default async function AdminDoctorsPage({ searchParams }) {
  const sp = await searchParams;

  const {
    doctors,
    total,
    page,
    pages,
    pageSize,
  } = await getDoctorsPage(sp, { includeInactive: true });

  const activeCount = doctors.filter((d) => d.isActive).length;
  const hiddenCount = doctors.filter((d) => !d.isActive).length;

  const averageFee =
    doctors.length > 0
      ? Math.round(
          doctors.reduce((sum, d) => sum + Number(d.fee || 0), 0) /
            doctors.length
        )
      : 0;

  const stats = [
    {
      label: "Total Doctors",
      value: total,
      icon: Users,
      color: "blue",
      description: "Registered doctors",
    },
    {
      label: "Active Doctors",
      value: activeCount,
      icon: UserCheck,
      color: "emerald",
      description: "Currently available",
    },
    {
      label: "Hidden Doctors",
      value: hiddenCount,
      icon: UserX,
      color: "amber",
      description: "Not publicly visible",
    },
    {
      label: "Average Fee",
      value: `৳${averageFee}`,
      icon: Wallet,
      color: "violet",
      description: "Average consultation fee",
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
            <Stethoscope size={16} />
            Healthcare Management
            <span className="text-slate-300">/</span>
            <span className="text-slate-400">Doctors</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
            Doctor Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your doctors, specialties and consultation fees.
          </p>
        </div>

        <Link
          href="/admin/doctors/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-600 hover:shadow-blue-500/30"
        >
          <Plus size={18} />
          Add New Doctor
        </Link>
      </div>

      {/* Statistics */}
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

      {/* Doctors Table Section */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_4px_25px_rgba(15,23,42,0.035)]">

        {/* Table Header */}
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Activity size={19} />
              </div>

              <h2 className="text-lg font-bold text-slate-800">
                All Doctors
              </h2>
            </div>

            <p className="mt-2 text-xs text-slate-400">
              {summaryText({
                total,
                page,
                pageSize,
                label: "doctors",
              })}
            </p>
          </div>

          {/* Search */}
          <form method="GET" className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              name="q"
              defaultValue={sp.q || ""}
              placeholder="Search doctors..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </form>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">

            <thead>
              <tr className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Doctor Information</th>
                <th className="px-6 py-4">Specialty</th>
                <th className="px-6 py-4">Consultation Fee</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {doctors.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                      <Stethoscope size={26} />
                    </div>

                    <h3 className="mt-4 font-semibold text-slate-700">
                      No doctors found
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      Try another search or add a new doctor.
                    </p>
                  </td>
                </tr>
              )}

              {doctors.map((d) => (
                <tr
                  key={d._id}
                  className="group transition-colors duration-200 hover:bg-blue-50/30"
                >
                  {/* Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-cyan-50 text-blue-600">
                        <Stethoscope size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-800 transition-colors group-hover:text-blue-600">
                          {d.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          Medical Professional
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Specialty */}
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                      {d.specialty || "Not specified"}
                    </span>
                  </td>

                  {/* Fee */}
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-800">
                      ৳{d.fee}
                    </span>
                    <span className="ml-1 text-xs text-slate-400">
                      / visit
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        d.isActive
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100"
                          : "bg-slate-100 text-slate-500 ring-1 ring-slate-200"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          d.isActive ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                      />
                      {d.isActive ? "Active" : "Hidden"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end">
                      <DoctorRowActions
                        id={d._id}
                        isActive={d.isActive}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
          <Pager
            base="/admin/doctors"
            params={sp}
            page={page}
            pages={pages}
          />
        </div>
      </div>

      {/* Bottom Note */}
      <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
        <Activity size={14} className="text-blue-500" />
        Doctor information and availability management.
      </div>

    </div>
  );
}
