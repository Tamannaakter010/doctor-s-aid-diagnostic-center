// src/actions/vaccine.js
"use server";

import { validate } from "@/validations/common";
import { vaccineSchema } from "@/validations/vaccine";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb"; // default export
import { requireRole } from "@/lib/session";
import Vaccine from "@/models/Vaccine";

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function uniqueSlug(name, excludeId) {
  const base = slugify(name) || "vaccine";
  let slug = base;
  let n = 1;
  while (await Vaccine.exists({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })) {
    n += 1;
    slug = `${base}-${n}`;
  }
  return slug;
}

const clean = (data) => validate(vaccineSchema, data);

function refresh(slug) {
  revalidatePath("/vaccines");
  revalidatePath("/admin/vaccines");
  if (slug) revalidatePath(`/vaccines/${slug}`);
}

export async function createVaccine(data) {
  await requireRole("admin");
  const { value, error } = clean(data);
  if (error) return { error };
  await dbConnect();
  const slug = await uniqueSlug(value.name);
  const v = await Vaccine.create({ ...value, slug });
  refresh(v.slug);
  return { success: true, id: v._id.toString() };
}

export async function updateVaccine(id, data) {
  await requireRole("admin");
  const { value, error } = clean(data);
  if (error) return { error };
  await dbConnect();
  // slug ta bodlai na, jate purono link na bhange
  const v = await Vaccine.findByIdAndUpdate(id, value, { new: true });
  if (!v) return { error: "Vaccine not found" };
  refresh(v.slug);
  return { success: true };
}

export async function toggleVaccineActive(id) {
  await requireRole("admin");
  await dbConnect();
  const v = await Vaccine.findById(id);
  if (!v) return { error: "Vaccine not found" };
  v.isActive = !v.isActive;
  await v.save();
  refresh(v.slug);
  return { success: true, isActive: v.isActive };
}

export async function deleteVaccine(id) {
  await requireRole("admin");
  await dbConnect();
  const v = await Vaccine.findByIdAndDelete(id);
  refresh(v?.slug);
  return { success: true };
}