// src/validations/doctor.js
import { z } from "zod";
import { text, required } from "./common";

const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

export const doctorSchema = z.object({
  name: required("Name is required", 100),
  specialty: required("Specialty is required", 100),
  designation: text(),
  qualifications: text(500),
  experience: z.coerce.number().min(0, "Experience cannot be negative").catch(0),
  fee: z.preprocess((v) => Number(v) || 0, z.number().min(0, "Fee cannot be negative")),
  gender: z.enum(["male", "female", "other"]).catch("male"),
  bio: text(3000),
  image: text(1000),
  chamber: text(),
  // adhakhechra row baad jabe
  schedule: z
    .array(z.any())
    .catch([])
    .transform((rows) =>
      rows.filter((s) => DAYS.includes(s?.day) && s.from && s.to).map(({ day, from, to }) => ({ day, from, to }))
    ),
  isActive: z.boolean().catch(true),
});