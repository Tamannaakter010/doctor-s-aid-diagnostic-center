
// src/app/admin/camps/page.js

import Link from "next/link";
import dbConnect from "@/lib/mongodb";
import Camp from "@/models/Camp";
import {
  CalendarDays,
  MapPin,
  Users,
  ClipboardList,
  ArrowUpRight,
  Pencil,
  HeartPulse,
  CalendarCheck,
} from "lucide-react";

export const metadata = {
  title: "Camps – Admin",
};

export default async function AdminCampsPage() {
  await dbConnect();

  const camps = await Camp.find().sort({ date: -1 }).lean();

  const totalCamps = camps.length;

  const totalRegistrations = camps.reduce(
    (sum, camp) => sum + (camp.registeredCount ?? 0),
    0
  );

  const upcomingCamps = camps.filter(
    (camp) =>
      camp.date &&
      !isNaN(new Date(camp.date).getTime()) &&
      new Date(camp.date) >= new Date()
  ).length;

  const stats = [
    {
      label: "Total Camps",
      value: totalCamps,
      icon: CalendarDays,
      color: "bg-blue-50 text-blue-600",
      description: "All health camps",
    },
    {
      label: "Upcoming Camps",
      value: upcomingCamps,
      icon: CalendarCheck,
      color: "bg-emerald-50 text-emerald-600",
      description: "Scheduled events",
    },
    {
      label: "Total Registrations",
      value: totalRegistrations,
      icon: Users,
      color: "bg-violet-50 text-violet-600",
      description: "Registered participants",
    },
    {
      label: "Past Camps",
      value: totalCamps - upcomingCamps,
      icon: ClipboardList,
      color: "bg-orange-50 text-orange-600",
      description: "Previous events",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <span>Dashboard</span>
            <span>/</span>
            <span className="font-medium text-blue-600">Camps</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200">
              <HeartPulse size={23} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                Health Camps
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Manage your health camps and participant registrations.
              </p>
            </div>
          </div>
        </div>

        <Link
          href="/admin/camps/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-200"
        >
          <span className="text-lg leading-none">+</span>
          Create New Camp
        </Link>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

      {/* Camps Section */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        {/* Section Header */}
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              All Health Camps
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              View and manage all your scheduled health camps.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            {totalCamps} Total Camps
          </span>
        </div>

        {/* Camp List */}
        {camps.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
              <CalendarDays size={30} />
            </div>

            <h3 className="text-lg font-bold text-slate-700">
              No camps available
            </h3>

            <p className="mt-2 max-w-sm text-sm text-slate-400">
              You have not created any health camps yet. Create your first
              camp to get started.
            </p>

            <Link
              href="/admin/camps/new"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              + Create New Camp
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {camps.map((c) => {
              const campDate =
                c.date && !isNaN(new Date(c.date).getTime())
                  ? new Date(c.date)
                  : null;

              const isUpcoming =
                campDate && campDate >= new Date();

              return (
                <div
                  key={String(c._id)}
                  className="group flex flex-col gap-4 px-5 py-5 transition-colors duration-200 hover:bg-slate-50/80 sm:px-6 lg:flex-row lg:items-center lg:justify-between"
                >
                  {/* Camp Information */}
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 transition-colors group-hover:from-blue-100 group-hover:to-indigo-100">
                      <HeartPulse size={23} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-base font-bold text-slate-800 transition-colors group-hover:text-blue-600">
                        {c.title || c.name}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={13} />
                          {campDate
                            ? campDate.toLocaleDateString("en-GB")
                            : "Date not available"}
                        </span>

                        <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />

                        <span className="inline-flex items-center gap-1.5">
                          <Users size={13} />
                          {c.registeredCount ?? 0} Participants
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status & Actions */}
                  <div className="flex flex-wrap items-center gap-3 sm:pl-16 lg:pl-0">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        isUpcoming
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isUpcoming ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                      />
                      {isUpcoming ? "Upcoming" : "Completed"}
                    </span>

                    <Link
                      href={`/admin/camps/${c._id}/registrations`}
                      className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-600 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                    >
                      <Users size={14} />
                      Registrations ({c.registeredCount ?? 0})
                      <ArrowUpRight size={13} />
                    </Link>

                    <Link
                      href={`/admin/camps/${c._id}/edit`}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-all hover:border-indigo-500 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      <Pencil size={13} />
                      Edit
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer */}
        {camps.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span>
              Showing{" "}
              <span className="font-semibold text-slate-600">
                {totalCamps}
              </span>{" "}
              health camps
            </span>

            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Camp management overview
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
