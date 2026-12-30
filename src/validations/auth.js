import { z } from 'zod';                                   // Zod: input check korar library

export const registerSchema = z.object({                   // register form-er rule
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),        // email format check
  phone: z.string().min(11, 'Invalid phone').max(14, 'Invalid phone').optional().or(z.literal('')), // phone optional, faka string-o cholbe
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const forgotSchema = z.object({                     // forgot password-e shudhu email
  email: z.string().email('Invalid email address'),
});

export const resetSchema = z.object({                      // reset-e token + notun password
  token: z.string().min(10),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});