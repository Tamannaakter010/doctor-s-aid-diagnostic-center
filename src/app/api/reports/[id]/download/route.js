// src/app/api/reports/[id]/download/route.js
import { isValidObjectId } from "mongoose";
import dbConnect from "@/lib/db"; // MILAN
import Report from "@/models/Report";
import { v2 as cloudinary } from "cloudinary";
import "@/lib/upload"; // cloudinary config
import { getSession } from "@/lib/apiAuth";

export async function GET(request, { params }) {
  const session = await getSession();
  if (!session) return new Response("Unauthorized", { status: 401 });

  const { id } = await params;
  if (!isValidObjectId(id)) return new Response("Not found", { status: 404 });

  await dbConnect();
  const report = await Report.findById(id);
  const isOwner = report && String(report.patient) === String(session.id); // MILAN
  if (!report || (session.role !== "admin" && !isOwner)) {
    return new Response("Not found", { status: 404 });
  }

  // purono report-e shudhu fileUrl ache
  const publicId = report.get("filePublicId");
  const url = publicId
    ? cloudinary.url(publicId, { resource_type: "raw", type: "authenticated", sign_url: true, secure: true })
    : report.get("fileUrl");
  const file = await fetch(url);
  if (!file.ok) return new Response("File unavailable", { status: 502 });

  return new Response(file.body, {
    headers: {
      "Content-Type": file.headers.get("content-type") || "application/pdf",
      "Content-Disposition": `attachment; filename="report-${id}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}