import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getServiceSupabase } from "@/lib/supabase";

export const runtime = "nodejs";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const supabase = getServiceSupabase();
  const { data: logs } = await supabase
    .from("sync_logs")
    .select("success, changed, error, diff, duration_ms, created_at")
    .eq("source", "infomongddang")
    .order("created_at", { ascending: false })
    .limit(10);

  const { data: currentStageRow } = await supabase
    .from("project_milestones")
    .select("stage_order, title, status, last_synced_at")
    .eq("status", "current")
    .maybeSingle();

  return NextResponse.json({
    ok: true,
    logs: logs ?? [],
    current: currentStageRow ?? null,
  });
}
