// src/services/appointment.js
import dbConnect from "@/lib/mongodb"; // default export (doctor/job service-er moto)
import Doctor from "@/models/Doctor";

export async function getBookableDoctors() {
  await dbConnect();
  const docs = await Doctor.find({ isActive: true })
    .sort({ name: 1 })
    .select("name specialty designation fee image schedule")
    .lean();
  return JSON.parse(JSON.stringify(docs));
}