// src/app/(public)/free-camp/[id]/page.js

import CampRegisterForm from "@/components/camps/CampRegisterForm";
import { todayDhaka } from "@/lib/slots";
import Link from "next/link";
import { notFound } from "next/navigation";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import {
  CalendarDays,
  MapPin,
  HeartPulse,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

const formatDate = (value) => {
  const d = new Date(value);
  return value && !Number.isNaN(d.getTime())
    ? d.toLocaleDateString("en-GB", {
        dateStyle: "long",
        timeZone: "Asia/Dhaka",
      })
    : String(value || "");
};

export default async function CampDetailsPage({ params }) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();

  await dbConnect();
  const camp = await mongoose.connection.db
    .collection("camps")
    .findOne({
      _id: new mongoose.Types.ObjectId(id),
      isActive: { $ne: false },
    });

  if (!camp) notFound();

  const date = formatDate(camp.date || camp.startDate);
  const place = String(camp.location || camp.venue || "");

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6faf9] px-4 py-10 sm:py-14">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-teal-100/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-32 h-80 w-80 rounded-full bg-cyan-100/30 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">

        {/* Back Navigation */}
        <Link
          href="/free-camp?when=all"
          className="group mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          All Camps
        </Link>

        {/* Main Card */}
        <div className="overflow-hidden rounded-[28px] border border-white bg-white shadow-[0_20px_70px_rgba(15,70,65,0.08)]">

          {/* Hero Section */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#e7f7f4] via-[#f0faf8] to-[#eaf5fb] p-5 sm:p-8 md:p-10">

            {/* Decorative Elements */}
            <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/30" />
            <div className="pointer-events-none absolute bottom-0 right-1/3 h-32 w-32 rounded-full bg-white/30 blur-2xl" />

            <div className="relative flex flex-col items-center gap-7 sm:flex-row sm:gap-9">

              {/* Camp Image */}
              {camp.image && (
                <div className="group relative w-full shrink-0 sm:w-56 md:w-64">
                  <div className="absolute -inset-2 rounded-[22px] bg-white/60 opacity-0 blur-md transition duration-300 group-hover:opacity-100" />

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={camp.image}
                    alt=""
                    className="relative h-52 w-full rounded-2xl border-4 border-white object-cover shadow-[0_12px_30px_rgba(15,70,65,0.14)] transition-transform duration-500 group-hover:scale-[1.02] sm:h-48 md:h-52"
                  />

                  <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-teal-700 shadow-sm backdrop-blur-md">
                    Health & Wellness
                  </div>
                </div>
              )}

              {/* Camp Title */}
              <div className="relative min-w-0 flex-1 text-center sm:text-left">

                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200/70 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-700 shadow-sm backdrop-blur-md">
                  <HeartPulse size={15} />
                  Free Health Camp
                  <Sparkles size={13} className="text-amber-500" />
                </div>

                <h1 className="text-2xl font-extrabold leading-[1.2] tracking-tight text-slate-800 sm:text-3xl md:text-[38px]">
                  {camp.title || camp.name}
                </h1>

                <div className="mx-auto mt-5 flex items-center gap-2 sm:mx-0">
                  <div className="h-1 w-12 rounded-full bg-teal-500" />
                  <div className="h-1 w-3 rounded-full bg-teal-300" />
                  <div className="h-1 w-1.5 rounded-full bg-teal-200" />
                </div>

                <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
                  Take a step towards better health. Join our free health camp
                  and make your well-being a priority.
                </p>

              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-5 sm:p-8 md:p-10">

            {/* Section Heading */}
            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
                Camp Information
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-800">
                Event Details
              </h2>
            </div>

            {/* Information Cards */}
            <div className="grid gap-4 sm:grid-cols-2">

              {date && (
                <div className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg hover:shadow-teal-900/5">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    <CalendarDays size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">
                      Camp Date
                    </p>
                    <p className="mt-1 text-sm font-bold leading-6 text-slate-700">
                      {date}
                    </p>
                  </div>

                </div>
              )}

              {place && (
                <div className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg hover:shadow-teal-900/5">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    <MapPin size={22} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400">
                      Camp Location
                    </p>
                    <p className="mt-1 text-sm font-bold leading-6 text-slate-700">
                      {place}
                    </p>
                  </div>

                </div>
              )}

            </div>

            {/* Description */}
            {camp.description && (
              <div className="mt-9 rounded-2xl border border-slate-100 bg-[#fbfdfd] p-5 sm:p-6">

                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                    <HeartPulse size={20} />
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-teal-600">
                      Know More
                    </p>
                    <h2 className="text-lg font-bold text-slate-800">
                      About This Camp
                    </h2>
                  </div>
                </div>

                <p className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-[15px]">
                  {camp.description}
                </p>

              </div>
            )}

            {/* Registration */}
            <div className="mt-10 border-t border-slate-100 pt-8">

              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">
                  Join Us
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">
                  Camp Registration
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Fill in your details to register for this free health camp.
                </p>
              </div>

              {camp.date &&
              new Date(camp.date).toISOString().slice(0, 10) < todayDhaka() ? (
                <p className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm font-medium text-gray-600">
                  Ei camp-er registration bondho.
                </p>
              ) : camp.capacity > 0 &&
                (camp.registeredCount ?? 0) >= camp.capacity ? (
                <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-700">
                  Ei camp-er shob seat bhore geche.
                </p>
              ) : (
                <CampRegisterForm campId={id} />
              )}

            </div>

          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-7 flex items-center justify-center gap-2 text-center">
          <HeartPulse size={15} className="text-teal-500" />
          <p className="text-xs font-medium tracking-wide text-slate-400">
            Your health matters. Take a step towards a healthier life.
          </p>
        </div>

      </div>
    </main>
  );
}