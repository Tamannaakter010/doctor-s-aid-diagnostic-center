// src/lib/queryUtils.js
// Small helpers shared by the public list-page services (offers, camps, doctors, jobs).

export const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const first = (v) => (Array.isArray(v) ? v[0] : v);

export const toNumber = (v) => {
  if (v === undefined || v === null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
};

// Mongo docs -> plain JSON (ObjectId/Date become strings) so they can go to client components
export const plain = (x) => JSON.parse(JSON.stringify(x));

// { $or: [{ field: /q/i }, ...] }
export const searchMatch = (q, fields) => {
  const rx = new RegExp(escapeRegex(q), "i");
  return { $or: fields.map((f) => ({ [f]: rx })) };
};

export function paging(params, total, pageSize) {
  const requested = Math.max(1, parseInt(first(params.page), 10) || 1);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return { page: Math.min(requested, totalPages), totalPages };
}

// distinct values of a field with counts, e.g. specialties, job types
export async function facet(Model, field, match = {}) {
  const rows = await Model.aggregate([
    { $match: match },
    { $group: { _id: `$${field}`, count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);
  return rows.filter((r) => r._id).map((r) => ({ value: String(r._id), count: r.count }));
}

export function summaryText({ total, page, pageSize, singular, plural }) {
  if (total === 0) return `No ${plural} found`;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  return `Showing ${from}–${to} of ${total} ${total === 1 ? singular : plural}`;
}

// fixed timezone so server and browser always print the same date
export function formatDate(value, options = { day: "numeric", month: "short", year: "numeric" }) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", ...options }).format(new Date(value));
}

// ---- added for Doctor / Career modules ----

export function toInt(value, fallback = 1) {
  const n = parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export function buildHref(base, params = {}, overrides = {}) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...params, ...overrides })) {
    if (v !== undefined && v !== null && v !== "") sp.set(k, String(v));
  }
  const qs = sp.toString();
  return qs ? `${base}?${qs}` : base;
}