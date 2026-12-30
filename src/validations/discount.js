import { z } from 'zod';

export const discountSchema = z.object({
  code: z.string().min(3),
  type: z.enum(['PERCENT', 'FLAT']),
  value: z.coerce.number().positive(),
  minAmount: z.coerce.number().optional(),
  maxDiscount: z.coerce.number().optional(),
  usageLimit: z.coerce.number().optional(),
  expiresAt: z.string().optional(),
});
