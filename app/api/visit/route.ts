import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const visitorId = String(body?.visitor_id ?? "").slice(0, 64);
    const sessionId = body?.session_id ? String(body.session_id).slice(0, 64) : null;
    const path = String(body?.path ?? "/").slice(0, 200);
    const referrer = body?.referrer ? String(body.referrer).slice(0, 500) : null;
    const userAgent = req.headers.get("user-agent")?.slice(0, 300) ?? null;

    if (!visitorId) {
      return NextResponse.json({ ok: false, error: "visitor_id required" }, { status: 400 });
    }

    const supabase = getServiceSupabase();
    await supabase.from("page_visits").insert({
      visitor_id: visitorId,
      session_id: sessionId,
      path,
      referrer,
      user_agent: userAgent,
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.warn("visit log failed:", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
