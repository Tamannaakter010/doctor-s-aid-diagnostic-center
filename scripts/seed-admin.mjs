// scripts/seed-admin.mjs
// Run: node --env-file=.env scripts/seed-admin.mjs
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
  console.error("Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD (min 8) in .env");
  process.exit(1);
}

await mongoose.connect(MONGODB_URI);

await mongoose.connection.collection("users").updateOne(
  { email: ADMIN_EMAIL.trim().toLowerCase() },
  {
    $set: {
      name: "Admin",
      role: "admin",
      password: await bcrypt.hash(ADMIN_PASSWORD, 10),
      updatedAt: new Date(),
    },
    $setOnInsert: { createdAt: new Date() },
  },
  { upsert: true }
);

console.log("Admin ready:", ADMIN_EMAIL);
await mongoose.disconnect();