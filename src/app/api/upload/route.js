import { v2 as cloudinary } from "cloudinary";
import { getSession } from "@/lib/apiAuth";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const MAX_SIZE = 2 * 1024 * 1024;

function isAllowed(buf) {
  const hex = buf.subarray(0, 12).toString("hex");
  return (
    hex.startsWith("ffd8ff") || // jpg
    hex.startsWith("89504e470d0a1a0a") || // png
    (hex.startsWith("52494646") && hex.slice(16) === "57454250") || // webp
    hex.startsWith("255044462d") // pdf
  );
}

export async function POST(request) {
  const session = await getSession();
  if (session?.role !== "admin") return Response.json({ error: "Forbidden" }, { status: 403 });

  const file = (await request.formData()).get("file"); // MILAN
  if (!file || typeof file === "string") return Response.json({ error: "No file" }, { status: 400 });
  if (file.size > MAX_SIZE) return Response.json({ error: "Max 2MB" }, { status: 413 });

  const buf = Buffer.from(await file.arrayBuffer());
  if (!isAllowed(buf)) return Response.json({ error: "Only JPG, PNG, WEBP, PDF" }, { status: 415 });

  const url = `data:${file.type};base64,${buf.toString("base64")}`;
  const result = await cloudinary.uploader.upload(url, { folder: "diagnostic-centre", resource_type: "auto" });
  return Response.json({ url: result.secure_url });
}