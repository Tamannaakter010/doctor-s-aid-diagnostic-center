import { z } from 'zod';

export const bookingSchema = z.object({
  testIds: z.array(z.string()).min(1),
  couponCode: z.string().optional(),
  slotDate: z.string().optional(),
  slotTime: z.string().optional(),
});
