/**
 * 정보몽땅(cleanup.seoul.go.kr) 추진경과 파서.
 *
 * 실제 페이지 구조가 바뀌어도 최대한 견고하도록
 *   1) 전체 텍스트에서 `YYYY.MM.DD` 날짜 추출
 *   2) 각 날짜 주변 텍스트에서 17개 표준 단계 키워드 매칭
 *   3) {stage_key → [{date, label}...]} 스냅샷 생성
 * 방식으로 설계.
 *
 * 구체적인 URL/DOM selector 는 정확한 페이지 구조 파악 후
 * `FETCH_URL` / `CONTENT_SELECTORS` 를 조정.
 */

import * as cheerio from "cheerio";
import crypto from "crypto";

export const FETCH_URL =
  process.env.INFOMONGDDANG_URL ??
  "https://cleanup.seoul.go.kr/cafe/mainIndx.do?cafeUrl=banghwa5recons";

// 우선 탐색할 콘텐츠 영역 CSS selector (없으면 body 전체 사용)
const CONTENT_SELECTORS = [
  "#contents",
  ".contents",
  "#container",
  "main",
  ".content_wrap",
];

// 17개 표준 단계 - stage_key ↔ 매칭 키워드(정규식 대체용 단어 배열)
export const KNOWN_STAGES: {
  order: number;
  key: string;
  title: string;
  keywords: string[];
}[] = [
  { order: 1, key: "safety_check", title: "안전진단", keywords: ["안전진단"] },
  { order: 2, key: "zoning", title: "정비구역지정", keywords: ["정비구역", "지정"] },
  { order: 3, key: "promotion_committee", title: "조합설립추진위원회 승인", keywords: ["추진위원회", "추진위"] },
  { order: 4, key: "management_vendor", title: "정비사업전문관리업자 선정", keywords: ["정비사업전문관리업자", "전문관리업자"] },
  { order: 5, key: "designer", title: "설계자 선정", keywords: ["설계자 선정", "설계자"] },
  { order: 6, key: "union_incorp", title: "조합설립인가", keywords: ["조합설립인가", "설립인가", "변경인가"] },
  { order: 7, key: "business_plan", title: "사업시행인가", keywords: ["사업시행인가"] },
  { order: 8, key: "contractor", title: "시공자 선정", keywords: ["시공자 선정", "시공사 선정"] },
  { order: 9, key: "mgmt_plan", title: "관리처분인가", keywords: ["관리처분인가", "관리처분"] },
  { order: 10, key: "relocation", title: "이주", keywords: ["이주 개시", "이주 시작", "이주"] },
  { order: 11, key: "demolisher", title: "철거업자 선정", keywords: ["철거업자", "철거업체 선정"] },
  { order: 12, key: "demolition", title: "철거 신고", keywords: ["철거 신고", "멸실", "철거착수", "철거 착수"] },
  { order: 13, key: "construction_start", title: "착공 신고", keywords: ["착공 신고", "착공신고", "착공"] },
  { order: 14, key: "general_sale", title: "일반분양 승인", keywords: ["일반분양", "분양 승인", "분양승인"] },
  { order: 15, key: "completion", title: "준공 인가", keywords: ["준공 인가", "준공인가", "준공"] },
  { order: 16, key: "transfer_notice", title: "이전 고시", keywords: ["이전 고시", "이전고시"] },
  { order: 17, key: "dissolve", title: "조합 해산 / 청산", keywords: ["해산", "청산"] },
];

export interface StageEvent {
  date: string; // YYYY.MM.DD
  label: string; // 주변 10~40자 컨텍스트
}

export interface StageSnapshot {
  stage_key: string;
  stage_order: number;
  title: string;
  events: StageEvent[];
}

export interface ParseResult {
  page_hash: string;
  html_length: number;
  text_length: number;
  stages: StageSnapshot[];
  current_stage_key: string | null;
  raw_dates_found: number;
  warnings: string[];
}

export function extractContentText(html: string): string {
  const $ = cheerio.load(html);
  for (const sel of CONTENT_SELECTORS) {
    const el = $(sel);
    if (el.length) {
      const t = el.text();
      if (t && t.length > 200) return normalize(t);
    }
  }
  return normalize($("body").text() || "");
}

