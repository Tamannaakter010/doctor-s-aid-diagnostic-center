
import Link from 'next/link';

const links = [
  {
    label: 'Overview',
    href: '/patient',
    icon: '◈',
  },
  {
    label: 'Bookings',
    href: '/patient/bookings',
    icon: '▦',
  },
  {
    label: 'Reports',
    href: '/patient/reports',
    icon: '▤',
  },
  {
    label: 'Payments',
    href: '/patient/payments',
    icon: '◇',
  },
  {
    label: 'Camps',
    href: '/patient/camps',
    icon: '✚',
  },
  {
    label: 'Profile',
    href: '/patient/profile',
    icon: '◎',
  },
];

export default function PatientSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200/70 bg-white/75 p-5 shadow-[4px_0_24px_rgba(15,23,42,0.025)] backdrop-blur-xl md:block">

      {/* Logo / Brand */}
      <div className="mb-10 flex items-center gap-3 px-2 pt-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-xl font-bold text-white shadow-lg shadow-blue-200/60">
          +
        </div>

        <div>
          <h2 className="text-lg font-bold tracking-tight text-slate-800">
            Patient Portal
          </h2>
          <p className="text-[11px] font-medium tracking-wider text-slate-400">
            Doctors Aid DASHBOARD
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-3 px-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Menu
        </p>
      </div>

      <nav className="flex flex-col gap-1.5">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="group flex items-center gap-3 rounded-xl border border-transparent px-3.5 py-3 text-sm font-medium text-slate-500 transition-all duration-300 hover:border-blue-100 hover:bg-blue-50/80 hover:text-blue-700 hover:shadow-sm"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-lg text-slate-400 transition-all duration-300 group-hover:bg-white group-hover:text-blue-600">
              {l.icon}
            </span>

            <span>{l.label}</span>

            <span className="ml-auto text-xs text-transparent transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-blue-400">
              →
            </span>
          </Link>
        ))}
      </nav>

      {/* Bottom Card */}
      <div className="absolute bottom-5 left-5 right-5">
        <div className="rounded-2xl border border-blue-100/80 bg-gradient-to-br from-blue-50 to-indigo-50/70 p-4">
          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg text-blue-600 shadow-sm">
            ✚
          </div>

          <p className="text-sm font-semibold text-slate-800">
            Your Health Matters
          </p>

          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Stay connected with your healthcare services.
          </p>
        </div>
      </div>

    </aside>
  );
}
