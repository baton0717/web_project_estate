import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, admin: null });
  }
  return NextResponse.json({
    ok: true,
    admin: {
      username: admin.username,
      displayName: admin.displayName,
    },
  });
}
