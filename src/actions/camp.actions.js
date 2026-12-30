// src/actions/camp.actions.js
"use server";

import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb";
import { requireRole } from "@/lib/session";
import { getSession } from "@/lib/auth";
import { todayDhaka } from "@/lib/slots";
import Camp from "@/models/Camp";
import CampRegistration from "@/models/CampRegistration";
import { campSchema, campRegistrationSchema } from "@/validations/camp";
import { validate } from "@/validations/common";

export async function saveCamp(id, data) {
  await requireRole("admin");
  const { value, error } = validate(campSchema, data);
  if (error) return { error };
  if (id && !mongoose.isValidObjectId(id)) return { error: "Camp paoa jayni" };
  await dbConnect();
  const doc = { ...value, date: new Date(`${value.date}T00:00:00Z`) };
  const camp = id ? await Camp.findByIdAndUpdate(id, doc) : await Camp.create(doc);
  if (!camp) return { error: "Camp paoa jayni" };
  revalidatePath("/free-camp");
  revalidatePath("/admin/camps");
  return { success: true };
}

export async function registerForCamp(campId, data) {
  const { value, error } = validate(campRegistrationSchema, data);
  if (error) return { error };
  if (!mongoose.isValidObjectId(campId)) return { error: "Camp paoa jayni" };
  await dbConnect();
  const camp = await Camp.findOne({ _id: campId, isActive: { $ne: false } }).lean();
  if (!camp) return { error: "Camp paoa jayni" };

  // date string ba Date, duitai cholbe
  const campDate = camp.date ? new Date(camp.date) : null;
  if (
    campDate &&
    !Number.isNaN(campDate.getTime()) &&
    campDate.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" }) < todayDhaka()
  ) {
    return { error: "Registration bondho" };
  }

  if (await CampRegistration.exists({ camp: campId, phone: value.phone })) {
    return { error: "Ei number diye age-i registration kora hoyeche" };
  }
  // seat ek dhape count hoy, tai capacity-r beshi hobe na
  const seat = await Camp.updateOne(
    {
      _id: campId,
      $expr: {
        $or: [
          { $lte: [{ $ifNull: ["$capacity", 0] }, 0] },
          { $lt: [{ $ifNull: ["$registeredCount", 0] }, "$capacity"] },
        ],
      },
    },
    { $inc: { registeredCount: 1 } }
  );
  if (!seat.modifiedCount) return { error: "Shob seat bhore geche" };

  try {
    const session = await getSession();
    await CampRegistration.create({ ...value, camp: campId, user: session?.id });
  } catch (err) {
    // registration save na hole seat ferot dao
    await Camp.updateOne({ _id: campId }, { $inc: { registeredCount: -1 } });
    console.error(err);
    return { error: "Registration hoyni, abar cheshta korun" };
  }

  revalidatePath(`/free-camp/${campId}`);
  return { success: true };
}