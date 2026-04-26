import { getServiceSupabase } from "@/lib/supabase";
import { KNOWN_STAGES } from "@/lib/infomongddang";

export interface StageView {
  order: number;
  key: string;
  title: string;
  status: "done" | "partial" | "current" | "upcoming";
  summary?: string;
  events?: { date: string; label: string; note?: string }[];
}

// 정보몽땅 자동 동기화 전 기본 시드.
// (DB 가 비어있으면 이 데이터를 그대로 보여준다.)
export const SEED_STAGES: StageView[] = [
  { order: 1, key: "safety_check", title: "안전진단", status: "done", summary: "재건축 사업 첫 관문인 안전진단 절차 완료" },
  { order: 2, key: "zoning", title: "정비구역지정", status: "done", summary: "방화5재정비촉진구역으로 지정" },
  {
    order: 3, key: "promotion_committee", title: "조합설립추진위원회 승인", status: "done",
    events: [
      { date: "2018.04.09", label: "변경 승인 신청" },
      { date: "2018.04.26", label: "변경 승인", note: "동의율 67.57%" },
      { date: "2018.08.08", label: "변경 승인", note: "동의율 67.57%" },
    ],
  },
  {
    order: 4, key: "management_vendor", title: "정비사업전문관리업자 선정", status: "done",
    events: [
      { date: "2018.08.08", label: "업체 선정", note: "(주)엘림토피아" },
      { date: "2018.10.05", label: "계약(변경)" },
    ],
  },
  {
    order: 5, key: "designer", title: "설계자 선정", status: "done",
    events: [
      { date: "2018.08.08", label: "업체 선정", note: "(주)종합건축사사무소 예시건" },
      { date: "2018.09.17", label: "계약(변경)" },
    ],
  },
  {
    order: 6, key: "union_incorp", title: "조합설립인가", status: "done",
    events: [
      { date: "2019.04.13", label: "창립총회" },
      { date: "2019.07.17", label: "설립인가", note: "동의율 87.70%" },
      { date: "2019.07.26", label: "법인등기" },
      { date: "2020.08.26", label: "변경인가", note: "동의율 90.32%" },
      { date: "2021.08.12", label: "변경인가", note: "동의율 91.29% · 조합원 745명" },
      { date: "2022.03.31", label: "변경인가", note: "동의율 92.40% · 조합원 754명" },
      { date: "2023.02.24", label: "변경인가", note: "동의율 97.18%" },
      { date: "2023.08.29", label: "변경인가", note: "동의율 97.55% · 조합원 798명" },
      { date: "2025.01.03", label: "변경인가", note: "동의율 95.47%" },
      { date: "2025.07.10", label: "변경인가", note: "동의율 100%" },
      { date: "2025.10.31", label: "변경인가 (최근)", note: "동의율 100%" },
    ],
  },
  {
    order: 7, key: "business_plan", title: "사업시행인가", status: "done",
    events: [
      { date: "2021.11.03", label: "변경 인가신청" },
      { date: "2022.04.20", label: "인가 및 고시", note: "동의율 91.29%" },
    ],
  },
  {
    order: 8, key: "contractor", title: "시공자 선정", status: "done",
    events: [
      { date: "2022.09.04", label: "업체 선정", note: "지에스건설(주) · 자이(Xi)" },
      { date: "2023.06.09", label: "계약(변경)" },
    ],
  },
  {
    order: 9, key: "mgmt_plan", title: "관리처분인가", status: "done",
    events: [
      { date: "2023.10.06", label: "조합원 분양신청 공고·통지" },
      { date: "2023.10.06 ~ 12.04", label: "분양신청 접수 (60일간)" },
      { date: "2024.05.01", label: "정기총회 · 관리처분계획 수립", note: "직접참석 309명(39.46%), 찬성 668명(85.31%)" },
      { date: "2024.05.31", label: "변경 인가신청" },
      { date: "2024.09.11", label: "변경 인가 및 고시" },
    ],
  },
  {
    order: 10, key: "relocation", title: "이주", status: "partial",
    events: [
      { date: "2024.12.24", label: "이주 개시" },
      { date: "2025.06.23", label: "자진 이주 기간 종료" },
      { date: "진행중", label: "잔여 4세대 명도소송", note: "주유소 1곳 포함" },
    ],
    summary: "이주 단계는 부분완료 상태입니다. 자진 이주 기간(2025.06.23 종료) 후 잔여 4세대(주유소 1곳 포함)에 대한 명도소송이 진행 중이며, 판결 후 최종 이주 마무리 예정입니다.",
  },
  {
    order: 11, key: "demolisher", title: "철거업자(협력업체) 선정", status: "current",
    events: [
      { date: "2026.03.19", label: "협력업체 선정 입찰 공고" },
      { date: "2026.03.26", label: "협력업체 선정 입찰 마감" },
      { date: "2026.상반기", label: "해체(철거)계획서 제출 및 인/허가", note: "예정" },
      { date: "2026.상반기", label: "대안설계 및 통합심의", note: "예정" },
    ],
    summary: "협력업체 입찰은 2026.03 마감되었고, 해체계획서 인/허가 및 대안설계·통합심의와 병행 준비 중입니다. 잔여 세대 명도소송 완료 후 철거 본격 개시 예정.",
  },
  {
    order: 12, key: "demolition", title: "철거 신고 / 부분철거 개시", status: "upcoming",
    events: [
      { date: "2026.상반기", label: "부분철거 개시", note: "예정" },
    ],
    summary: "해체 신고 대상 322동 + 해체 허가 대상 110동, 총 432동 대상. 서울메트로9호선 협의 마무리 단계.",
  },
  {
    order: 13, key: "construction_start", title: "착공 신고", status: "upcoming",
    events: [
      { date: "2026.하반기", label: "사업시행계획(변경)인가 총회", note: "예정" },
      { date: "2027.상반기", label: "착공", note: "예정" },
    ],
    summary: "사업시행계획(변경)인가 총회 후 착공 예정입니다.",
  },
  {
    order: 14, key: "general_sale", title: "일반분양 승인", status: "upcoming",
    events: [
      { date: "2027.하반기", label: "조합원 동·호수 추첨 및 일반분양", note: "예정" },
    ],
  },
  { order: 15, key: "completion", title: "준공 인가", status: "upcoming",
    events: [
      { date: "2030.상반기", label: "준공 및 입주", note: "예정" },
    ],
    summary: "준공 및 입주 목표 시기입니다.",
  },
  { order: 16, key: "transfer_notice", title: "이전 고시", status: "upcoming" },
  { order: 17, key: "dissolve", title: "조합 해산 / 청산", status: "upcoming" },
];

