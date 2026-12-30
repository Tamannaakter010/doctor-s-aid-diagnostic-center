
// src/app/(public)/doctors/[id]/page.js

import Link from "next/link";
import { notFound } from "next/navigation";
import { getDoctorById } from "@/services/doctor";
import {
  ArrowLeft,
  CalendarCheck,
  Clock,
  GraduationCap,
  MapPin,
  Stethoscope,
  BriefcaseMedical,
  Wallet,
  HeartPulse,
  CalendarDays,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const doctor = await getDoctorById(id);

  return {
    title: doctor
      ? `${doctor.name} – ${doctor.specialty}`
      : "Doctor Details",
  };
}

export default async function DoctorDetailsPage({ params }) {
  const { id } = await params;
  const doctor = await getDoctorById(id);

  if (!doctor) notFound();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7faff]">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-[500px] h-80 w-80 rounded-full bg-emerald-100/30 blur-3xl" />

    <main className="relative mx-auto max-w-7xl px-4 pb-14 pt-1 sm:px-6 lg:px-8">

        {/* Back Navigation */}
        <div className="mb-5">
          <Link
            href="/doctors"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm backdrop-blur transition-all duration-300 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            All Doctors
          </Link>
        </div>

        {/* Doctor Profile */}
        <div className="overflow-hidden rounded-[28px] border border-blue-100/70 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.055)]">

          {/* Profile Header */}
          <div className="relative overflow-hidden border-b border-blue-100/70 bg-gradient-to-br from-blue-50 via-white to-emerald-50/70 px-6 py-8 sm:px-10 sm:py-10">

            {/* Decorations */}
            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-blue-100/30" />
            <div className="pointer-events-none absolute bottom-0 right-52 h-32 w-32 rounded-full bg-emerald-100/40 blur-2xl" />

            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700 shadow-sm">
                  <Sparkles size={13} />
                  Medical Specialist
                </div>

                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                  {doctor.name}
                </h1>

                {doctor.designation && (
                  <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
                    {doctor.designation}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-blue-100/70 px-3 py-2 text-sm font-semibold text-blue-700">
                    <Stethoscope size={16} />
                    {doctor.specialty}
                  </span>

                  {doctor.qualifications && (
                    <span className="inline-flex items-center gap-2 rounded-lg border border-white bg-white/80 px-3 py-2 text-xs font-medium text-slate-600 shadow-sm">
                      <GraduationCap size={16} className="text-emerald-600" />
                      {doctor.qualifications}
                    </span>
                  )}
                </div>
              </div>

              <div className="hidden h-24 w-24 shrink-0 items-center justify-center rounded-[26px] border border-white bg-white/70 shadow-sm backdrop-blur-md sm:flex">
                <HeartPulse
                  size={48}
                  strokeWidth={1.3}
                  className="text-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Main Profile Content */}
          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[320px_1fr] lg:gap-10 lg:p-10">

            {/* Left Column */}
            <div className="space-y-5">

              {/* Doctor Image */}
              <div className="group relative overflow-hidden rounded-[24px] border border-slate-100 bg-gradient-to-br from-blue-50 to-emerald-50 shadow-sm">

                {doctor.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="aspect-[4/4.5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex aspect-[4/4.5] flex-col items-center justify-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white text-5xl font-bold text-blue-500 shadow-lg">
                      {doctor.name?.[0]?.toUpperCase()}
                    </div>
                    <p className="mt-4 text-sm font-semibold text-slate-500">
                      Doctor Profile
                    </p>
                  </div>
                )}

                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl border border-white/70 bg-white/85 px-4 py-3 shadow-lg backdrop-blur-md">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <ShieldCheck size={19} />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Healthcare Professional
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Dedicated to your health
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Information */}
              <div className="rounded-[22px] border border-slate-100 bg-[#fbfdff] p-5">
                <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
                  Quick Information
                </h2>

                <div className="space-y-4">

                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <BriefcaseMedical size={19} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        Experience
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-800">
                        {doctor.experience} Years
                      </p>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100" />

                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <Wallet size={19} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        Consultation Fee
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-800">
                        ৳{doctor.fee}
                      </p>
                    </div>
                  </div>

                  {doctor.chamber && (
                    <>
                      <div className="h-px bg-slate-100" />

                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                          <MapPin size={19} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs text-slate-500">
                            Chamber
                          </p>
                          <p className="mt-1 break-words text-sm font-bold text-slate-800">
                            {doctor.chamber}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="min-w-0 space-y-8">

              {/* About Doctor */}
              {doctor.bio && (
                <section>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <HeartPulse size={21} />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        About Doctor
                      </h2>
                      <p className="text-xs text-slate-500">
                        Professional profile and introduction
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-100 bg-[#fbfdff] p-5 sm:p-6">
                    <p className="whitespace-pre-line text-sm leading-8 text-slate-600">
                      {doctor.bio}
                    </p>
                  </div>
                </section>
              )}

              {/* Schedule */}
              {doctor.schedule?.length > 0 && (
                <section>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <CalendarDays size={21} />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Consultation Schedule
                      </h2>
                      <p className="text-xs text-slate-500">
                        Available visiting hours
                      </p>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">

                    <div className="grid grid-cols-2 gap-3 bg-slate-50/80 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <span>Day</span>
                      <span className="text-right">Consultation Hours</span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {doctor.schedule.map((s, i) => (
                        <div
                          key={i}
                          className="grid grid-cols-2 items-center gap-3 px-5 py-4 transition-colors hover:bg-blue-50/40"
                        >
                          <div className="flex items-center gap-2">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                              <CalendarCheck size={16} />
                            </span>
                            <span className="text-sm font-semibold text-slate-700">
                              {s.day}
                            </span>
                          </div>

                          <div className="flex items-center justify-end gap-2 text-right">
                            <Clock
                              size={15}
                              className="shrink-0 text-emerald-600"
                            />
                            <span className="text-xs font-medium text-slate-600 sm:text-sm">
                              {s.from} – {s.to}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {/* Appointment CTA */}
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-blue-600 via-blue-600 to-emerald-600 p-6 shadow-[0_12px_30px_rgba(37,99,235,0.18)] sm:p-8">

                <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />
                <div className="pointer-events-none absolute -bottom-16 left-20 h-40 w-40 rounded-full bg-emerald-400/20 blur-2xl" />

                <div className="relative z-10">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white">
                    <CalendarCheck size={25} />
                  </div>

                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Book Your Appointment
                  </h2>

                  <p className="mt-2 max-w-md text-sm leading-7 text-blue-50">
                    Take the first step towards better health. Schedule a
                    consultation with {doctor.name} today.
                  </p>

                  <div className="mt-6">
                    <Link
                      href={`/appointment?doctor=${doctor._id}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
                    >
                      Book Appointment
                      <CalendarCheck size={17} />
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
