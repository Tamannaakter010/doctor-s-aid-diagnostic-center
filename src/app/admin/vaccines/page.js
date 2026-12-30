// src/app/admin/vaccines/page.js

import Link from "next/link";
import dbConnect from "@/lib/mongodb";
import Vaccine from "@/models/Vaccine";
import {
  Syringe,
  Plus,
  ArrowUpRight,
  Wallet,
  Activity,
  ShieldCheck,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Vaccines – Admin",
};

export default async function AdminVaccinesPage() {
  await dbConnect();

  const vaccines = await Vaccine.find()
    .sort({ _id: -1 })
    .lean();

  const totalVaccines = vaccines.length;

  const pricedVaccines = vaccines.filter(
    (v) => v.price !== undefined && v.price !== null
  );

  const averagePrice =
    pricedVaccines.length > 0
      ? Math.round(
          pricedVaccines.reduce(
            (sum, v) => sum + Number(v.price || 0),
            0
          ) / pricedVaccines.length
        )
      : 0;

  const stats = [
    {
      label: "Total Vaccines",
      value: totalVaccines,
      description: "Vaccines in inventory",
      icon: Syringe,
      color: "blue",
    },
    {
      label: "Priced Vaccines",
      value: pricedVaccines.length,
      description: "Vaccines with pricing",
      icon: Wallet,
      color: "emerald",
    },
    {
      label: "Average Price",
      value: `৳${averagePrice}`,
      description: "Average vaccine price",
      icon: Activity,
      color: "violet",
    },
  ];

  const colorStyles = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    violet: "bg-violet-50 text-violet-600 ring-violet-100",
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-6 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
            <Syringe size={16} />
            Healthcare Management
            <span className="text-slate-300">/</span>
            <span className="text-slate-400">Vaccines</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
            Vaccine Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage vaccine information, pricing and available records.
          </p>
        </div>

        <Link
          href="/admin/vaccines/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-600 hover:shadow-blue-500/30"
        >
          <Plus size={18} />
          Add New Vaccine
        </Link>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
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

      {/* Vaccine Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_4px_25px_rgba(15,23,42,0.035)]">

        {/* Table Heading */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <ShieldCheck size={19} />
              </div>

              <h2 className="text-lg font-bold text-slate-800">
                All Vaccines
              </h2>
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Showing {totalVaccines} vaccine records
            </p>
          </div>

          <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600">
            {totalVaccines} Total Records
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[550px] text-left text-sm">

            <thead>
              <tr className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Vaccine Information</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">

              {vaccines.map((v) => (
                <tr
                  key={String(v._id)}
                  className="group transition-colors duration-200 hover:bg-blue-50/30"
                >
                  {/* Vaccine Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-cyan-50 text-blue-600">
                        <Syringe size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-800 transition-colors group-hover:text-blue-600">
                          {v.name ?? v.title ?? "-"}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-400">
                          Vaccine Record
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Price */}
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-800">
                      {v.price != null ? `৳${v.price}` : "-"}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/admin/vaccines/${v._id}/edit`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-600 transition-all duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                    >
                      Edit
                      <ArrowUpRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {vaccines.length === 0 && (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
              <Syringe size={28} />
            </div>

            <h3 className="mt-4 text-base font-bold text-slate-700">
              No vaccines yet
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Start by adding your first vaccine.
            </p>

            <Link
              href="/admin/vaccines/new"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={16} />
              Add Vaccine
            </Link>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/40 px-5 py-4 sm:px-6">
          <p className="text-xs text-slate-400">
            Vaccine information management
          </p>

          <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Database Connected
          </div>
        </div>

      </div>
    </div>
  );
}
