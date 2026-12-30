// src/app/api/payment/ipn/route.js
import { NextResponse } from "next/server";
import { confirmPayment } from "@/lib/sslcommerz";

export async function POST(req) {
  const ok = await confirmPayment(await req.formData());
  return NextResponse.json({ ok }, { status: ok ? 200 : 400 });
}