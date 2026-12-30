import { z } from 'zod';

export const jobSchema = z.object({
  title: z.string().min(2),
  department: z.string().optional(),
  location: z.string().optional(),
  type: z.string().optional(),
  description: z.string().optional(),
  deadline: z.string().optional(),
});
