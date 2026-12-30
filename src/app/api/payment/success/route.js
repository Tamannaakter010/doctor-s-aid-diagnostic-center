// src/app/api/payment/success/route.js
import { NextResponse } from "next/server";
import { confirmPayment, appUrl } from "@/lib/sslcommerz";

export async function POST(req) {
  const ok = await confirmPayment(await req.formData());
  return NextResponse.redirect(appUrl(ok ? "/payment/success" : "/payment/fail"), 303);
}