import { NextRequest, NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getServiceSupabase } from "@/lib/supabase";

export const runtime = "nodejs";

// GET /api/admin/analytics?days=30
// 응답: {
//   ok: true,
//   visits: {
//     total, today, unique, unique_today,
//     byDay: [{date, visits, uniques}],
//     topPaths: [{path, count}]
//   },
//   chatbot: {
//     totalMessages, totalSessions, todaySessions,
//     topQuestions: [{content, created_at, session_id}]
//   }
// }
export async function GET(req: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const days = Math.max(1, Math.min(90, Number(url.searchParams.get("days") ?? 30)));
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const todayIso = startOfToday.toISOString();

  const supabase = getServiceSupabase();

  // ------ VISITS ------
  // 전체 수
  const { count: totalVisits } = await supabase
    .from("page_visits")
    .select("id", { count: "exact", head: true });

  const { count: todayVisits } = await supabase
    .from("page_visits")
    .select("id", { count: "exact", head: true })
    .gte("created_at", todayIso);

  // 최근 N일치 상세
  const { data: recent } = await supabase
    .from("page_visits")
    .select("visitor_id, path, created_at")
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(5000);

  const byDayMap = new Map<string, { visits: number; uniques: Set<string> }>();
  const uniqueVisitors = new Set<string>();
  const uniqueTodayVisitors = new Set<string>();
  const pathCountMap = new Map<string, number>();

  (recent ?? []).forEach((r) => {
    const d = new Date(r.created_at);
    const ymd = d.toISOString().slice(0, 10);
    if (!byDayMap.has(ymd)) byDayMap.set(ymd, { visits: 0, uniques: new Set() });
    const bucket = byDayMap.get(ymd)!;
    bucket.visits += 1;
    bucket.uniques.add(r.visitor_id);

    uniqueVisitors.add(r.visitor_id);
    if (r.created_at >= todayIso) uniqueTodayVisitors.add(r.visitor_id);

    pathCountMap.set(r.path, (pathCountMap.get(r.path) ?? 0) + 1);
  });

  const byDay = Array.from(byDayMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, v]) => ({ date, visits: v.visits, uniques: v.uniques.size }));

  const topPaths = Array.from(pathCountMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([path, count]) => ({ path, count }));

  // ------ CHATBOT ------
  const { count: totalMessages } = await supabase
    .from("chatbot_conversations")
    .select("id", { count: "exact", head: true });

  const { data: recentChats } = await supabase
    .from("chatbot_conversations")
    .select("session_id, role, content, created_at")
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(2000);

  const sessionSet = new Set<string>();
  const todaySessionSet = new Set<string>();
  const topQuestions: { content: string; created_at: string; session_id: string }[] = [];

  (recentChats ?? []).forEach((r) => {
    sessionSet.add(r.session_id);
    if (r.created_at >= todayIso) todaySessionSet.add(r.session_id);
    if (r.role === "user" && topQuestions.length < 50) {
      topQuestions.push({
        content: r.content,
        created_at: r.created_at,
        session_id: r.session_id,
      });
    }
  });

  return NextResponse.json({
    ok: true,
    visits: {
      total: totalVisits ?? 0,
      today: todayVisits ?? 0,
      unique: uniqueVisitors.size,
      unique_today: uniqueTodayVisitors.size,
      byDay,
      topPaths,
    },
    chatbot: {
      totalMessages: totalMessages ?? 0,
      totalSessions: sessionSet.size,
      todaySessions: todaySessionSet.size,
      recentQuestions: topQuestions,
    },
    range: { days, since },
  });
}
