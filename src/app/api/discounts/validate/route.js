import { NextResponse } from 'next/server';
import { validateCoupon } from '@/services/discount.service';

export async function POST(request) {
  const { code, subtotal } = await request.json();
  return NextResponse.json(await validateCoupon(code, Number(subtotal)));
}
