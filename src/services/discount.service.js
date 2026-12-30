import connectDB from '@/lib/mongodb';
import Discount from '@/models/Discount';

export function calculateDiscount(discount, subtotal) {
  let amount = discount.type === 'PERCENT' ? (subtotal * discount.value) / 100 : discount.value;
  if (discount.maxDiscount) amount = Math.min(amount, discount.maxDiscount);
  return Math.min(Math.round(amount), subtotal);
}

export async function validateCoupon(code, subtotal) {
  await connectDB();
  const d = await Discount.findOne({ code: code.toUpperCase(), isActive: true });
  if (!d) return { valid: false, message: 'Invalid coupon' };
  const now = new Date();
  if (d.startsAt && d.startsAt > now) return { valid: false, message: 'Coupon not started' };
  if (d.expiresAt && d.expiresAt < now) return { valid: false, message: 'Coupon expired' };
  if (d.usageLimit && d.usedCount >= d.usageLimit) return { valid: false, message: 'Usage limit reached' };
  if (subtotal < d.minAmount) return { valid: false, message: 'Minimum amount is ' + d.minAmount };
  const discountAmount = calculateDiscount(d, subtotal);
  return { valid: true, code: d.code, discountAmount, total: subtotal - discountAmount };
}
