// src/validations/common.js
import { z } from "zod";

export const text = (max = 200) => z.coerce.string().trim().max(max, "Lekha onek boro").default("");
export const required = (msg, max = 200) => z.string({ error: msg }).trim().min(1, msg).max(max, "Lekha onek boro");
export const phone = z
  .string({ error: "Mobile number din" })
  .transform((v) => v.replace(/[\s-]/g, ""))
  .pipe(z.string().regex(/^(?:\+?88)?01[3-9]\d{8}$/, "Valid mobile number din (01XXXXXXXXX)"));
export const email = z.string().trim().toLowerCase().pipe(z.union([z.literal(""), z.email("Valid email din")])).default("");
export const date = z.iso.date("Valid date din");

export function validate(schema, data) {
  const r = schema.safeParse(data ?? {});
  return r.success ? { value: r.data } : { error: r.error.issues[0].message };
}