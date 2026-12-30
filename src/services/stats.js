// src/services/stats.js
import dbConnect from "@/lib/mongodb";
import Doctor from "@/models/Doctor";
import Vaccine from "@/models/Vaccine";
import Job from "@/models/Job";
import JobApplication from "@/models/JobApplication";
import Appointment from "@/models/Appointment";

const TZ = "Asia/Dhaka";

// YYYY-MM-DD in Dhaka time
const dayKey = (date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(date);

export async function getDashboardStats() {
  await dbConnect();

  const now = Date.now();
  const days = Array.from({ length: 7 }, (_, i) =>
    dayKey(new Date(now - (6 - i) * 86400000))
  );
  const since = new Date(`${days[0]}T00:00:00+06:00`);

  const [doctors, vaccines, jobs, applications, appointments, daily] =
    await Promise.all([
      Doctor.countDocuments(),
      Vaccine.countDocuments(),
      Job.countDocuments(),
      JobApplication.countDocuments(),
      Appointment.countDocuments(),
      // needs { timestamps: true } in the Appointment schema
      Appointment.aggregate([
        { $match: { createdAt: { $gte: since } } },
        {
          $group: {
            _id: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$createdAt",
                timezone: TZ,
              },
            },
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

  const byDay = new Map(daily.map((d) => [d._id, d.count]));

  return {
    totals: { doctors, vaccines, jobs, applications, appointments },
    week: days.map((date) => ({ date, count: byDay.get(date) ?? 0 })),
  };
}