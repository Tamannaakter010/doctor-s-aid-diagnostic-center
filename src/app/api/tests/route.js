import { NextResponse } from "next/server";
import { getTestsPage } from "@/services/test";

// GET /api/tests?q=&category=&sort=&page=&min=&max=&nofast=1&popular=1
export async function GET(request) {
  try {
    const params = Object.fromEntries(request.nextUrl.searchParams);
    const data = await getTestsPage(params);
    return NextResponse.json({ success: true, ...data });
  } catch (error) {
    console.error("GET /api/tests failed:", error);
    return NextResponse.json(
      { success: false, message: "Could not load tests" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  // TODO: admin create test
  return NextResponse.json({ ok: true });
}