// src/validations/appointment.js
import { z } from "zod";
import { text, required, phone, email, date } from "./common";

export const appointmentSchema = z.object({
  doctorId: z.string({ error: "Please select a doctor" }).regex(/^[a-f\d]{24}$/i, "Please select a doctor"),
  date,
  timeSlot: required("Please select a time slot"),
  patientName: required("Please enter the patient's name", 100),
  phone,
  email,
  reason: text(1000),
  gender: z.enum(["male", "female", "other"]).catch("male"),
  age: z.preprocess((v) => (v === "" || v == null ? null : Number(v)), z.number("Valid age din").min(0).max(130).nullable()),
});