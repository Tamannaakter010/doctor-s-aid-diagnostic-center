// src/app/api/contact/route.js
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Message from "@/models/Message";
import { contactSchema } from "@/validations/contact";
import { validate } from "@/validations/common";

export async function POST(request) {
  const { value, error } = validate(contactSchema, await request.json().catch(() => null));
  if (error) return NextResponse.json({ error }, { status: 400 });
  await dbConnect();
  await Message.create(value);
  return NextResponse.json({ ok: true });
}