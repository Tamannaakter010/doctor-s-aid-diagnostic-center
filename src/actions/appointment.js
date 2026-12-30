// src/actions/appointment.js
"use server";

import { validate } from "@/validations/common";
import { appointmentSchema } from "@/validations/appointment";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb"; // default export
import Doctor from "@/models/Doctor";
import Appointment from "@/models/Appointment";
import { generateSlots, isValidDateStr, todayDhaka } from "@/lib/slots";

const ACTIVE = ["pending", "confirmed"];

const toDate = (dateStr) => new Date(`${dateStr}T00:00:00Z`);

// Je slot gulo already booked
export async function getBookedSlots(doctorId, dateStr) {
  if (!mongoose.isValidObjectId(doctorId) || !isValidDateStr(dateStr)) return [];
  await dbConnect();
  const rows = await Appointment.find({
    doctor: doctorId,
    date: toDate(dateStr),
    status: { $in: ACTIVE },
  })
    .select("timeSlot")
    .lean();
  return rows.map((r) => r.timeSlot);
}

// Public: login chhara-o appointment neya jay
export async function createAppointment(data) {
  const { value, error } = validate(appointmentSchema, data);
  if (error) return { error };
  const { doctorId, date, timeSlot, patientName, phone, email, reason, gender, age } = value;
  if (date < todayDhaka()) return { error: "Appointments cannot be booked for past dates" };

  await dbConnect();
  const doctor = await Doctor.findOne({ _id: doctorId, isActive: true }).lean();
  if (!doctor) return { error: "Doctor paoa jayni" };

  if (!generateSlots(doctor, date).includes(timeSlot)) {
    return { error: "Ei shomoy ekhon available noy. Onno slot select korun." };
  }

  const taken = await Appointment.exists({
    doctor: doctorId,
    date: toDate(date),
    timeSlot,
    status: { $in: ACTIVE },
  });
  if (taken) return { error: "Ei slot-ti ei matro keu niye niyeche. Onno slot select korun." };

  const appt = await Appointment.create({
    doctor: doctorId,
    patientName,
    phone,
    email,
    age,
    gender,
    reason,
    date: toDate(date),
    timeSlot,
  });

  revalidatePath("/admin/appointments");
  return {
    success: true,
    ref: appt._id.toString().slice(-6).toUpperCase(),
    doctorName: doctor.name,
    date,
    timeSlot,
  };
}