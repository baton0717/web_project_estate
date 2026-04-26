import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getServiceSupabase } from "@/lib/supabase";
import { getCurrentAdmin } from "@/lib/auth";
import {
  fetchAndParse,
  hashStage,
  postDiscordWebhook,
  KNOWN_STAGES,
  FETCH_URL,
  type StageSnapshot,
} from "@/lib/infomongddang";

export const runtime = "nodejs";
export const maxDuration = 60;

// ─── 인증: Vercel Cron 또는 관리자 세션만 허용 ───────────────────────
// Vercel Cron 은 Authorization: Bearer <CRON_SECRET> 헤더를 보냄
async function isAuthorized(req: NextRequest): Promise<boolean> {
  const cronHeader = req.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && cronHeader === `Bearer ${cronSecret}`) return true;

  // Vercel 내부 x-vercel-cron 헤더 (추가 신뢰 수단)
  if (req.headers.get("x-vercel-cron") === "1") return true;

  // 관리자 수동 트리거
  const admin = await getCurrentAdmin();
  if (admin) return true;

  return false;
}

export async function GET(req: NextRequest) {
  return runSync(req);
}

export async function POST(req: NextRequest) {
  return runSync(req);
}

async function runSync(req: NextRequest): Promise<NextResponse> {
  if (!(await isAuthorized(req))) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const start = Date.now();
  const supabase = getServiceSupabase();

  try {
    const parsed = await fetchAndParse();

    // 현재 DB milestones 로딩
    const { data: existing } = await supabase
      .from("project_milestones")
      .select("stage_order, stage_key, events, content_hash, status, title");

    const existingByKey = new Map<string, {
      stage_order: number;
      stage_key: string;
      title: string;
      events: unknown;
      content_hash: string | null;
      status: string;
    }>();
    (existing ?? []).forEach((r) => existingByKey.set(r.stage_key, r));

    // 변경 감지 + 새 상태 계산
    const changes: {
      stage_key: string;
      title: string;
      before_hash: string | null;
      after_hash: string;
      new_events: { date: string; label: string }[];
    }[] = [];

    const currentKey = parsed.current_stage_key;
    const currentOrder =
      KNOWN_STAGES.find((s) => s.key === currentKey)?.order ?? null;

    for (const snap of parsed.stages) {
      const newHash = hashStage(snap.events);
      const before = existingByKey.get(snap.stage_key);
      const beforeHash = before?.content_hash ?? null;

      // 이벤트가 비어있고 DB에도 없으면 스킵
      if (snap.events.length === 0 && !before) continue;

      // 상태 결정: 파싱된 현재 단계면 current, 이전 단계면 done, 이후면 upcoming
      let status: "done" | "current" | "upcoming" = "upcoming";
      if (currentOrder !== null) {
        if (snap.stage_order < currentOrder) status = "done";
        else if (snap.stage_order === currentOrder) status = "current";
        else status = "upcoming";
      } else if (snap.events.length > 0) {
        status = "done";
      }

      const changed = beforeHash !== newHash || before?.status !== status;

      if (changed) {
        changes.push({
          stage_key: snap.stage_key,
          title: snap.title,
          before_hash: beforeHash,
          after_hash: newHash,
          new_events: snap.events,
        });

        await supabase.from("project_milestones").upsert(
          {
            stage_order: snap.stage_order,
            stage_key: snap.stage_key,
            title: snap.title,
            status,
            events: snap.events,
            content_hash: newHash,
            source_url: FETCH_URL,
            last_synced_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          { onConflict: "stage_key" }
        );
      } else if (before) {
        // 변경 없음 — last_synced_at 만 갱신
        await supabase
          .from("project_milestones")
          .update({ last_synced_at: new Date().toISOString() })
          .eq("stage_key", snap.stage_key);
      }
    }

    const durationMs = Date.now() - start;

    // 로그
    await supabase.from("sync_logs").insert({
      source: "infomongddang",
      success: true,
      changed: changes.length > 0,
      diff: changes as unknown as object,
      duration_ms: durationMs,
    });

    // 변경이 있으면 Discord 알림 + 페이지 재검증
    if (changes.length > 0) {
      const summary = changes
        .map((c) => `• **${c.title}** (${c.stage_key})`)
        .join("\n");
      const currentTitle = KNOWN_STAGES.find(
        (s) => s.key === currentKey
      )?.title;
      await postDiscordWebhook(
        `🔔 **정보몽땅 변경 감지** (${new Date().toLocaleString("ko-KR")})\n` +
          (currentTitle
            ? `현재 진행 단계: **${currentTitle}** (${currentOrder}/17)\n\n`
            : "\n") +
          `변경된 항목:\n${summary}\n\n` +
          `사이트: https://my-web-project-flame.vercel.app/progress`
      );

      revalidatePath("/progress");
      revalidatePath("/");
    }

    return NextResponse.json({
      ok: true,
      changed: changes.length > 0,
      changes,
      current_stage_key: currentKey,
      current_stage_order: currentOrder,
      page_hash: parsed.page_hash.slice(0, 16),
      raw_dates_found: parsed.raw_dates_found,
      warnings: parsed.warnings,
      duration_ms: durationMs,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    const durationMs = Date.now() - start;
    await supabase.from("sync_logs").insert({
      source: "infomongddang",
      success: false,
      changed: false,
      error: message,
      duration_ms: durationMs,
    });
    return NextResponse.json(
      { ok: false, error: message, duration_ms: durationMs },
      { status: 500 }
    );
  }
}
