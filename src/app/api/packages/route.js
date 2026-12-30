import { NextResponse } from "next/server";
import { getPackagesPage } from "@/services/package";

// GET /api/packages?q=&sort=&page=&min=&max=&mintests=&popular=1
export async function GET(request) {
  try {
    const params = Object.fromEntries(request.nextUrl.searchParams);
    const data = await getPackagesPage(params);
    return NextResponse.json({ success: true, ...data });
  } catch (error) {
    console.error("GET /api/packages failed:", error);
    return NextResponse.json(
      { success: false, message: "Could not load packages" },
      { status: 500 }
    );
  }
}