function normalize(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

// "YYYY.MM.DD" or "YYYY-MM-DD" 모두 → "YYYY.MM.DD"
const DATE_RE = /(\b(19|20)\d{2})[.\-\/](0?[1-9]|1[0-2])[.\-\/](0?[1-9]|[12]\d|3[01])\b/g;

export function extractDatedSnippets(
  text: string,
  windowChars = 40
): { date: string; snippet: string; idx: number }[] {
  const out: { date: string; snippet: string; idx: number }[] = [];
  let m: RegExpExecArray | null;
  DATE_RE.lastIndex = 0;
  while ((m = DATE_RE.exec(text)) !== null) {
    const year = m[1];
    const month = m[3].padStart(2, "0");
    const day = m[4].padStart(2, "0");
    const date = `${year}.${month}.${day}`;
    const start = Math.max(0, m.index - windowChars);
    const end = Math.min(text.length, m.index + m[0].length + windowChars);
    out.push({
      date,
      snippet: text.slice(start, end).trim(),
      idx: m.index,
    });
  }
  return out;
}

export function mapSnippetsToStages(
  snippets: { date: string; snippet: string }[]
): StageSnapshot[] {
  const bucket = new Map<string, StageEvent[]>();
  for (const { date, snippet } of snippets) {
    for (const stage of KNOWN_STAGES) {
      if (stage.keywords.some((kw) => snippet.includes(kw))) {
        const list = bucket.get(stage.key) ?? [];
        // 중복 방지
        if (!list.some((e) => e.date === date && e.label === snippet.slice(0, 60))) {
          list.push({ date, label: snippet.slice(0, 60) });
        }
        bucket.set(stage.key, list);
      }
    }
  }

  return KNOWN_STAGES.map((s) => ({
    stage_key: s.key,
    stage_order: s.order,
    title: s.title,
    events: (bucket.get(s.key) ?? []).sort((a, b) => a.date.localeCompare(b.date)),
  }));
}

export function inferCurrentStage(stages: StageSnapshot[]): string | null {
  // 마지막으로 이벤트가 있는 단계가 "현재 완료된 최신 단계"인데,
  // 그 다음 단계로 이미 넘어갔을 수 있음 → 다음 단계 이벤트도 있으면 그쪽
  let latest: StageSnapshot | null = null;
  for (const s of stages) {
    if (s.events.length > 0) latest = s;
  }
  return latest?.stage_key ?? null;
}

export async function fetchAndParse(): Promise<ParseResult> {
  const warnings: string[] = [];
  const res = await fetch(FETCH_URL, {
    headers: {
      "User-Agent":
        "MagokBlossomSiteBot/1.0 (+https://my-web-project-flame.vercel.app)",
      "Accept-Language": "ko,en;q=0.9",
    },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`fetch failed: HTTP ${res.status}`);
  }
  const html = await res.text();
  const page_hash = crypto.createHash("sha256").update(html).digest("hex");
  const text = extractContentText(html);
  if (text.length < 200) {
    warnings.push("추출된 텍스트가 너무 짧음 — 페이지 구조가 바뀌었을 가능성");
  }
  const snippets = extractDatedSnippets(text);
  if (snippets.length === 0) {
    warnings.push("페이지에서 날짜를 전혀 찾지 못함");
  }
  const stages = mapSnippetsToStages(snippets);
  const current = inferCurrentStage(stages);

  return {
    page_hash,
    html_length: html.length,
    text_length: text.length,
    stages,
    current_stage_key: current,
    raw_dates_found: snippets.length,
    warnings,
  };
}

export function hashStage(events: StageEvent[]): string {
  const s = events.map((e) => `${e.date}|${e.label}`).join("\n");
  return crypto.createHash("sha1").update(s).digest("hex");
}

export async function postDiscordWebhook(message: string): Promise<void> {
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: message.slice(0, 1800) }),
    });
  } catch (e) {
    console.warn("discord webhook failed:", e);
  }
}
