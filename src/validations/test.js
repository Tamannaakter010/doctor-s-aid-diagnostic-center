import { z } from 'zod';

export const testSchema = z.object({
  name: z.string().min(2),
  category: z.string().optional(),
  description: z.string().optional(),
  price: z.coerce.number().positive(),
  discountPrice: z.coerce.number().optional(),
  sampleType: z.string().optional(),
  reportTime: z.string().optional(),
  fasting: z.boolean().optional(),
  isPopular: z.boolean().optional(),
});
