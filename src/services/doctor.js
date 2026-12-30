// src/services/doctor.js
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb"; // default export assumed; adjust if yours is named
import Doctor from "@/models/Doctor";
import { escapeRegex, toInt } from "@/lib/queryUtils";

export const DOCTORS_PAGE_SIZE = 12;

const SORTS = {
  name: { name: 1 },
  experience: { experience: -1, name: 1 },
  fee: { fee: 1, name: 1 },
};

const serialize = (v) => JSON.parse(JSON.stringify(v));

export async function getDoctorsPage(searchParams = {}, { includeInactive = false } = {}) {
  await dbConnect();

  const { q, specialty, sort = "name" } = searchParams;
  const page = toInt(searchParams.page, 1);

  const filter = {};
  if (!includeInactive) filter.isActive = true;
  if (specialty) filter.specialty = specialty;
  if (q) filter.name = { $regex: escapeRegex(q), $options: "i" };

  const baseActive = includeInactive ? {} : { isActive: true };

  const [doctors, total, specialties] = await Promise.all([
    Doctor.find(filter)
      .sort(SORTS[sort] || SORTS.name)
      .skip((page - 1) * DOCTORS_PAGE_SIZE)
      .limit(DOCTORS_PAGE_SIZE)
      .lean(),
    Doctor.countDocuments(filter),
    Doctor.distinct("specialty", baseActive),
  ]);

  return {
    doctors: serialize(doctors),
    total,
    page,
    pages: Math.max(Math.ceil(total / DOCTORS_PAGE_SIZE), 1),
    pageSize: DOCTORS_PAGE_SIZE,
    specialties: specialties.sort(),
  };
}

export async function getDoctorById(id, { includeInactive = false } = {}) {
  if (!mongoose.isValidObjectId(id)) return null;
  await dbConnect();
  const filter = { _id: id };
  if (!includeInactive) filter.isActive = true;
  const doctor = await Doctor.findOne(filter).lean();
  return doctor ? serialize(doctor) : null;
}

export async function getFeaturedDoctors(limit = 4) {
  await dbConnect();
  const docs = await Doctor.find({ isActive: true }).sort({ experience: -1 }).limit(limit).lean();
  return serialize(docs);
}