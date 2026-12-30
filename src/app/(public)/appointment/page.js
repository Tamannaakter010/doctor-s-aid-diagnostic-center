
// src/app/(public)/appointment/page.js
// No Navbar/Footer here — (public)/layout.js already provides them.

import { getBookableDoctors } from "@/services/appointment";
import AppointmentForm from "./AppointmentForm";
import { todayDhaka } from "@/lib/slots";

export const metadata = {
  title: "Online Appointment",
  description: "Book a doctor appointment online.",
};

// Slots and appointments change frequently, so disable caching.
export const dynamic = "force-dynamic";

const PHONE = "01772556551";
const PHONE_INTL = "+8801772556551";

export default async function AppointmentPage({ searchParams }) {
  const sp = await searchParams;
  const doctors = await getBookableDoctors();

  const requested = Array.isArray(sp?.doctor)
    ? sp.doctor[0]
    : sp?.doctor;

  const initialDoctorId = doctors.some((d) => d._id === requested)
    ? requested
    : "";

  return (
    <>
      <section className="bg-gradient-to-b from-teal-50 to-white">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Online Appointment
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Book a Doctor's Appointment
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Select your doctor, preferred date, and available time slot.
            No need to wait in line.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {doctors.length === 0 ? (
            <p className="py-10 text-center text-slate-500">
              No doctors are currently available for online appointments.
              Please call us.
            </p>
          ) : (
            <AppointmentForm
              doctors={doctors}
              today={todayDhaka()}
              initialDoctorId={initialDoctorId}
            />
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              How It Works
            </h2>

            <ol className="mt-4 space-y-4 text-sm text-slate-600">
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 font-semibold text-teal-700">
                  1
                </span>
                Select your doctor and appointment date.
              </li>

              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 font-semibold text-teal-700">
                  2
                </span>
                Choose an available time slot.
              </li>

              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 font-semibold text-teal-700">
                  3
                </span>
                Submit your information. We will confirm your appointment by phone.
              </li>
            </ol>
          </div>

          <div className="rounded-2xl bg-teal-600 p-6 text-white shadow-sm">
            <h2 className="text-lg font-semibold">
              Talk to Us Directly
            </h2>

            <p className="mt-1 text-sm text-teal-50">
              Call us if you need urgent assistance.
            </p>

            <a
              href={`tel:${PHONE_INTL}`}
              className="mt-4 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-teal-700 hover:bg-teal-50"
            >
              {PHONE}
            </a>
          </div>
        </aside>
      </section>
    </>
  );
}
