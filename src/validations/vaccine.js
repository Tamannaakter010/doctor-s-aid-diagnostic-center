// src/validations/vaccine.js
import { z } from "zod";
import { text, required } from "./common";

export const vaccineSchema = z.object({
  name: required("Name is required", 150),
  category: text(),
  ageGroup: text(),
  doses: z.coerce.number().int().min(1).catch(1),
  price: z.preprocess((v) => Number(v) || 0, z.number().min(0, "Price cannot be negative")),
  description: text(3000),
  schedule: text(2000),
  precautions: text(2000),
  image: text(1000),
  isActive: z.boolean().catch(true),
});