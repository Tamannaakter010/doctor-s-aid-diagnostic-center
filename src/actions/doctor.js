// src/actions/doctor.js
"use server";

import { validate } from "@/validations/common";
import { doctorSchema } from "@/validations/doctor";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb"; // default export assumed; adjust if yours is named
import { requireRole } from "@/lib/session";
import Doctor from "@/models/Doctor";

const clean = (data) => validate(doctorSchema, data);

function refresh(id) {
  revalidatePath("/doctors");
  revalidatePath("/admin/doctors");
  if (id) {
    revalidatePath(`/doctors/${id}`);
    revalidatePath(`/admin/doctors/${id}/edit`);
  }
}

export async function createDoctor(data) {
  await requireRole("admin");
  const { value, error } = clean(data);
  if (error) return { error };
  await dbConnect();
  const doc = await Doctor.create(value);
  refresh(doc._id.toString());
  return { success: true, id: doc._id.toString() };
}

export async function updateDoctor(id, data) {
  await requireRole("admin");
  const { value, error } = clean(data);
  if (error) return { error };
  await dbConnect();
  const doc = await Doctor.findByIdAndUpdate(id, value, { new: true });
  if (!doc) return { error: "Doctor not found" };
  refresh(id);
  return { success: true };
}

export async function toggleDoctorActive(id) {
  await requireRole("admin");
  await dbConnect();
  const doc = await Doctor.findById(id);
  if (!doc) return { error: "Doctor not found" };
  doc.isActive = !doc.isActive;
  await doc.save();
  refresh(id);
  return { success: true, isActive: doc.isActive };
}

export async function deleteDoctor(id) {
  await requireRole("admin");
  await dbConnect();
  await Doctor.findByIdAndDelete(id);
  refresh(id);
  return { success: true };
}