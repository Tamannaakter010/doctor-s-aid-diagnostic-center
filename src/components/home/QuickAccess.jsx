import Link from "next/link";
import {
  CalendarCheck,
  FlaskConical,
  Package,
  Stethoscope,
  Syringe,
  Tent,
} from "lucide-react";

const ITEMS = [
  { href: "/appointment", label: "Book appointment", text: "Pick a doctor and time", icon: CalendarCheck },
  { href: "/tests", label: "Lab tests", text: "Search tests and prices", icon: FlaskConical },
  { href: "/packages", label: "Health packages", text: "Grouped check-ups", icon: Package },
  { href: "/doctors", label: "Find a doctor", text: "Browse our doctors", icon: Stethoscope },
  { href: "/vaccines", label: "Vaccines", text: "See available vaccines", icon: Syringe },
  { href: "/free-camp", label: "Free camps", text: "Register for a camp", icon: Tent },
];

export default function QuickAccess() {
  return (
    <section aria-labelledby="quick-access-title" className="mx-auto max-w-6xl px-4 py-10">
      <h2 id="quick-access-title" className="text-2xl font-semibold text-slate-900">
        What do you need today?
      </h2>

      <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 lg:grid-cols-3">
        {ITEMS.map(({ href, label, text, icon: Icon }) => (
          <li key={href} className="bg-white">
            <Link
              href={href}
              className="flex h-full flex-col gap-3 p-4 hover:bg-teal-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700 sm:flex-row sm:items-center sm:p-5"
            >
              <Icon aria-hidden="true" className="size-7 shrink-0 text-teal-700" />
              <span>
                <span className="block font-medium text-slate-900">{label}</span>
                <span className="block text-sm text-slate-600">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}