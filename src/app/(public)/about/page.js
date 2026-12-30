// src/app/(public)/about/page.js
// Navbar/Footer nai — (public)/layout.js eta already dey.
import Link from "next/link";

export const metadata = {
  title: "About Us",
  description: "Learn about our diagnostic centre, what we offer and how we care for patients.",
};

const SERVICES = [
  { title: "Diagnostic Tests", text: "Wide range of pathology and diagnostic tests with clear prices.", href: "/tests", icon: <path d="M10 2v7.5L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9.5V2M8 2h8M7 15h10" /> },
  { title: "Health Packages", text: "Bundled check-ups at a better price for you and your family.", href: "/packages", icon: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M12 11v6M9 14h6" /></> },
  { title: "Vaccination", text: "Routine and travel vaccines given by trained staff.", href: "/vaccines", icon: <path d="m18 2 4 4M17 7l3-3M19 9l-8.7 8.7a2.1 2.1 0 0 1-3 0l-1-1a2.1 2.1 0 0 1 0-3L15 5M9 11l4 4M5 19l-3 3M14 4l6 6" /> },
  { title: "Doctor Consultation", text: "See experienced specialists. Book your slot online.", href: "/doctors", icon: <><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" /><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" /><circle cx="20" cy="10" r="2" /></> },
  { title: "Free Health Camps", text: "Community camps for screening and health awareness.", href: "/free-camp?when=all", icon: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></> },
  { title: "Online Appointment", text: "Choose doctor, date and time from home.", href: "/appointment", icon: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" /></> },
];

const VALUES = [
  { title: "Accuracy first", text: "Careful processes and checked results, because a report guides real decisions." },
  { title: "Patient-centred care", text: "Respectful, friendly staff who explain things clearly and never rush you." },
  { title: "Honest pricing", text: "Test and package prices are shown upfront, with no surprises at the counter." },
  { title: "Easy access", text: "Online booking, clear information and a location that is simple to reach." },
];

function Icon({ children }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-teal-50 to-white">
        <div className="mx-auto max-w-4xl px-4 pb-14 pt-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">About Us</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Reliable diagnostics, caring service
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            We help patients and doctors get accurate answers quickly, with a team that treats every patient the way
            we would want our own family treated.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/appointment" className="rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700">
              Book an appointment
            </Link>
            <Link href="/tests" className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              Browse tests
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Our mission</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              To make trustworthy diagnostic services affordable and easy to reach, so that early detection and
              the right treatment are within every family&apos;s reach.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Our promise</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Careful testing, clear reports and honest advice. If you have a question about a test or a result,
              our team is always happy to help.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900">What we offer</h2>
            <p className="mt-3 text-slate-600">Everything you need for a check-up, a diagnosis or a follow-up, in one place.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                  <Icon>{s.icon}</Icon>
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
                <span className="mt-4 inline-block text-sm font-medium text-teal-700">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-slate-900">Why patients choose us</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {VALUES.map((v, i) => (
            <div key={v.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-600 font-semibold text-white">
                {i + 1}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{v.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-teal-600 to-teal-700 px-6 py-12 text-center text-white shadow-lg">
          <h2 className="text-3xl font-bold">Ready to take care of your health?</h2>
          <p className="mx-auto mt-3 max-w-xl text-teal-50">
            Book a doctor online or visit us at Hazi Abdul Malek College Road, Jinnahpara, Shipyard, Khulna.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/appointment" className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-teal-700 hover:bg-teal-50">
              Book appointment
            </Link>
            <Link href="/contact" className="rounded-lg border border-white/60 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}