// src/lib/slots.js
// Appointment time-slot helpers. Server ar client dui jaygaytei use hoy (pure functions).

export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const SLOT_MINUTES = 30;

// Doctor-er kono schedule na thakle ei somoy dhora hobe. Chaile bodlan.
export const DEFAULT_RANGE = { from: "10:00", to: "17:00" };

const toMin = (t) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const toStr = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

// "2026-12-24" (Bangladesh time)
export function todayDhaka() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(new Date());
}

function nowMinutesDhaka() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour").value) % 24;
  const m = Number(parts.find((p) => p.type === "minute").value);
  return h * 60 + m;
}

export function isValidDateStr(s) {
  return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(new Date(`${s}T00:00:00Z`).getTime());
}

export function dayName(dateStr) {
  return DAY_NAMES[new Date(`${dateStr}T00:00:00Z`).getUTCDay()];
}

export function generateSlots(doctor, dateStr, { skipPast = true } = {}) {
  if (!doctor || !isValidDateStr(dateStr)) return [];
  const day = dayName(dateStr);
  const hasSchedule = Array.isArray(doctor.schedule) && doctor.schedule.length > 0;
  const ranges = hasSchedule ? doctor.schedule.filter((s) => s.day === day) : [DEFAULT_RANGE];

  const set = new Set();
  for (const r of ranges) {
    for (let t = toMin(r.from); t + SLOT_MINUTES <= toMin(r.to); t += SLOT_MINUTES) set.add(t);
  }
  let mins = [...set].sort((a, b) => a - b);

  if (skipPast && dateStr === todayDhaka()) {
    const now = nowMinutesDhaka();
    mins = mins.filter((t) => t > now);
  }
  return mins.map(toStr);
}

export function to12h(t) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${suffix}`;
}