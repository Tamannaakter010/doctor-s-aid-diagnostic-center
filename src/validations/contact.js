// src/validations/contact.js
import { z } from "zod";
import { required, email, text } from "./common";

export const contactSchema = z.object({
  name: required("Naam din", 100),
  email: email.refine(Boolean, "Email din"),
  phone: text(20),
  message: required("Message likhun", 3000),
});