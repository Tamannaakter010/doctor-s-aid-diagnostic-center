// src/validations/camp.js
import { z } from "zod";
import { text, required, phone, date } from "./common";

export const campSchema = z.object({
  title: required("Title din"),
  date,
  time: text(),
  location: required("Location din"),
  description: text(3000),
  image: text(1000),
  capacity: z.coerce.number("Capacity number din").int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const campRegistrationSchema = z.object({
  name: required("Apnar naam din", 100),
  phone,
  age: z.coerce.number("Valid age din").int().min(1, "Valid age din").max(130, "Valid age din"),
  address: text(300),
});