
// src/components/layout/AdminSidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Stethoscope,
  Syringe,
  Briefcase,
  Tent,
  FileText,
  ChevronRight,
  Activity,
  ShieldCheck,
} from "lucide-react";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/admin/vaccines", label: "Vaccines", icon: Syringe },
  { href: "/admin/career", label: "Career", icon: Briefcase },
  { href: "/admin/camps", label: "Camps", icon: Tent },
  { href: "/admin/reports", label: "Reports", icon: FileText },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="relative z-20 w-full shrink-0 border-b border-slate-200/70 bg-white/80 backdrop-blur-2xl md:sticky md:top-0 md:h-screen md:w-[270px] md:overflow-y-auto md:border-b-0 md:border-r md:border-slate-200/70">

      {/* Brand */}
      <div className="px-5 pb-5 pt-6 md:px-6 md:pb-7 md:pt-8">
        <Link href="/admin" className="group flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20 transition-transform duration-300 group-hover:scale-105">
            <Activity size={25} strokeWidth={2.2} />
          </div>

          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-slate-800">
              Doctors<span className="text-blue-600">Aid</span>
            </h2>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
              Admin Workspace
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <div className="px-3 md:px-4">
        <p className="mb-3 hidden px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-400 md:block">
          Main Menu
        </p>

        <nav className="flex gap-2 overflow-x-auto pb-3 md:flex-col md:overflow-visible md:pb-0">
          {links.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/admin"
                ? pathname === href
                : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`group relative flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-300 md:w-full ${
                  active
                    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/20"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                <Icon
                  size={19}
                  strokeWidth={active ? 2.4 : 2}
                  className={`shrink-0 transition-transform duration-300 ${
                    active
                      ? "text-white"
                      : "text-slate-400 group-hover:scale-110 group-hover:text-blue-600"
                  }`}
                />

                <span>{label}</span>

                {active && (
                  <ChevronRight
                    size={16}
                    className="ml-auto hidden text-white/80 md:block"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Card */}
      <div className="hidden px-4 md:absolute md:bottom-5 md:left-0 md:block md:w-full">
        <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4">
          <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-blue-200/30 blur-2xl" />

          <div className="relative flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
              <ShieldCheck size={19} />
            </div>

            <div>
              <p className="text-xs font-bold text-slate-700">
                Admin Portal
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Secure workspace
              </p>
            </div>
          </div>

          <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-blue-100">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
          </div>

          <p className="relative mt-2 text-[10px] font-medium text-slate-400">
            Diagnostic Centre Management
          </p>
        </div>
      </div>
    </aside>
  );
}
