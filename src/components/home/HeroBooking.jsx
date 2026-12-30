'use client';
// src/components/home/HeroBooking.jsx

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const field =
  'mt-1 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-teal-500';

export default function HeroBooking({ doctors, today }) {
  const router = useRouter();
  const [department, setDepartment] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');

  const departments = [...new Set(doctors.map((d) => d.specialty).filter(Boolean))];
  const list = department ? doctors.filter((d) => d.specialty === department) : doctors;

  function onSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (doctorId) params.set('doctor', doctorId);
    if (date) params.set('date', date);
    router.push(`/appointment?${params}`);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-3 rounded-2xl border border-white/70 bg-white/60 p-4 shadow-lg backdrop-blur-md sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
    >
      <label className="text-sm font-semibold text-slate-800">
        Department
        <select
          className={field}
          value={department}
          onChange={(e) => {
            setDepartment(e.target.value);
            setDoctorId('');
          }}
        >
          <option value="">All Departments</option>
          {departments.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </label>

      <label className="text-sm font-semibold text-slate-800">
        Doctor
        <select className={field} value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
          <option value="">Select a Doctor</option>
          {list.map((d) => (
            <option key={d._id} value={d._id}>{d.name}</option>
          ))}
        </select>
      </label>

      <label className="text-sm font-semibold text-slate-800">
        Date
        <input
          type="date"
          className={field}
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>

      <button className="h-11 rounded-full bg-teal-600 px-7 text-sm font-semibold text-white shadow hover:bg-teal-700">
        Book Now
      </button>
    </form>
  );
}