interface DbRow {
  stage_order: number;
  stage_key: string;
  title: string;
  status: string;
  summary: string | null;
  events: unknown;
}

export async function getMilestones(): Promise<StageView[]> {
  try {
    const supabase = getServiceSupabase();
    const { data, error } = await supabase
      .from("project_milestones")
      .select("stage_order, stage_key, title, status, summary, events")
      .order("stage_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return SEED_STAGES;
    }

    // DB 데이터 + KNOWN_STAGES 순서로 머지
    const byKey = new Map<string, DbRow>();
    (data as DbRow[]).forEach((r) => byKey.set(r.stage_key, r));

    return KNOWN_STAGES.map((k) => {
      const row = byKey.get(k.key);
      const seed = SEED_STAGES.find((s) => s.key === k.key);
      if (!row) {
        return seed ?? {
          order: k.order, key: k.key, title: k.title, status: "upcoming" as const,
        };
      }
      const events = Array.isArray(row.events)
        ? (row.events as { date: string; label: string; note?: string }[])
        : [];
      return {
        order: row.stage_order,
        key: row.stage_key,
        title: row.title,
        status: (row.status === "done" || row.status === "partial" || row.status === "current" || row.status === "upcoming")
          ? row.status
          : "upcoming",
        summary: row.summary ?? seed?.summary,
        events: events.length ? events : seed?.events,
      };
    });
  } catch {
    return SEED_STAGES;
  }
}

export async function getLastSyncInfo(): Promise<{
  last_synced_at: string | null;
  last_success: boolean | null;
}> {
  try {
    const supabase = getServiceSupabase();
    const { data } = await supabase
      .from("sync_logs")
      .select("success, created_at")
      .eq("source", "infomongddang")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (!data) return { last_synced_at: null, last_success: null };
    return { last_synced_at: data.created_at, last_success: data.success };
  } catch {
    return { last_synced_at: null, last_success: null };
  }
}
