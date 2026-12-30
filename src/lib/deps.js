// path: src/lib/deps.js
// Ager code er sathe jora dewar ekmatro jayga. Naam/path alada hole shudhu ekhane bodlan.
export { default as connectDB } from '@/lib/db';          // await connectDB()
export { getSession } from '@/lib/auth';                  // await getSession() -> { id, role } | null
export { default as Booking } from '@/models/Booking';    // { userId, amount, status, name, email, phone }