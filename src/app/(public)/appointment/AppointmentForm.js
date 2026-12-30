
// src/app/(public)/appointment/AppointmentForm.js

"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { createAppointment, getBookedSlots } from "@/actions/appointment";
import { dayName, generateSlots, to12h } from "@/lib/slots";
import {
  CalendarDays,
  Clock,
  UserRound,
  Phone,
  Mail,
  HeartPulse,
  Stethoscope,
  GraduationCap,
  Wallet,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CalendarCheck,
  ClipboardList,
  User,
} from "lucide-react";

const field =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50";

const label =
  "mb-2 block text-sm font-semibold text-slate-700";

const steps = [
  { number: 1, title: "Doctor & Date", icon: Stethoscope },
  { number: 2, title: "Time Slot", icon: Clock },
  { number: 3, title: "Patient Details", icon: UserRound },
];

export default function AppointmentForm({
  doctors,
  today,
  initialDoctorId = "",
}) {
  const [pending, start] = useTransition();
  const [doctorId, setDoctorId] = useState(initialDoctorId);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [loaded, setLoaded] = useState({ key: "", slots: [] });
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);

  const [patient, setPatient] = useState({
    patientName: "",
    phone: "",
    email: "",
    age: "",
    gender: "male",
    reason: "",
  });

  const doctor = useMemo(
    () => doctors.find((d) => d._id === doctorId),
    [doctors, doctorId]
  );

  const slots = useMemo(
    () => (doctor && date ? generateSlots(doctor, date) : []),
    [doctor, date]
  );

  const workDays = useMemo(
    () => [...new Set((doctor?.schedule || []).map((s) => s.day))].join(", "),
    [doctor]
  );

  const key = doctorId && date ? `${doctorId}|${date}` : "";
  const loadingSlots = Boolean(key) && loaded.key !== key;
  const booked = loaded.key === key ? loaded.slots : [];

  useEffect(() => {
    if (!key) return;

    let cancelled = false;
    const done = (slots) =>
      !cancelled && setLoaded({ key, slots });

    getBookedSlots(doctorId, date).then(done, () => done([]));

    return () => {
      cancelled = true;
    };
  }, [key, doctorId, date]);

  function resetSlots() {
    setSlot("");
    setLoaded({ key: "", slots: [] });
  }

  const setP = (k) => (e) =>
    setPatient((p) => ({ ...p, [k]: e.target.value }));

  function onSubmit(e) {
    e.preventDefault();
    setError("");

    start(async () => {
      const res = await createAppointment({
        doctorId,
        date,
        timeSlot: slot,
        ...patient,
      });

      if (res?.error) {
        setError(res.error);

        if (doctorId && date) {
          setLoaded({
            key,
            slots: await getBookedSlots(doctorId, date),
          });
        }

        setSlot("");
        return;
      }

      setDone(res);
    });
  }

  // Success Screen
  if (done) {
    return (
      <div className="overflow-hidden rounded-[28px] border border-emerald-100 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.06)]">

        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-blue-50 px-6 py-12 text-center sm:px-10">

          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-emerald-100/40" />

          <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_10px_30px_rgba(16,185,129,0.25)]">
            <CheckCircle2 size={42} strokeWidth={1.8} />
          </div>

          <div className="relative mt-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-700 shadow-sm">
              <Sparkles size={14} />
              Successfully Submitted
            </span>

            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Appointment Request Submitted!
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
              Thank you for choosing our Diagnostic Centre. Our team will
              contact you by phone to confirm your appointment.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-lg px-5 pb-8 sm:px-8">

          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-slate-50/80 px-5 py-4">
              <h3 className="flex items-center gap-2 font-bold text-slate-800">
                <ClipboardList size={18} className="text-blue-600" />
                Appointment Summary
              </h3>
            </div>

            <dl className="divide-y divide-slate-100 text-sm">
              {[
                ["Reference", done.ref],
                ["Doctor", done.doctorName],
                ["Date", done.date],
                ["Time", to12h(done.timeSlot)],
              ].map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <dt className="text-slate-500">{key}</dt>
                  <dd className="text-right font-bold text-slate-800">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <button
            type="button"
            onClick={() => {
              setDone(null);
              setDate("");
              resetSlots();
              setError("");
            }}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            <CalendarCheck size={18} />
            Book Another Appointment
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7">

      {/* Progress Header */}
      <div className="rounded-2xl border border-blue-100/70 bg-gradient-to-r from-blue-50/80 via-white to-emerald-50/60 p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Book Your Appointment
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Complete the following steps to schedule your visit.
            </p>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
            <CalendarCheck size={23} />
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {steps.map((step) => {
            const Icon = step.icon;

            const active =
              step.number === 1
                ? Boolean(doctorId)
                : step.number === 2
                ? Boolean(slot)
                : Boolean(patient.patientName && patient.phone);

            return (
              <div
                key={step.number}
                className={[
                  "flex items-center gap-2 rounded-xl border p-2.5 transition sm:p-3",
                  active
                    ? "border-blue-200 bg-white shadow-sm"
                    : "border-transparent bg-white/50",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                    active
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-400",
                  ].join(" ")}
                >
                  {active ? (
                    <CheckCircle2 size={17} />
                  ) : (
                    <Icon size={16} />
                  )}
                </span>

                <span className="hidden text-[11px] font-bold text-slate-700 sm:block">
                  {step.title}
                </span>
                <span className="text-[11px] font-bold text-slate-700 sm:hidden">
                  {step.number}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-4 text-sm text-red-700">
          <span className="font-bold">!</span>
          <p>{error}</p>
        </div>
      )}

      {/* Step 1 */}
      <fieldset className="space-y-5 rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_5px_25px_rgba(15,23,42,0.025)] sm:p-7">

        <legend className="sr-only">Select Doctor and Date</legend>

        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Stethoscope size={22} />
          </span>

          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Doctor & Appointment Date
            </h3>
            <p className="text-xs text-slate-500">
              Choose your preferred specialist and visit date.
            </p>
          </div>
        </div>

        <div>
          <label className={label}>Select Doctor *</label>

          <select
            className={field}
            value={doctorId}
            onChange={(e) => {
              setDoctorId(e.target.value);
              resetSlots();
            }}
            required
          >
            <option value="">Select a Doctor</option>

            {doctors.map((d) => (
              <option key={d._id} value={d._id}>
                {d.name} — {d.specialty}
              </option>
            ))}
          </select>
        </div>

        {doctor && (
          <div className="rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50/70 to-emerald-50/50 p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <User size={19} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-800">
                  {doctor.name}
                </p>

                <p className="mt-1 text-xs text-blue-700">
                  {doctor.specialty}
                </p>

                {doctor.designation && (
                  <p className="mt-1 text-xs text-slate-500">
                    {doctor.designation}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 grid gap-3 border-t border-blue-100 pt-3 sm:grid-cols-2">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Wallet size={15} className="text-emerald-600" />
                Consultation Fee:
                <strong className="text-slate-800">
                  ৳{doctor.fee}
                </strong>
              </div>

              {workDays && (
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <CalendarDays size={15} className="text-blue-600" />
                  <span className="font-medium">{workDays}</span>
                </div>
              )}
            </div>
          </div>
        )}

        <div>
          <label className={label}>Appointment Date *</label>

          <div className="relative">
            <CalendarDays
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-blue-500"
            />

            <input
              type="date"
              className={`${field} pl-11`}
              value={date}
              min={today}
              onChange={(e) => {
                setDate(e.target.value);
                resetSlots();
              }}
              required
              disabled={!doctorId}
            />
          </div>

          {!doctorId && (
            <p className="mt-2 text-xs text-slate-400">
              Please select a doctor first.
            </p>
          )}
        </div>
      </fieldset>

      {/* Step 2 */}
      <fieldset className="space-y-5 rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_5px_25px_rgba(15,23,42,0.025)] sm:p-7">

        <legend className="sr-only">Select Appointment Time</legend>

        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Clock size={22} />
          </span>

          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Select Appointment Time
            </h3>
            <p className="text-xs text-slate-500">
              Choose an available time slot.
            </p>
          </div>
        </div>

        {/* Slot Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full border border-slate-300 bg-white" />
            Available
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-600" />
            Selected
          </div>

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-slate-200" />
            Booked
          </div>
        </div>

        {!doctorId || !date ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-5 py-9 text-center">
            <CalendarDays size={30} className="text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-slate-600">
              Select a Doctor & Date
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Available time slots will appear here.
            </p>
          </div>
        ) : loadingSlots ? (
          <div className="flex items-center justify-center gap-3 rounded-xl bg-blue-50/60 py-8 text-sm font-medium text-blue-700">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
            Loading available time slots...
          </div>
        ) : slots.length === 0 ? (
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-5">
            <div className="flex items-start gap-3">
              <Clock size={20} className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <p className="text-sm font-bold text-amber-900">
                  No Available Time Slots
                </p>
                <p className="mt-1 text-xs leading-6 text-amber-800">
                  {doctor?.name} is not available on {dayName(date)} or
                  todays available appointment times have ended.
                  {workDays && <> Available Days: {workDays}.</>}
                  {" "}Please select another date.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
            {slots.map((t) => {
              const taken = booked.includes(t);
              const active = slot === t;

              return (
                <button
                  key={t}
                  type="button"
                  disabled={taken}
                  onClick={() => setSlot(t)}
                  className={[
                    "rounded-xl border px-2 py-3 text-sm font-semibold transition-all duration-200",
                    taken
                      ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through"
                      : active
                      ? "border-blue-600 bg-gradient-to-br from-blue-600 to-emerald-600 text-white shadow-md shadow-blue-500/20"
                      : "border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700",
                  ].join(" ")}
                >
                  {to12h(t)}
                </button>
              );
            })}
          </div>
        )}

        {slot && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <CheckCircle2 size={18} />
            Selected Time:
            <strong>{to12h(slot)}</strong>
          </div>
        )}
      </fieldset>

      {/* Step 3 */}
      <fieldset className="space-y-5 rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_5px_25px_rgba(15,23,42,0.025)] sm:p-7">

        <legend className="sr-only">Patient Information</legend>

        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <UserRound size={22} />
          </span>

          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Patient Information
            </h3>
            <p className="text-xs text-slate-500">
              Enter your personal and contact details.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          {/* Patient Name */}
          <div>
            <label className={label}>Patient Name *</label>
            <div className="relative">
              <UserRound
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                className={`${field} pl-11`}
                value={patient.patientName}
                onChange={setP("patientName")}
                placeholder="Enter patient name"
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className={label}>Mobile Number *</label>
            <div className="relative">
              <Phone
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                className={`${field} pl-11`}
                value={patient.phone}
                onChange={setP("phone")}
                placeholder="01XXXXXXXXX"
                inputMode="tel"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className={label}>Email Address (Optional)</label>
            <div className="relative">
              <Mail
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="email"
                className={`${field} pl-11`}
                value={patient.email}
                onChange={setP("email")}
                placeholder="example@email.com"
              />
            </div>
          </div>

          {/* Age and Gender */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Age</label>
              <input
                type="number"
                min="0"
                max="130"
                className={field}
                value={patient.age}
                onChange={setP("age")}
                placeholder="Age"
              />
            </div>

            <div>
              <label className={label}>Gender</label>
              <select
                className={field}
                value={patient.gender}
                onChange={setP("gender")}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Health Problem */}
        <div>
          <label className={label}>
            Health Problem / Reason
            <span className="ml-1 font-normal text-slate-400">
              (Optional)
            </span>
          </label>

          <textarea
            rows={4}
            className={`${field} resize-none`}
            value={patient.reason}
            onChange={setP("reason")}
            placeholder="Briefly describe your health concern..."
          />
        </div>
      </fieldset>

      {/* Submit Section */}
      <div className="overflow-hidden rounded-[22px] border border-blue-100 bg-gradient-to-br from-blue-50/80 via-white to-emerald-50/70 p-5 sm:p-7">

        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
            <ShieldCheck size={21} />
          </span>

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Your Health, Our Priority
            </h3>
            <p className="mt-1 text-xs leading-6 text-slate-500">
              Please review your information before submitting. Our team
              will contact you to confirm your appointment.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={pending || !slot}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {pending ? (
            <>
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Submitting Appointment...
            </>
          ) : (
            <>
              <CalendarCheck size={19} />
              {slot
                ? "Confirm Appointment"
                : "Select a Time Slot to Continue"}
              {slot && <ArrowRight size={18} />}
            </>
          )}
        </button>

        <p className="mt-3 text-center text-[11px] text-slate-400">
          <ShieldCheck size={12} className="mr-1 inline" />
          Your information is handled securely.
        </p>
      </div>
    </form>
  );
}
