// src/app/api/reports/route.js
import { randomUUID } from "node:crypto";
import { isValidObjectId, Types } from "mongoose";
import dbConnect from "@/lib/mongodb";
import Report from "@/models/Report";
import User from "@/models/User";
import { getSession } from "@/lib/apiAuth";
import { uploadBuffer } from "@/lib/upload";

const MAX_SIZE = 4 * 1024 * 1024;
const fail = (error, status = 400) => Response.json({ error }, { status });

export async function POST(request) {
  const session = await getSession();
  if (session?.role !== "admin") return fail("Forbidden", 403);

  const form = await request.formData();
  const patient = String(form.get("patient") || "");
  const title = String(form.get("title") || "").trim();
  const file = form.get("file");

  if (!isValidObjectId(patient)) return fail("Patient select korun");
  if (!title) return fail("Title din");
  if (!file || typeof file === "string") return fail("PDF file din");
  if (file.size > MAX_SIZE) return fail("Max 4MB", 413);
  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.subarray(0, 5).toString() !== "%PDF-") return fail("Shudhu PDF", 415);

  await dbConnect();
  if (!(await User.exists({ _id: patient, role: "patient" }))) return fail("Patient paoa jayni");

  // authenticated = signed link chhara file khola jay na
  const uploaded = await uploadBuffer(buf, {
    resource_type: "raw",
    type: "authenticated",
    public_id: `reports/${randomUUID()}.pdf`,
  });

  const id = new Types.ObjectId();
  await Report.create({
    _id: id,
    patient,
    title,
    filePublicId: uploaded.public_id,
    fileUrl: `/api/reports/${id}/download`,
  });
  return Response.json({ ok: true });
}